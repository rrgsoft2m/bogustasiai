import { useState } from 'react';
import { ArrowRight, Camera, Check, ChevronLeft, Info, Save } from 'lucide-react';
import { BranchMapCanvas } from '../components/BranchMapCanvas';
import type { TreeRecord } from '../types';

interface AnalysisOverviewScreenProps {
  tree: TreeRecord;
  onBack: () => void;
  onOpenBranchMap: () => void;
  onRequestNewAngle: () => void;
  onSaveSnapshot: () => void;
}

export function AnalysisOverviewScreen({
  tree,
  onBack,
  onOpenBranchMap,
  onRequestNewAngle,
  onSaveSnapshot,
}: AnalysisOverviewScreenProps) {
  const [angleIndex, setAngleIndex] = useState(0);
  const [savedFeedback, setSavedFeedback] = useState(false);

  const photos = tree.anglePhotos.length > 0 ? tree.anglePhotos : [{ label: 'Old ko‘rinish', imageUrl: tree.imageUrl, summaryNote: '' }];
  const currentPhoto = photos[angleIndex] ?? photos[0];

  const preserveCount = tree.branches.filter((b) => b.status === 'preserve').length;
  const inspectCount = tree.branches.filter((b) => b.status === 'inspect').length;
  const priorityCount = tree.branches.filter((b) => b.status === 'priority').length;
  const priorityBranch = tree.branches.find((b) => b.status === 'priority') ?? tree.branches[0];

  const handleSave = () => {
    onSaveSnapshot();
    setSavedFeedback(true);
    setTimeout(() => setSavedFeedback(false), 2000);
  };

  return (
    <div className="flex flex-col gap-5 pb-24 lg:pb-6">
      <header className="flex items-center justify-between gap-3 pb-3 border-b border-outline-variant">
        <button
          type="button"
          onClick={onBack}
          aria-label="Bosh sahifaga qaytish"
          className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-lowest border border-outline-variant text-on-surface hover:bg-surface-low transition-colors cursor-pointer shrink-0"
        >
          <ChevronLeft className="w-5 h-5" strokeWidth={1.75} />
        </button>
        <div className="text-center min-w-0">
          <h1 className="font-headline text-base sm:text-lg font-bold text-on-surface truncate">
            Tahlil natijasi
          </h1>
          <p className="font-mono text-xs text-on-surface-variant truncate">
            {tree.analyzedDate} · {tree.purpose === 'grafting' ? 'Payvandlash' : 'Butash'}
          </p>
        </div>
        <span className="text-xs font-semibold text-primary bg-primary-container px-3 py-1.5 rounded-lg whitespace-nowrap shrink-0">
          Tayyor
        </span>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start">
        <div className="lg:col-span-6 flex flex-col gap-4">
          {/* Tree Identity & Estimate Header */}
          <section className="bg-surface-lowest border border-outline-variant rounded-2xl p-4 sm:p-5 flex items-center justify-between gap-3 lg:hidden">
            <div className="min-w-0">
              <h2 className="font-headline text-xl font-bold text-on-surface truncate">{tree.name}</h2>
              <p className="text-sm text-on-surface-variant truncate">
                Taxminiy tur: {tree.speciesEstimate} · {tree.ageEstimate}
              </p>
            </div>
            <span className="text-xs font-medium text-on-primary-container bg-primary-container px-2.5 py-1.5 rounded-lg whitespace-nowrap shrink-0">
              Ishonch: {tree.confidenceLabel}
            </span>
          </section>

          <BranchMapCanvas
            imageUrl={currentPhoto.imageUrl}
            imageAlt={`${tree.name} daraxti tahlil surati`}
            branches={angleIndex === 0 ? tree.branches : []}
            selectedBranchId={priorityBranch?.id ?? ''}
            hidePriorityBranch={false}
            onSelectBranch={onOpenBranchMap}
            showLegend={false}
            overlayCaption={`${currentPhoto.label} · ${angleIndex + 1}/${photos.length} surat`}
            onExpandClick={onOpenBranchMap}
          />

          {photos.length > 1 && (
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {photos.map((photo, idx) => (
                <button
                  key={photo.label}
                  type="button"
                  onClick={() => setAngleIndex(idx)}
                  className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                    idx === angleIndex
                      ? 'bg-primary text-on-primary border-primary'
                      : 'bg-surface-lowest text-on-surface-variant border-outline-variant hover:bg-surface-low'
                  }`}
                >
                  {photo.label}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-6 flex flex-col gap-5">
          {/* Desktop Identity Header */}
          <section className="hidden lg:flex bg-surface-lowest border border-outline-variant rounded-2xl p-5 items-center justify-between gap-4">
            <div className="min-w-0">
              <h2 className="font-headline text-2xl font-bold text-on-surface truncate">{tree.name}</h2>
              <p className="text-sm text-on-surface-variant mt-0.5">
                Taxminiy tur: {tree.speciesEstimate} · {tree.ageEstimate}
              </p>
            </div>
            <span className="text-xs font-medium text-on-primary-container bg-primary-container px-3 py-1.5 rounded-lg whitespace-nowrap shrink-0">
              Ishonch: {tree.confidenceLabel}
            </span>
          </section>

          {/* Branch Overlay Legend */}
          <section className="bg-surface-lowest border border-outline-variant rounded-2xl p-5 flex flex-col gap-3.5 shadow-xs">
            <h3 className="font-headline text-base font-semibold text-on-surface">
              Shoxlar holati (taxminiy)
            </h3>
            <ul className="flex flex-col gap-2.5">
              <li className="flex items-center justify-between gap-3 px-3.5 py-3 rounded-xl bg-primary-container">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="w-3 h-3 rounded-full bg-leaf-green shrink-0" aria-hidden="true" />
                  <span className="text-sm text-on-primary-container truncate">Saqlash tavsiya etiladi</span>
                </div>
                <span className="font-mono text-xs text-on-primary-container tabular-nums shrink-0">
                  {preserveCount} shox
                </span>
              </li>
              <li className="flex items-center justify-between gap-3 px-3.5 py-3 rounded-xl bg-warning-container">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="w-3 h-3 rounded-full bg-branch-yellow shrink-0" aria-hidden="true" />
                  <span className="text-sm text-on-warning-container truncate">Qo‘shimcha tekshirish kerak</span>
                </div>
                <span className="font-mono text-xs text-on-warning-container tabular-nums shrink-0">
                  {inspectCount} shox
                </span>
              </li>
              <li className="flex items-center justify-between gap-3 px-3.5 py-3 rounded-xl bg-error-container">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="w-3 h-3 rounded-full bg-pruning-red shrink-0" aria-hidden="true" />
                  <span className="text-sm text-on-error-container truncate">Birinchi bo‘lib ko‘rib chiqing</span>
                </div>
                <span className="font-mono text-xs text-on-error-container tabular-nums shrink-0">
                  {priorityCount} shox
                </span>
              </li>
            </ul>
          </section>

          {/* Single-Branch Recommendation Explanation */}
          <section className="bg-surface-lowest border border-outline-variant rounded-2xl p-5 flex flex-col gap-2.5">
            <div className="flex items-center gap-2 text-on-surface">
              <Info className="w-5 h-5 text-primary shrink-0" strokeWidth={1.75} />
              <h3 className="font-headline text-base font-semibold">Nima uchun faqat bitta shox?</h3>
            </div>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              {tree.singleBranchReason}
            </p>
          </section>

          {/* Secondary Actions */}
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={onRequestNewAngle}
              className="min-h-[44px] px-3 py-2.5 rounded-xl bg-surface-lowest border border-outline-variant text-on-surface text-xs sm:text-sm font-medium inline-flex items-center justify-center gap-2 hover:bg-surface-low transition-colors cursor-pointer whitespace-nowrap"
            >
              <Camera className="w-4 h-4 shrink-0" strokeWidth={1.75} />
              <span>Boshqa burchakdan</span>
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="min-h-[44px] px-3 py-2.5 rounded-xl bg-surface-lowest border border-outline-variant text-on-surface text-xs sm:text-sm font-medium inline-flex items-center justify-center gap-2 hover:bg-surface-low transition-colors cursor-pointer whitespace-nowrap"
            >
              {savedFeedback ? (
                <>
                  <Check className="w-4 h-4 text-primary shrink-0" strokeWidth={2} />
                  <span className="text-primary">Saqlandi</span>
                </>
              ) : (
                <>
                  <Save className="w-4 h-4 shrink-0" strokeWidth={1.75} />
                  <span>Natijani saqlash</span>
                </>
              )}
            </button>
          </div>

          <button
            type="button"
            onClick={onOpenBranchMap}
            className="hidden lg:inline-flex w-full min-h-[48px] px-6 py-3 rounded-xl bg-primary text-on-primary text-sm font-semibold items-center justify-center gap-2 transition-transform active:scale-[0.98] hover:opacity-95 cursor-pointer"
          >
            <span>Butash tavsiyasini ko‘rish</span>
            <ArrowRight className="w-4 h-4" strokeWidth={2} />
          </button>
        </div>
      </div>

      {/* Fixed Bottom Primary Action on Mobile */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-surface-lowest border-t border-outline-variant p-4 z-30">
        <button
          type="button"
          onClick={onOpenBranchMap}
          className="w-full min-h-[48px] px-6 py-3 rounded-xl bg-primary text-on-primary text-sm font-semibold inline-flex items-center justify-center gap-2 transition-transform active:scale-[0.98] cursor-pointer"
        >
          <span>Butash tavsiyasini ko‘rish</span>
          <ArrowRight className="w-4 h-4" strokeWidth={2} />
        </button>
      </div>
    </div>
  );
}
