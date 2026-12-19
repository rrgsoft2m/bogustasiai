import { useState } from 'react';
import { AlertTriangle, Check, ChevronLeft, Eye, EyeOff, SunMedium } from 'lucide-react';
import { BranchMapCanvas } from '../components/BranchMapCanvas';
import type { TreeRecord } from '../types';

interface BranchMapScreenProps {
  tree: TreeRecord;
  onBack: () => void;
  onConfirmBranchReview: (treeId: string, branchId: string) => void;
  onRequestNewAngle: () => void;
}

export function BranchMapScreen({
  tree,
  onBack,
  onConfirmBranchReview,
  onRequestNewAngle,
}: BranchMapScreenProps) {
  const defaultPriority = tree.branches.find((b) => b.status === 'priority') ?? tree.branches[0];
  const [selectedBranchId, setSelectedBranchId] = useState(defaultPriority?.id ?? '');
  const [hidePriorityBranch, setHidePriorityBranch] = useState(false);
  const [showConfirmSheet, setShowConfirmSheet] = useState(false);

  const selectedBranch =
    tree.branches.find((b) => b.id === selectedBranchId) ?? defaultPriority;

  const isPriority = selectedBranch?.status === 'priority';
  const isInspect = selectedBranch?.status === 'inspect';

  const statusToneClass = isPriority
    ? 'bg-error-container text-on-error-container'
    : isInspect
      ? 'bg-warning-container text-on-warning-container'
      : 'bg-primary-container text-on-primary-container';

  const statusLabel = isPriority
    ? selectedBranch?.reviewed
      ? 'Ko‘rib chiqilgan shox'
      : 'Birinchi tavsiya etilgan shox'
    : isInspect
      ? 'Qo‘shimcha tekshirish kerak'
      : 'Saqlash tavsiya etiladi';

  return (
    <div className="flex flex-col gap-5 pb-24 lg:pb-6">
      <header className="flex items-center justify-between gap-3 pb-3 border-b border-outline-variant">
        <button
          type="button"
          onClick={onBack}
          aria-label="Orqaga"
          className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-lowest border border-outline-variant text-on-surface hover:bg-surface-low transition-colors cursor-pointer shrink-0"
        >
          <ChevronLeft className="w-5 h-5" strokeWidth={1.75} />
        </button>

        <div className="text-center min-w-0">
          <h1 className="font-headline text-base sm:text-lg font-bold text-on-surface truncate">
            Shoxlar xaritasi
          </h1>
          <p className="text-xs text-on-surface-variant truncate">
            {tree.name} · Old burchak
          </p>
        </div>

        <button
          type="button"
          onClick={() => setHidePriorityBranch((prev) => !prev)}
          className="inline-flex items-center justify-center gap-1.5 px-3.5 min-h-[40px] rounded-xl bg-primary-container text-on-primary-container text-xs font-semibold hover:bg-secondary-container transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          {hidePriorityBranch ? (
            <>
              <Eye className="w-3.5 h-3.5 shrink-0" />
              <span>Asl ko‘rinish</span>
            </>
          ) : (
            <>
              <EyeOff className="w-3.5 h-3.5 shrink-0" />
              <span>Yashirib ko‘rish</span>
            </>
          )}
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start">
        <div className="lg:col-span-6">
          <BranchMapCanvas
            imageUrl={tree.imageUrl}
            imageAlt={`Shoxlar belgilangan ${tree.name}`}
            branches={tree.branches}
            selectedBranchId={selectedBranch?.id ?? ''}
            hidePriorityBranch={hidePriorityBranch}
            onSelectBranch={setSelectedBranchId}
          />
        </div>

        <div className="lg:col-span-6 flex flex-col gap-4">
          {selectedBranch && (
            <section className="bg-surface-lowest border border-outline-variant rounded-2xl p-5 flex flex-col gap-4 shadow-xs">
              <div className="flex items-center justify-between gap-2">
                <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold ${statusToneClass}`}>
                  {isPriority && <AlertTriangle className="w-3.5 h-3.5 shrink-0" strokeWidth={2} />}
                  <span>{statusLabel}</span>
                </span>
                <span className="font-mono text-xs text-on-surface-variant tabular-nums">
                  {selectedBranch.id}
                </span>
              </div>

              <div>
                <h2 className="font-headline text-lg font-bold text-on-surface mb-1.5">
                  {selectedBranch.title}
                </h2>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  {selectedBranch.description}
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-primary-container flex items-center gap-2.5">
                <SunMedium className="w-5 h-5 text-primary shrink-0" strokeWidth={1.75} />
                <span className="text-xs font-medium text-on-primary-container">
                  Maqsad: {selectedBranch.goal}
                </span>
              </div>

              <div className="flex items-center justify-between gap-3 pt-3 border-t border-outline-variant">
                <button
                  type="button"
                  onClick={onRequestNewAngle}
                  className="text-xs font-semibold text-primary hover:underline cursor-pointer"
                >
                  Boshqa burchakdan tekshirish
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (defaultPriority) {
                      setSelectedBranchId(defaultPriority.id);
                      setHidePriorityBranch(false);
                    }
                  }}
                  className="text-xs font-medium text-on-surface-variant hover:underline cursor-pointer"
                >
                  Qayta tekshirish
                </button>
              </div>
            </section>
          )}

          {/* Branch Selector List for Quick Keyboard / Touch Inspection */}
          <section className="bg-surface-lowest border border-outline-variant rounded-2xl p-4 flex flex-col gap-2">
            <h3 className="text-xs font-semibold text-on-surface-variant px-1">
              Belgilangan shoxlar ro‘yxati
            </h3>
            <div className="flex flex-col gap-1.5">
              {tree.branches.map((branch) => {
                const active = branch.id === selectedBranch?.id;
                const dotColor =
                  branch.status === 'priority'
                    ? 'bg-pruning-red'
                    : branch.status === 'inspect'
                      ? 'bg-branch-yellow'
                      : 'bg-leaf-green';
                return (
                  <button
                    key={branch.id}
                    type="button"
                    onClick={() => setSelectedBranchId(branch.id)}
                    className={`w-full min-h-[44px] px-3 py-2 rounded-xl text-left flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                      active ? 'bg-primary-container text-on-surface' : 'hover:bg-surface-low text-on-surface'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${dotColor}`} aria-hidden="true" />
                      <span className="text-sm font-medium truncate">{branch.title}</span>
                    </div>
                    <span className="font-mono text-xs text-on-surface-variant shrink-0 tabular-nums">
                      {branch.id}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          <button
            type="button"
            onClick={() => setShowConfirmSheet(true)}
            className="hidden lg:inline-flex w-full min-h-[48px] px-6 py-3 rounded-xl bg-primary text-on-primary text-sm font-semibold items-center justify-center gap-2 transition-transform active:scale-[0.98] hover:opacity-95 cursor-pointer"
          >
            <Check className="w-4 h-4" strokeWidth={2} />
            <span>{defaultPriority?.reviewed ? 'Yana ko‘rib chiqishni tasdiqlash' : 'Ko‘rib chiqdim'}</span>
          </button>
        </div>
      </div>

      {/* Fixed Bottom Confirmation Bar on Mobile */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-surface-lowest border-t border-outline-variant p-4 z-30">
        <button
          type="button"
          onClick={() => setShowConfirmSheet(true)}
          className="w-full min-h-[48px] px-6 py-3 rounded-xl bg-primary text-on-primary text-sm font-semibold inline-flex items-center justify-center gap-2 transition-transform active:scale-[0.98] cursor-pointer"
        >
          <Check className="w-4 h-4" strokeWidth={2} />
          <span>{defaultPriority?.reviewed ? 'Qayta tasdiqlash' : 'Ko‘rib chiqdim'}</span>
        </button>
      </div>

      {/* Interactive Confirmation Bottom Sheet */}
      {showConfirmSheet && defaultPriority && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-on-surface/40 p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-sheet-title"
        >
          <div className="w-full max-w-md bg-surface-lowest rounded-t-3xl sm:rounded-2xl p-6 flex flex-col gap-4 border border-outline-variant animate-sheet-enter">
            <div className="w-10 h-1 rounded-full bg-outline-variant mx-auto mb-1 sm:hidden" />
            <h3 id="confirm-sheet-title" className="font-headline text-xl font-bold text-on-surface">
              Shox {defaultPriority.id} ko‘rib chiqildimi?
            </h3>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              Faqat ushbu bitta tavsiyaga asoslanib boshqa shoxlarni kesmang. Ishni tugatgach, bir xil burchakdan yangi surat yuklang.
            </p>
            <div className="flex flex-col gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => {
                  onConfirmBranchReview(tree.id, defaultPriority.id);
                  setShowConfirmSheet(false);
                }}
                className="w-full min-h-[48px] rounded-xl bg-primary text-on-primary text-sm font-semibold cursor-pointer active:scale-[0.98] transition-transform"
              >
                Tasdiqlash
              </button>
              <button
                type="button"
                onClick={() => setShowConfirmSheet(false)}
                className="w-full min-h-[44px] rounded-xl bg-surface-low text-on-surface text-sm font-semibold cursor-pointer hover:bg-surface-container"
              >
                Bekor qilish
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
