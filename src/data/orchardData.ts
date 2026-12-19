import type { CareNotification, HistoryEntry, TreeRecord, WeatherContext } from '../types';

export const ORCHARD_IMAGES = {
  peachHero: '/src/assets/images/orchard_peach_hero_1797701373885.jpg',
  peachPruning: '/src/assets/images/peach_tree_pruning_1797701374253.jpg',
  apricotCard: '/src/assets/images/apricot_tree_card_1797701375266.jpg',
  appleGrafting: '/src/assets/images/apple_grafting_branch_1797701375858.jpg',
} as const;

export const INITIAL_WEATHER: WeatherContext = {
  city: 'Toshkent',
  temperature: '+14°C',
  sunDirection: 'Quyosh janubdan tushmoqda',
  dateLabel: '18 dek',
};

export const INITIAL_TREES: TreeRecord[] = [
  {
    id: 'tree-oq-shaftoli',
    name: 'Oq shaftoli',
    speciesEstimate: 'Shaftoli',
    ageEstimate: 'Taxminan 4 yil',
    confidenceLabel: 'o‘rtacha-yuqori',
    imageUrl: ORCHARD_IMAGES.peachPruning,
    anglePhotos: [
      {
        label: 'Old ko‘rinish',
        imageUrl: ORCHARD_IMAGES.peachPruning,
        summaryNote: 'Asosiy tana va kesishgan shox aniq ko‘rinmoqda.',
      },
      {
        label: 'Quyoshli tomon',
        imageUrl: ORCHARD_IMAGES.peachHero,
        summaryNote: 'Tojning janubiy qismi yaxshi yoritilgan.',
      },
      {
        label: 'Shox yaqindan',
        imageUrl: ORCHARD_IMAGES.appleGrafting,
        summaryNote: 'Po‘stloq va kurtaklar holati sog‘lom.',
      },
    ],
    purpose: 'pruning',
    analyzedDate: '19 dekabr',
    statusLabel: 'Tekshirish kerak',
    statusTone: 'warning',
    singleBranchReason:
      'Markazga qarab o‘sayotgan shox toj ichidagi yorug‘likni kamaytirishi va qo‘shni shoxga ishqalanishi mumkin. Ortiqcha kesishning oldini olish uchun avval shu bitta shoxni ko‘rib chiqing.',
    branches: [
      {
        id: '#B-01',
        status: 'priority',
        title: 'Ikki shox bir-biriga ishqalanmoqda',
        description:
          'Markazga qarab o‘sayotgan shox toj ichidagi yorug‘likni kamaytirishi va qo‘shni asosiy shox po‘stlog‘ini shikastlashi mumkin.',
        goal: 'Toj ichiga yorug‘lik kiritish va ishqalanishni kamaytirish',
        path: 'M186 226 C167 207, 148 192, 122 170',
        focusX: 150,
        focusY: 196,
      },
      {
        id: '#B-02',
        status: 'inspect',
        title: 'Ichkariga tik o‘sayotgan novda',
        description:
          'Ushbu novda kelasi mavsumda markazni soya qilishi mumkin. Avval #B-01 ni ko‘rib chiqing, so‘ng boshqa burchakdan qayta suratga oling.',
        goal: 'Keyingi bosqichda zichlashish xavfini kuzatish',
        path: 'M118 222 C132 184, 144 142, 160 100',
        focusX: 141,
        focusY: 154,
      },
      {
        id: '#S-01',
        status: 'preserve',
        title: 'Chap asosiy skelet shoxi',
        description: 'Kuchli burchak ostida tashqariga yo‘nalgan asosiy hosil shoxi. Uni saqlash tavsiya etiladi.',
        goal: 'Toj muvozanatini saqlab qolish',
        path: 'M148 282 C126 248, 96 206, 52 144',
        focusX: 98,
        focusY: 208,
      },
      {
        id: '#S-02',
        status: 'preserve',
        title: 'O‘ng asosiy skelet shoxi',
        description: 'Yaxshi yorug‘lik oladigan asosiy tarmoq. Hozircha kesish talab etilmaydi.',
        goal: 'Asosiy hosil yuklamasini ko‘tarish',
        path: 'M152 282 C180 246, 214 202, 266 138',
        focusX: 208,
        focusY: 210,
      },
      {
        id: '#S-03',
        status: 'preserve',
        title: 'Quyi chap yon shox',
        description: 'Tashqariga keng ochilgan sog‘lom shox. Havo aylanishi yaxshi.',
        goal: 'Yon tarafdan yorug‘lik qabul qilish',
        path: 'M114 238 C86 218, 60 202, 34 190',
        focusX: 74,
        focusY: 211,
      },
      {
        id: '#S-04',
        status: 'preserve',
        title: 'Quyi o‘ng yon shox',
        description: 'Barqaror burchakda o‘smoqda. Kesish shart emas.',
        goal: 'O‘ng qanot barqarorligini ushlash',
        path: 'M190 236 C218 220, 246 208, 272 198',
        focusX: 230,
        focusY: 215,
      },
    ],
  },
  {
    id: 'tree-qizil-orik',
    name: 'Subhoniy o‘rik',
    speciesEstimate: 'O‘rik',
    ageEstimate: 'Taxminan 5 yil',
    confidenceLabel: 'o‘rtacha',
    imageUrl: ORCHARD_IMAGES.apricotCard,
    anglePhotos: [
      {
        label: 'Old ko‘rinish',
        imageUrl: ORCHARD_IMAGES.apricotCard,
        summaryNote: 'Janubiy shoxlarda kurtak rivoji bir tekis.',
      },
      {
        label: 'Payvand nuqtasi',
        imageUrl: ORCHARD_IMAGES.appleGrafting,
        summaryNote: 'Yillik novda qalinligi payvand uchun qulay.',
      },
    ],
    purpose: 'grafting',
    analyzedDate: '14 dekabr',
    statusLabel: 'Ko‘rib chiqilgan',
    statusTone: 'success',
    singleBranchReason:
      'Payvandlash uchun quyosh yaxshi tushadigan va sharbat harakati kuchli bo‘lgan bitta tashqi yillik novda tanlandi.',
    branches: [
      {
        id: '#G-01',
        status: 'priority',
        title: 'Payvand uchun eng mos novda',
        description: 'Janub-sharq tomonga qaragan, diametri bir tekis va po‘stlog‘i sog‘lom novda.',
        goal: 'Nav mosligi va yorug‘lik sharoitini ta’minlash',
        path: 'M192 222 C202 186, 214 148, 224 110',
        focusX: 208,
        focusY: 162,
      },
      {
        id: '#G-02',
        status: 'inspect',
        title: 'Zaxira yon novda',
        description: 'Asosiy nuqta mos kelmasa, qo‘shimcha tekshirish uchun qoldirilgan.',
        goal: 'Zaxira variant sifatida saqlash',
        path: 'M130 226 C116 196, 102 166, 88 134',
        focusX: 110,
        focusY: 180,
      },
      {
        id: '#S-11',
        status: 'preserve',
        title: 'Asosiy tana tarmog‘i',
        description: 'Daraxtning asosiy kuchi shu tarmoqda. Tegilmasin.',
        goal: 'Umumiy o‘sish quvvatini saqlash',
        path: 'M152 292 C148 250, 146 218, 148 184',
        focusX: 148,
        focusY: 236,
      },
    ],
  },
];

