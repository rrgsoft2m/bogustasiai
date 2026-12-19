import { Info } from 'lucide-react';
import type { BranchAnnotation } from '../types';
import { OrchardImage } from './OrchardImage';

interface BranchMapCanvasProps {
  imageUrl: string;
  imageAlt: string;
  branches: BranchAnnotation[];
  selectedBranchId: string;
  hidePriorityBranch: boolean;
  onSelectBranch: (branchId: string) => void;
  compact?: boolean;
  showLegend?: boolean;
  overlayCaption?: string;
  onExpandClick?: () => void;
}

export function BranchMapCanvas({
  imageUrl,
  imageAlt,
  branches,
  selectedBranchId,
  hidePriorityBranch,
  onSelectBranch,
  compact = false,
  showLegend = true,
  overlayCaption,
  onExpandClick,
}: BranchMapCanvasProps) {
  return (
    <div className="rounded-2xl overflow-hidden border border-outline-variant bg-surface-lowest shadow-xs">
      <div className={`relative w-full ${compact ? 'aspect-[3/4] max-h-[380px]' : 'aspect-[3/4] max-h-[540px]'} bg-surface-low mx-auto`}>
        <OrchardImage
          src={imageUrl}
          alt={imageAlt}
          className="w-full h-full object-cover"
        />

        <svg
          viewBox="0 0 300 400"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 w-full h-full"
          aria-label="Shox belgilari xaritasi"
        >
          {branches.map((branch) => {
            const isSelected = branch.id === selectedBranchId;
            if (branch.status === 'preserve') {
              return (
                <g
                  key={branch.id}
                  onClick={() => onSelectBranch(branch.id)}
                  className="cursor-pointer focus:outline-none"
                  role="button"
                  tabIndex={0}
                  aria-label={`${branch.id}: ${branch.title} — Saqlash`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectBranch(branch.id);
                    }
                  }}
                >
                  <path
                    d={branch.path}
                    fill="none"
                    stroke="transparent"
                    strokeWidth={18}
                    strokeLinecap="round"
                  />
                  <path
                    d={branch.path}
                    fill="none"
                    stroke="#42A66C"
                    strokeWidth={isSelected ? 6 : 4.5}
                    strokeLinecap="round"
                    opacity={isSelected ? 1 : 0.88}
                  />
                  {isSelected && (
                    <circle
                      cx={branch.focusX}
                      cy={branch.focusY}
                      r={10}
                      fill="#42A66C"
                      fillOpacity={0.22}
                      stroke="#42A66C"
                      strokeWidth={2}
                    />
                  )}
                </g>
              );
            }

            if (branch.status === 'inspect') {
              return (
                <g
                  key={branch.id}
                  onClick={() => onSelectBranch(branch.id)}
                  className="cursor-pointer focus:outline-none"
                  role="button"
                  tabIndex={0}
                  aria-label={`${branch.id}: ${branch.title} — Tekshirish`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectBranch(branch.id);
                    }
                  }}
                >
                  <path
                    d={branch.path}
                    fill="none"
                    stroke="transparent"
                    strokeWidth={18}
                    strokeLinecap="round"
                  />
                  <path
                    d={branch.path}
                    fill="none"
                    stroke="#F4C84A"
                    strokeWidth={isSelected ? 6 : 4.5}
                    strokeLinecap="round"
                    strokeDasharray="7 5"
                    opacity={isSelected ? 1 : 0.94}
                  />
                  {isSelected && (
                    <circle
                      cx={branch.focusX}
                      cy={branch.focusY}
                      r={11}
                      fill="#F4C84A"
                      fillOpacity={0.24}
                      stroke="#E6A23C"
                      strokeWidth={2}
                    />
                  )}
                </g>
              );
            }

            return (
              <g
                key={branch.id}
                onClick={() => onSelectBranch(branch.id)}
                className="cursor-pointer transition-opacity duration-200 focus:outline-none"
                style={{ opacity: hidePriorityBranch ? 0.14 : 1 }}
                role="button"
                tabIndex={0}
                aria-label={`${branch.id}: ${branch.title} — Birinchi bo‘lib ko‘rib chiqing`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectBranch(branch.id);
                  }
                }}
              >
                <path
                  d={branch.path}
                  fill="none"
                  stroke="transparent"
                  strokeWidth={22}
                  strokeLinecap="round"
                />
                <path
                  d={branch.path}
                  fill="none"
                  stroke="#E05252"
                  strokeWidth={branch.reviewed ? 5 : 6.5}
                  strokeLinecap="round"
                  strokeDasharray={branch.reviewed ? '6 5' : undefined}
                />
                <circle
                  cx={branch.focusX}
                  cy={branch.focusY}
                  r={isSelected ? 15 : 13}
                  fill="#E05252"
                  fillOpacity={0.22}
                  stroke="#E05252"
                  strokeWidth={2}
                />
                <circle cx={branch.focusX} cy={branch.focusY} r={4.5} fill="#E05252" />
              </g>
            );
          })}
        </svg>

        {hidePriorityBranch && (
          <div className="absolute top-3 left-3 right-3 bg-warning-container border border-outline-variant rounded-xl px-3.5 py-2.5 flex items-center gap-2 shadow-sm animate-fade-in">
            <Info className="w-4 h-4 text-on-warning-container shrink-0" strokeWidth={2} />
            <span className="text-xs font-medium text-on-warning-container">
              Taxminiy ko‘rinish — bu faqat vizual taxmin
            </span>
          </div>
        )}

        {overlayCaption && (
          <div className="absolute bottom-3 left-3 right-3 bg-surface-lowest/95 backdrop-blur-xs border border-outline-variant rounded-xl px-3.5 py-2.5 flex items-center justify-between gap-3 shadow-xs">
            <span className="text-xs font-medium text-on-surface truncate">{overlayCaption}</span>
            {onExpandClick && (
              <button
                type="button"
                onClick={onExpandClick}
                className="text-xs font-semibold text-primary hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                Xaritani kattalashtirish
              </button>
            )}
          </div>
        )}
      </div>

      {showLegend && (
        <div className="px-4 py-2.5 bg-surface-low border-t border-outline-variant flex items-center justify-between gap-3 flex-wrap">
          <span className="inline-flex items-center gap-1.5 text-xs text-on-surface whitespace-nowrap">
            <span className="w-2.5 h-2.5 rounded-full bg-leaf-green shrink-0" aria-hidden="true" />
            Saqlash
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-on-surface whitespace-nowrap">
            <span className="w-2.5 h-2.5 rounded-full bg-branch-yellow shrink-0" aria-hidden="true" />
            Tekshirish
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-on-surface whitespace-nowrap">
            <span className="w-2.5 h-2.5 rounded-full bg-pruning-red shrink-0" aria-hidden="true" />
            1-shox (ko‘rib chiqing)
          </span>
        </div>
      )}
    </div>
  );
}
