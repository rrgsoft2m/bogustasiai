import { useRef, useState } from 'react';
import { Camera, Loader2, Scissors, GitBranch, Upload, X, AlertCircle } from 'lucide-react';
import type { AnalysisPurpose, TreeRecord } from '../types';

interface AnalyzeModalProps {
  open: boolean;
  defaultPurpose?: AnalysisPurpose;
  existingTreeName?: string;
  onClose: () => void;
  onAnalysisComplete: (tree: TreeRecord) => void;
}

export function AnalyzeModal({
  open,
  defaultPurpose = 'pruning',
  existingTreeName = '',
  onClose,
  onAnalysisComplete,
}: AnalyzeModalProps) {
  const [purpose, setPurpose] = useState<AnalysisPurpose>(defaultPurpose);
  const [treeNameHint, setTreeNameHint] = useState(existingTreeName);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [mimeType, setMimeType] = useState<string>('image/jpeg');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  if (!open) return null;

  const handleFileChange = (file: File | undefined) => {
    if (!file) return;
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setError('Iltimos, JPEG, PNG yoki WebP formatidagi surat tanlang.');
      return;
    }
    if (file.size > 15 * 1024 * 1024) {
      setError('Surat hajmi 15 MB dan oshmasligi kerak.');
      return;
    }
    setError(null);

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== 'string') return;
      const originalDataUrl = reader.result;
      const img = new Image();
      img.onload = () => {
        const maxDim = 1280;
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          const ratio = Math.min(maxDim / width, maxDim / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          setMimeType(file.type);
          setPreviewUrl(originalDataUrl);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        const compressedUrl = canvas.toDataURL('image/jpeg', 0.82);
        setMimeType('image/jpeg');
        setPreviewUrl(compressedUrl);
      };
      img.onerror = () => {
        setMimeType(file.type);
        setPreviewUrl(originalDataUrl);
      };
      img.src = originalDataUrl;
    };
    reader.readAsDataURL(file);
  };

  const handleAnalyze = async () => {
    if (!previewUrl) {
      setError('Avval daraxt suratini yuklang.');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64: previewUrl,
          mimeType,
          purpose,
          treeNameHint: treeNameHint.trim() || undefined,
        }),
      });
      const payload = await response.json();
      if (!response.ok) {
        throw new Error(payload?.error || 'Tahlil bajarilmadi.');
      }
      const data = payload.analysis;
      const nowLabel = new Intl.DateTimeFormat('uz-UZ', {
        day: 'numeric',
        month: 'long',
      }).format(new Date());

      const newTree: TreeRecord = {
        id: `tree-${Date.now()}`,
        name: data.treeName || treeNameHint.trim() || 'Yangi daraxt',
        speciesEstimate: data.speciesEstimate || 'Aniqlanmoqda',
        ageEstimate: data.ageEstimate || 'Taxminan noma’lum',
        confidenceLabel: data.confidenceLabel || 'o‘rtacha',
        imageUrl: previewUrl,
        anglePhotos: [
          {
            label: data.angleLabel || 'Old ko‘rinish',
            imageUrl: previewUrl,
            summaryNote: 'Yuklangan surat asosida tahlil qilindi.',
          },
        ],
        purpose,
        analyzedDate: nowLabel,
        statusLabel: 'Tekshirish kerak',
        statusTone: 'warning',
        singleBranchReason:
          data.singleBranchReason ||
          'Ortiqcha kesishning oldini olish uchun avval faqat bitta asosiy shoxni ko‘rib chiqing.',
        branches: Array.isArray(data.branches) ? data.branches : [],
      };
      onAnalysisComplete(newTree);
      setPreviewUrl(null);
      setTreeNameHint('');
      onClose();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Tahlil jarayonida xatolik yuz berdi.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-on-surface/45 p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="analyze-dialog-title"
    >
      <div className="w-full max-w-md bg-surface-lowest rounded-t-3xl sm:rounded-2xl border border-outline-variant p-5 flex flex-col gap-4 animate-sheet-enter max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 id="analyze-dialog-title" className="text-lg font-bold text-on-surface">
              Daraxtni suratga olib tekshirish
            </h2>
            <p className="text-xs text-on-surface-variant">
              Surat asosida faqat bitta birinchi shoxni aniqlaymiz
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Yopish"
            className="w-10 h-10 rounded-full border border-outline-variant flex items-center justify-center text-on-surface-variant hover:bg-surface-low cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" strokeWidth={1.75} />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-2 p-1 bg-surface-low rounded-xl border border-outline-variant">
          <button
            type="button"
            onClick={() => setPurpose('pruning')}
            className={`min-h-[42px] rounded-lg px-3 py-2 text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap ${
              purpose === 'pruning'
                ? 'bg-surface-lowest text-primary shadow-xs'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            <Scissors className="w-4 h-4 shrink-0" strokeWidth={1.75} />
            Butash
          </button>
          <button
            type="button"
            onClick={() => setPurpose('grafting')}
            className={`min-h-[42px] rounded-lg px-3 py-2 text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap ${
              purpose === 'grafting'
                ? 'bg-surface-lowest text-primary shadow-xs'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            <GitBranch className="w-4 h-4 shrink-0" strokeWidth={1.75} />
            Payvandlash
          </button>
        </div>

        <div>
          <label htmlFor="tree-name-hint" className="block text-xs font-medium text-on-surface-variant mb-1.5">
            Daraxt nomi (ixtiyoriy)
          </label>
          <input
            id="tree-name-hint"
            type="text"
            value={treeNameHint}
            onChange={(e) => setTreeNameHint(e.target.value)}
            placeholder="Masalan: Oq shaftoli"
            className="w-full min-h-[44px] rounded-xl border border-outline-variant bg-surface-lowest px-3.5 text-sm text-on-surface placeholder:text-on-surface-variant/70 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
          />
        </div>

        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="hidden"
          onChange={(e) => handleFileChange(e.target.files?.[0])}
        />

        {previewUrl ? (
          <div className="relative rounded-2xl overflow-hidden border border-outline-variant bg-surface-low">
            <img src={previewUrl} alt="Yuklangan daraxt surati" className="w-full h-56 object-cover" />
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="absolute bottom-3 right-3 px-3 py-2 min-h-[40px] rounded-xl bg-surface-lowest/95 border border-outline-variant text-xs font-semibold text-on-surface inline-flex items-center gap-1.5 shadow-xs cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5" />
              Boshqa surat
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="w-full min-h-[168px] rounded-2xl border border-dashed border-outline bg-primary-container/45 hover:bg-primary-container/75 transition-colors flex flex-col items-center justify-center gap-2.5 p-5 text-center cursor-pointer"
          >
            <div className="w-12 h-12 rounded-2xl bg-surface-lowest border border-outline-variant flex items-center justify-center text-primary">
              <Camera className="w-6 h-6" strokeWidth={1.75} />
            </div>
            <div>
              <p className="text-sm font-semibold text-on-surface">Daraxt suratini tanlang</p>
              <p className="text-xs text-on-surface-variant mt-0.5">
                Tana va asosiy shoxlar to‘liq ko‘rinishi tavsiya etiladi (JPEG, PNG, WebP)
              </p>
            </div>
          </button>
        )}

        {error && (
          <div className="rounded-xl bg-error-container border border-error/20 px-3.5 py-2.5 flex items-start gap-2 text-xs text-on-error-container">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" strokeWidth={2} />
            <span>{error}</span>
          </div>
        )}

        <div className="flex flex-col gap-2 pt-1">
          <button
            type="button"
            onClick={handleAnalyze}
            disabled={loading || !previewUrl}
            className="w-full min-h-[48px] rounded-xl bg-primary text-on-primary text-sm font-semibold inline-flex items-center justify-center gap-2 transition-transform active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Tahlil qilinmoqda...
              </>
            ) : (
              'Daraxtni tahlil qilish'
            )}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="w-full min-h-[44px] rounded-xl bg-surface-low text-on-surface text-sm font-semibold cursor-pointer hover:bg-surface-container transition-colors"
          >
            Bekor qilish
          </button>
        </div>
      </div>
    </div>
  );
}
