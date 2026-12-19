import { GoogleGenAI } from '@google/genai';

interface ApiRequest {
  method?: string;
  body?: unknown;
}

interface ApiResponse {
  status: (code: number) => ApiResponse;
  json: (body: unknown) => void;
  setHeader: (name: string, value: string) => void;
}

const ANALYSIS_SCHEMA = {
  type: 'object',
  properties: {
    treeName: { type: 'string', description: 'Short Uzbek display name for the tree (e.g., Oq shaftoli)' },
    speciesEstimate: { type: 'string', description: 'Estimated fruit tree species in Uzbek (e.g., Shaftoli, O‘rik, Olma)' },
    ageEstimate: { type: 'string', description: 'Estimated tree age in Uzbek (e.g., Taxminan 4 yil)' },
    confidenceLabel: { type: 'string', description: 'Confidence wording in Uzbek (e.g., o‘rtacha-yuqori, o‘rtacha, past)' },
    angleLabel: { type: 'string', description: 'Photo angle label in Uzbek (e.g., Old ko‘rinish)' },
    singleBranchReason: { type: 'string', description: 'Calm, practical Uzbek explanation for why only one branch is recommended first' },
    branches: {
      type: 'array',
      description: '3 to 5 visible branches using normalized SVG coordinates inside viewBox 0 0 300 400. Include exactly one branch with status="priority".',
      items: {
        type: 'object',
        properties: {
          id: { type: 'string', description: 'Short code like #B-01, #B-02' },
          status: { type: 'string', enum: ['preserve', 'inspect', 'priority'] },
          title: { type: 'string', description: 'Short Uzbek branch title' },
          description: { type: 'string', description: 'Practical Uzbek description of what to check' },
          goal: { type: 'string', description: 'Goal of inspecting or addressing this branch in Uzbek' },
          path: { type: 'string', description: 'Valid SVG cubic Bezier or polyline path within x:0..300 y:0..400' },
          focusX: { type: 'number', description: 'Focal circle X coordinate within 0..300' },
          focusY: { type: 'number', description: 'Focal circle Y coordinate within 0..400' },
        },
        required: ['id', 'status', 'title', 'description', 'goal', 'path', 'focusX', 'focusY'],
      },
    },
  },
  required: ['treeName', 'speciesEstimate', 'ageEstimate', 'confidenceLabel', 'angleLabel', 'singleBranchReason', 'branches'],
} as const;

export const config = {
  maxDuration: 60,
};

function parseBody(body: unknown): Record<string, unknown> {
  if (!body) return {};
  if (typeof body === 'string') {
    try {
      const parsed = JSON.parse(body);
      return parsed && typeof parsed === 'object' ? (parsed as Record<string, unknown>) : {};
    } catch {
      return {};
    }
  }
  return typeof body === 'object' ? (body as Record<string, unknown>) : {};
}

export default async function handler(req: ApiRequest, res: ApiResponse) {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    res.status(405).json({ error: 'Faqat POST so‘rovi qo‘llab-quvvatlanadi.' });
    return;
  }

  try {
    const body = parseBody(req.body);
    const { imageBase64, mimeType, purpose, treeNameHint } = body;

    if (!process.env.GEMINI_API_KEY) {
      res.status(503).json({
        error: 'GEMINI_API_KEY sozlanmagan. Vercel loyihasining Environment Variables bo‘limida GEMINI_API_KEY kalitini qo‘shing.',
      });
      return;
    }

    if (!imageBase64 || typeof imageBase64 !== 'string' || !mimeType || typeof mimeType !== 'string') {
      res.status(400).json({ error: 'Surat ma’lumotlari to‘liq yuborilmadi.' });
      return;
    }

    if (!['image/jpeg', 'image/png', 'image/webp'].includes(mimeType)) {
      res.status(400).json({ error: 'Faqat JPEG, PNG yoki WebP suratlar qo‘llab-quvvatlanadi.' });
      return;
    }

    const cleanBase64 = imageBase64.includes(',') ? imageBase64.split(',')[1] : imageBase64;
    if (!cleanBase64 || cleanBase64.length > 5_600_000) {
      res.status(413).json({ error: 'Surat hajmi juda katta. Iltimos, kichikroq surat yuklang.' });
      return;
    }

    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    });

    const purposeText =
      purpose === 'grafting'
        ? 'Payvandlash uchun mos shoxni topish'
        : 'Butash uchun birinchi ko‘rib chiqiladigan shoxni aniqlash';

    const safeNameHint = typeof treeNameHint === 'string' ? treeNameHint.trim().slice(0, 80) : '';

    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      store: false,
      system_instruction:
        'Siz bog‘dorchilik bo‘yicha ehtiyotkor va aniq yordamchi “Bog‘ Ustasi AI”siz. Barcha matnlarni tabiiy, sodda o‘zbek tilida (lotin alifbosida, to‘g‘ri o‘/g‘ tutuq belgilari bilan) yozing. Ortiqcha kesishning oldini olish uchun har doim faqat bitta asosiy shoxni status="priority" qilib belgilang. Koordinatalarni 0..300 (kenglik) va 0..400 (balandlik) oralig‘ida daraxtning haqiqiy shoxlariga mos qilib bering. Har bir xulosani taxminiy yordamchi ko‘rsatma sifatida ifodalang.',
      input: [
        {
          type: 'image',
          mime_type: mimeType,
          data: cleanBase64,
        },
        {
          type: 'text',
          text: `Maqsad: ${purposeText}.${safeNameHint ? ` Foydalanuvchi nomi: ${safeNameHint}.` : ''} Ushbu daraxt suratini tahlil qilib, JSON formatda natija bering: 2–3 ta "preserve" shox, 1 ta "inspect" shox va faqat 1 ta "priority" (#B-01) shox qaytaring.`,
        },
      ],
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: ANALYSIS_SCHEMA,
      },
      generation_config: {
        thinking_level: 'low',
      },
    });

    const rawText = interaction.output_text?.trim();
    if (!rawText) {
      res.status(502).json({ error: 'Model bo‘sh javob qaytardi. Iltimos, boshqa surat bilan qayta urinib ko‘ring.' });
      return;
    }

    const parsed = JSON.parse(rawText);
    res.status(200).json({ analysis: parsed });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Tahlil jarayonida kutilmagan xatolik yuz berdi.';
    console.error('Vercel tree analysis error:', message);
    res.status(500).json({ error: `Tahlil amalga oshmadi: ${message}` });
  }
}
