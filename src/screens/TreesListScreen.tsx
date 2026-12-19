import { useState } from 'react';
import { ChevronRight, Plus, Scissors, GitBranch, Trash2 } from 'lucide-react';
import { OrchardImage } from '../components/OrchardImage';
import type { MobileRoute, TreeRecord } from '../types';

interface TreesListScreenProps {
  trees: TreeRecord[];
  onAddTree: () => void;
  onSelectTree: (treeId: string, route: MobileRoute) => void;
  onDeleteTree: (treeId: string) => void;
}

export function TreesListScreen({
  trees,
  onAddTree,
  onSelectTree,
  onDeleteTree,
}: TreesListScreenProps) {
  const [filter, setFilter] = useState<'all' | 'pruning' | 'grafting'>('all');

  const filtered = trees.filter((t) => (filter === 'all' ? true : t.purpose === filter));

  return (
    <div className="flex flex-col gap-5">
      <header className="flex items-center justify-between gap-4 pb-3 border-b border-outline-variant">
        <div>
          <h1 className="font-headline text-xl sm:text-2xl font-bold text-on-surface">Daraxtlarim</h1>
          <p className="text-xs text-on-surface-variant mt-0.5 tabular-nums">
            Bog‘ingizda {trees.length} ta daraxt qayd etilgan
          </p>
        </div>
        <button
          type="button"
          onClick={onAddTree}
          className="min-h-[44px] px-4 py-2 rounded-xl bg-primary text-on-primary text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
        >
          <Plus className="w-4 h-4" strokeWidth={2} />
          <span>Daraxt qo‘shish</span>
        </button>
      </header>

      <div className="flex items-center gap-1 p-1 bg-surface-low rounded-xl border border-outline-variant w-fit">
        <button
          type="button"
          onClick={() => setFilter('all')}
          className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
            filter === 'all' ? 'bg-surface-lowest text-on-surface shadow-xs' : 'text-on-surface-variant hover:text-on-surface'
          }`}
        >
          Barchasi ({trees.length})
        </button>
        <button
          type="button"
          onClick={() => setFilter('pruning')}
          className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
            filter === 'pruning' ? 'bg-surface-lowest text-primary shadow-xs' : 'text-on-surface-variant hover:text-on-surface'
          }`}
        >
          <Scissors className="w-3.5 h-3.5" />
          Butash
        </button>
        <button
          type="button"
          onClick={() => setFilter('grafting')}
          className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
            filter === 'grafting' ? 'bg-surface-lowest text-primary shadow-xs' : 'text-on-surface-variant hover:text-on-surface'
          }`}
        >
          <GitBranch className="w-3.5 h-3.5" />
          Payvandlash
        </button>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-outline-variant bg-surface-lowest p-8 text-center">
          <p className="font-headline text-base font-semibold text-on-surface">
            Bu bo‘limda daraxt topilmadi
          </p>
          <p className="text-sm text-on-surface-variant mt-1">
            Yangi daraxt qo‘shib parvarishni boshlang.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((tree) => {
            const priorityCount = tree.branches.filter((b) => b.status === 'priority').length;
            return (
              <article
                key={tree.id}
                className="bg-surface-lowest border border-outline-variant rounded-2xl p-4 flex flex-col gap-3.5 shadow-xs"
              >
                <div className="flex items-start gap-3.5">
                  <OrchardImage
                    src={tree.imageUrl}
                    alt={tree.name}
                    className="w-20 h-20 rounded-xl object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h2 className="font-headline text-base font-bold text-on-surface truncate">
                        {tree.name}
                      </h2>
                      <span
                        className={`text-xs font-medium shrink-0 ${
                          tree.statusTone === 'warning' ? 'text-on-warning-container' : 'text-primary'
                        }`}
                      >
                        {tree.statusLabel}
                      </span>
                    </div>
                    <p className="text-sm text-on-surface-variant mt-0.5">
                      {tree.speciesEstimate} · {tree.ageEstimate}
                    </p>
                    <p className="text-xs text-on-surface-variant mt-1 tabular-nums">
                      {tree.analyzedDate} · {priorityCount} ta asosiy shox
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 pt-3 border-t border-outline-variant">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onSelectTree(tree.id, 'analysis')}
                      className="min-h-[40px] px-3.5 py-2 rounded-xl bg-primary-container text-on-primary-container text-xs font-semibold inline-flex items-center gap-1 hover:bg-secondary-container transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>Tahlil</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onSelectTree(tree.id, 'branch-map')}
                      className="min-h-[40px] px-3.5 py-2 rounded-xl border border-outline-variant text-on-surface text-xs font-semibold hover:bg-surface-low transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Shoxlar xaritasi
                    </button>
                  </div>
                  {trees.length > 1 && (
                    <button
                      type="button"
                      onClick={() => onDeleteTree(tree.id)}
                      aria-label={`${tree.name} daraxtini o‘chirish`}
                      className="w-10 h-10 rounded-xl text-on-surface-variant hover:text-error hover:bg-error-container/60 flex items-center justify-center transition-colors cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-4 h-4" strokeWidth={1.75} />
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
