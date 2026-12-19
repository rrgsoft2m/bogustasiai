import { useState } from 'react';
import { X } from 'lucide-react';
import type { AnalysisPurpose, TreeRecord } from '../types';
import { ORCHARD_IMAGES } from '../data/orchardData';

interface AddTreeModalProps {
  open: boolean;
  onClose: () => void;
  onAddTree: (tree: TreeRecord) => void;
}

export function AddTreeModal({ open, onClose, onAddTree }: AddTreeModalProps) {
  const [name, setName] = useState('');
  const [species, setSpecies] = useState('Shaftoli');
  const [age, setAge] = useState('3');
  const [purpose, setPurpose] = useState<AnalysisPurpose>('pruning');

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const imageBySpecies =
      species === 'O‘rik'
        ? ORCHARD_IMAGES.apricotCard
        : species === 'Olma'
          ? ORCHARD_IMAGES.appleGrafting
          : ORCHARD_IMAGES.peachPruning;

    const newTree: TreeRecord = {
      id: `tree-${Date.now()}`,
      name: name.trim(),
      speciesEstimate: species,
      ageEstimate: `Taxminan ${age} yil`,
      confidenceLabel: 'o‘rtacha',
      imageUrl: imageBySpecies,
      anglePhotos: [
        {
          label: 'Old ko‘rinish',
          imageUrl: imageBySpecies,
          summaryNote: 'Yangi qo‘shilgan daraxt kartasi. Aniqroq tahlil uchun surat yuklang.',
        },
      ],
      purpose,
      analyzedDate: 'Bugun',
      statusLabel: 'Tekshirish kerak',
      statusTone: 'warning',
      singleBranchReason:
        'Daraxt bog‘ingizga qo‘shildi. Birinchi tavsiyani olish uchun ochiq kunduzgi yorug‘likda surat yuklab tahlil qiling.',
      branches: [
        {
          id: '#B-01',
          status: 'priority',
          title: 'Dastlabki tekshiruv nuqtasi',
          description: 'Yangi surat yuklanganda bu nuqta haqiqiy shox koordinatalariga moslab yangilanadi.',
          goal: 'Ortiqcha kesishdan saqlanish va yorug‘likni tekshirish',
          path: 'M186 226 C167 207, 148 192, 122 170',
          focusX: 150,
          focusY: 196,
        },
        {
          id: '#S-01',
          status: 'preserve',
          title: 'Chap asosiy skelet shoxi',
          description: 'Asosiy tarmoq sifatida saqlanishi kerak.',
          goal: 'Toj muvozanatini saqlash',
          path: 'M148 282 C126 248, 96 206, 52 144',
          focusX: 98,
          focusY: 208,
        },
        {
          id: '#S-02',
          status: 'preserve',
          title: 'O‘ng asosiy skelet shoxi',
          description: 'Asosiy tarmoq sifatida saqlanishi kerak.',
          goal: 'Hosil yuklamasini ko‘tarish',
          path: 'M152 282 C180 246, 214 202, 266 138',
          focusX: 208,
          focusY: 210,
        },
      ],
    };

    onAddTree(newTree);
    setName('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-on-surface/45 p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-tree-title"
    >
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-surface-lowest rounded-t-3xl sm:rounded-2xl border border-outline-variant p-5 flex flex-col gap-4 animate-sheet-enter"
      >
        <div className="flex items-center justify-between">
          <h2 id="add-tree-title" className="text-lg font-bold text-on-surface">
            Yangi daraxt qo‘shish
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Yopish"
            className="w-10 h-10 rounded-full border border-outline-variant flex items-center justify-center text-on-surface-variant hover:bg-surface-low cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex flex-col gap-3">
          <div>
            <label htmlFor="new-tree-name" className="block text-xs font-medium text-on-surface-variant mb-1">
              Daraxt nomi
            </label>
            <input
              id="new-tree-name"
              required
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Masalan: Anjir bog‘i 2-daraxt"
              className="w-full min-h-[44px] rounded-xl border border-outline-variant px-3.5 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="new-tree-species" className="block text-xs font-medium text-on-surface-variant mb-1">
                Daraxt turi
              </label>
              <select
                id="new-tree-species"
                value={species}
                onChange={(e) => setSpecies(e.target.value)}
                className="w-full min-h-[44px] rounded-xl border border-outline-variant bg-surface-lowest px-3 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
              >
                <option value="Shaftoli">Shaftoli</option>
                <option value="O‘rik">O‘rik</option>
                <option value="Olma">Olma</option>
                <option value="Gilos">Gilos</option>
                <option value="Nok">Nok</option>
              </select>
            </div>
            <div>
              <label htmlFor="new-tree-age" className="block text-xs font-medium text-on-surface-variant mb-1">
                Taxminiy yoshi
              </label>
              <input
                id="new-tree-age"
                type="number"
                min={1}
                max={60}
                value={age}
                onChange={(e) => setAge(e.target.value)}
                className="w-full min-h-[44px] rounded-xl border border-outline-variant px-3.5 text-sm text-on-surface tabular-nums focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
              />
            </div>
          </div>

          <div>
            <span className="block text-xs font-medium text-on-surface-variant mb-1.5">Parvarish maqsadi</span>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setPurpose('pruning')}
                className={`min-h-[44px] rounded-xl border text-sm font-semibold cursor-pointer transition-colors ${
                  purpose === 'pruning'
                    ? 'border-primary bg-primary-container text-primary'
                    : 'border-outline-variant bg-surface-lowest text-on-surface-variant'
                }`}
              >
                Butash
              </button>
              <button
                type="button"
                onClick={() => setPurpose('grafting')}
                className={`min-h-[44px] rounded-xl border text-sm font-semibold cursor-pointer transition-colors ${
                  purpose === 'grafting'
                    ? 'border-primary bg-primary-container text-primary'
                    : 'border-outline-variant bg-surface-lowest text-on-surface-variant'
                }`}
              >
                Payvandlash
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2 pt-2">
          <button
            type="submit"
            className="w-full min-h-[48px] rounded-xl bg-primary text-on-primary text-sm font-semibold cursor-pointer active:scale-[0.98] transition-transform"
          >
            Saqlash
          </button>
          <button
            type="button"
            onClick={onClose}
            className="w-full min-h-[44px] rounded-xl bg-surface-low text-on-surface text-sm font-semibold cursor-pointer"
          >
            Bekor qilish
          </button>
        </div>
      </form>
    </div>
  );
}