export const INITIAL_HISTORY: HistoryEntry[] = [
  {
    id: 'hist-1',
    treeId: 'tree-oq-shaftoli',
    treeName: 'Oq shaftoli',
    branchId: '#B-01',
    purpose: 'pruning',
    actionTitle: 'Tahlil yakunlandi — 1 ta shox tavsiya etildi',
    note: 'Markazda ishqalanayotgan shox tekshirish uchun belgilandi.',
    dateLabel: '19 dekabr · 09:15',
    imageUrl: ORCHARD_IMAGES.peachPruning,
  },
  {
    id: 'hist-2',
    treeId: 'tree-qizil-orik',
    treeName: 'Subhoniy o‘rik',
    branchId: '#G-01',
    purpose: 'grafting',
    actionTitle: 'Payvand shoxi ko‘rib chiqildi',
    note: 'Janubiy yorug‘lik oladigan sog‘lom yillik novda tanlandi.',
    dateLabel: '14 dekabr · 16:40',
    imageUrl: ORCHARD_IMAGES.apricotCard,
  },
];

export const INITIAL_NOTIFICATIONS: CareNotification[] = [
  {
    id: 'notif-1',
    title: 'Butashdan keyingi suratni yuklash',
    detail: 'Oq shaftoli · Shox #B-01 ko‘rib chiqilgach, bir xil burchakdan surat qo‘shing.',
    timeLabel: 'Bugun',
    read: false,
    targetRoute: 'branch-map',
  },
  {
    id: 'notif-2',
    title: 'Yorug‘lik ma’lumoti yangilandi',
    detail: 'Toshkent · Quyosh janubdan tushmoqda (+14°C).',
    timeLabel: '18 dek',
    read: true,
    targetRoute: 'home',
  },
];
