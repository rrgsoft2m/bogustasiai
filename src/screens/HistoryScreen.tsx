import { ChevronRight } from 'lucide-react';
import { OrchardImage } from '../components/OrchardImage';
import type { HistoryEntry } from '../types';

interface HistoryScreenProps {
  history: HistoryEntry[];
  onOpenTree: (treeId: string) => void;
}

export function HistoryScreen({ history, onOpenTree }: HistoryScreenProps) {
  return (
    <div className="flex flex-col gap-5">
      <header className="pb-3 border-b border-outline-variant">
        <h1 className="font-headline text-xl sm:text-2xl font-bold text-on-surface">Tarix</h1>
        <p className="text-xs text-on-surface-variant mt-0.5 tabular-nums">
          Saqlangan tahlillar va ko‘rib chiqilgan shoxlar ({history.length})
        </p>
      </header>

      {history.length === 0 ? (
        <div className="bg-surface-lowest border border-outline-variant rounded-2xl p-8 text-center">
          <p className="font-headline text-base font-semibold text-on-surface">Hozircha yozuvlar yo‘q</p>
          <p className="text-sm text-on-surface-variant mt-1">
            Tahlil natijasi yoki shox ko‘rib chiqilgani tasdiqlanganda bu yerda ko‘rinadi.
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {history.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onOpenTree(item.treeId)}
              className="w-full text-left bg-surface-lowest border border-outline-variant rounded-2xl p-4 flex items-center gap-4 hover:bg-primary-container/40 transition-colors cursor-pointer"
            >
              <OrchardImage
                src={item.imageUrl}
                alt={item.treeName}
                className="w-16 h-16 rounded-xl object-cover shrink-0"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-headline text-sm sm:text-base font-semibold text-on-surface truncate">
                    {item.treeName}
                  </span>
                  <span className="font-mono text-xs text-on-surface-variant shrink-0 tabular-nums">
                    {item.branchId}
                  </span>
                </div>
                <p className="text-sm text-on-surface mt-0.5">{item.actionTitle}</p>
                <p className="text-xs text-on-surface-variant mt-1 truncate">
                  {item.purpose === 'grafting' ? 'Payvandlash' : 'Butash'} · {item.dateLabel}
                </p>
              </div>
              <ChevronRight className="w-5 h-5 text-on-surface-variant shrink-0" strokeWidth={1.75} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
