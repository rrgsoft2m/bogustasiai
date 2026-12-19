import { useState } from 'react';
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  GitBranch,
  Home,
  MapPin,
  MoreHorizontal,
  Scissors,
  TreeDeciduous,
} from 'lucide-react';
import { BranchMapCanvas } from '../components/BranchMapCanvas';
import { OrchardImage } from '../components/OrchardImage';
import type { TelegramRoute, TreeRecord, WeatherContext } from '../types';

interface TelegramMiniAppScreenProps {
  route: TelegramRoute;
  trees: TreeRecord[];
  activeTree: TreeRecord;
  weather: WeatherContext;
  onRouteChange: (route: TelegramRoute) => void;
  onCloseMiniApp: () => void;
  onOpenAnalyze: (purpose: 'pruning' | 'grafting') => void;
  onOpenWeather: () => void;
  onConfirmBranchReview: (treeId: string, branchId: string) => void;
}

export function TelegramMiniAppScreen({
  route,
  trees,
  activeTree,
  weather,
  onRouteChange,
  onCloseMiniApp,
  onOpenAnalyze,
  onOpenWeather,
  onConfirmBranchReview,
}: TelegramMiniAppScreenProps) {
  const priorityBranch =
    activeTree.branches.find((b) => b.status === 'priority') ?? activeTree.branches[0];
  const [selectedBranchId, setSelectedBranchId] = useState(priorityBranch?.id ?? '');
  const [menuOpen, setMenuOpen] = useState(false);

  const currentBranch =
    activeTree.branches.find((b) => b.id === selectedBranchId) ?? priorityBranch;

  const isMap = route === 'tg-branch-map';

  return (
    <div className="w-full max-w-md mx-auto bg-surface min-h-[calc(100vh-2rem)] lg:min-h-[760px] lg:rounded-3xl lg:border lg:border-outline-variant lg:shadow-sm lg:overflow-hidden flex flex-col relative">
      {/* Telegram WebApp Native-Style Header */}
      <header className="px-4 py-3 flex items-center justify-between bg-surface-lowest border-b border-outline-variant sticky top-0 z-20">
        {isMap ? (
          <button
            type="button"
            onClick={() => onRouteChange('tg-home')}
            className="inline-flex items-center gap-0.5 min-h-[40px] text-primary text-sm font-semibold cursor-pointer whitespace-nowrap"
          >
            <ChevronLeft className="w-5 h-5" strokeWidth={1.75} />
            <span>Orqaga</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={onCloseMiniApp}
            aria-label="Mini-ilovani yopish"
            className="inline-flex items-center min-h-[40px] px-1 text-primary text-sm font-semibold cursor-pointer whitespace-nowrap"
          >
            Yopish
          </button>
        )}

        <div className="text-center min-w-0">
          <span className="font-headline text-sm font-bold text-on-surface block truncate">
            {isMap ? 'Butash tahlili' : 'Bog‘ Ustasi AI'}
          </span>
          <span className="text-[11px] text-on-surface-variant block truncate">
            {isMap ? `${activeTree.name} · mini-ilova` : 'mini-ilova'}
          </span>
        </div>

        {isMap ? (
          <span className="text-xs font-semibold text-primary bg-primary-container px-2.5 py-1 rounded-lg whitespace-nowrap shrink-0">
            Tayyor
          </span>
        ) : (
          <div className="relative">
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Qo‘shimcha menyu"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full text-on-surface-variant hover:bg-surface-low cursor-pointer"
            >
              <MoreHorizontal className="w-5 h-5" />
            </button>
            {menuOpen && (
              <div className="absolute right-0 mt-1 w-48 bg-surface-lowest border border-outline-variant rounded-xl shadow-md p-1.5 z-30">
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onCloseMiniApp();
                  }}
                  className="w-full text-left px-3 py-2 rounded-lg text-xs font-medium text-on-surface hover:bg-surface-low cursor-pointer"
                >
                  Mobil ilovaga o‘tish
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenWeather();
                  }}
                  className="w-full text-left px-3 py-2 rounded-lg text-xs font-medium text-on-surface hover:bg-surface-low cursor-pointer"
                >
                  Joylashuvni o‘zgartirish
                </button>
              </div>
            )}
          </div>
        )}
      </header>

      {/* Body */}
      <main className="flex-1 flex flex-col gap-4 px-4 pt-4 pb-24">
        {!isMap ? (
          <>
            {/* Telegram User Greeting */}
            <section className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <h1 className="font-headline text-xl font-bold text-on-surface truncate">
                  Assalomu alaykum, Aziz!
                </h1>
                <p className="text-sm text-on-surface-variant">
                  Telegram orqali tezkor daraxt tahlili
                </p>
              </div>
              <div className="w-10 h-10 rounded-full bg-primary-container text-primary flex items-center justify-center font-headline text-base font-bold shrink-0">
                A
              </div>
            </section>

            {/* Compact Hero Action Card */}
            <section className="rounded-2xl bg-primary text-on-primary p-4 flex flex-col gap-3.5 shadow-xs">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-primary-container text-primary flex items-center justify-center shrink-0">
                  <Camera className="w-5 h-5" strokeWidth={1.75} />
                </div>
                <div className="min-w-0">
                  <h2 className="font-headline text-base font-bold text-on-primary">
                    Yangi surat yuklash
                  </h2>
                  <p className="text-xs text-on-primary/90">
                    Butash yoki payvandlash uchun bitta shoxni tekshiring
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onOpenAnalyze('pruning')}
                className="w-full min-h-[44px] px-4 rounded-xl bg-surface-lowest text-primary text-sm font-semibold cursor-pointer active:scale-[0.98] transition-transform"
              >
                Daraxtni tahlil qilish
              </button>
            </section>

            {/* Two-Column Purpose Shortcuts */}
            <section className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => onRouteChange('tg-branch-map')}
                className="bg-surface-lowest border border-outline-variant rounded-2xl p-3 flex items-center gap-2.5 hover:bg-primary-container transition-colors text-left cursor-pointer"
              >
                <div className="w-9 h-9 rounded-full bg-primary-container text-primary flex items-center justify-center shrink-0">
                  <Scissors className="w-4 h-4" strokeWidth={1.75} />
                </div>
                <div className="min-w-0">
                  <span className="font-headline text-sm font-bold text-on-surface block truncate">
                    Butash
                  </span>
                  <span className="text-[11px] text-on-surface-variant block truncate">
                    1-shox tahlili
                  </span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => onOpenAnalyze('grafting')}
                className="bg-surface-lowest border border-outline-variant rounded-2xl p-3 flex items-center gap-2.5 hover:bg-primary-container transition-colors text-left cursor-pointer"
              >
                <div className="w-9 h-9 rounded-full bg-primary-container text-primary flex items-center justify-center shrink-0">
                  <GitBranch className="w-4 h-4" strokeWidth={1.75} />
                </div>
                <div className="min-w-0">
                  <span className="font-headline text-sm font-bold text-on-surface block truncate">
                    Payvandlash
                  </span>
                  <span className="text-[11px] text-on-surface-variant block truncate">
                    Nav mosligi
                  </span>
                </div>
              </button>
            </section>

            {/* Active Tree Card */}
            <section className="flex flex-col gap-2">
              <h2 className="font-headline text-sm font-bold text-on-surface">Oxirgi daraxt</h2>
              <button
                type="button"
                onClick={() => onRouteChange('tg-branch-map')}
                className="w-full text-left bg-surface-lowest border border-outline-variant rounded-2xl p-3 flex items-center gap-3 hover:bg-primary-container/40 transition-colors cursor-pointer"
              >
                <OrchardImage
                  src={activeTree.imageUrl}
                  alt={activeTree.name}
                  className="w-14 h-14 rounded-xl object-cover shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <h3 className="font-headline text-base font-bold text-on-surface truncate">
                    {activeTree.name}
                  </h3>
                  <p className="text-xs text-on-surface-variant truncate">
                    Taxminiy tur: {activeTree.speciesEstimate} · {trees.length} ta daraxt
                  </p>
                </div>
                <ChevronRight className="w-5 h-5 text-on-surface-variant shrink-0" />
              </button>
            </section>

            {/* Manual Location Fallback Note */}
            <aside className="bg-surface-low border border-outline-variant rounded-2xl p-3.5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <MapPin className="w-4 h-4 text-primary shrink-0" strokeWidth={1.75} />
                <span className="text-xs text-on-surface truncate">
                  {weather.city} · Quyosh yo‘nalishini yangilash
                </span>
              </div>
              <button
                type="button"
                onClick={onOpenWeather}
                className="text-xs font-semibold text-primary shrink-0 cursor-pointer hover:underline"
              >
                Kiritish
              </button>
            </aside>
          </>
        ) : (
          <>
            <BranchMapCanvas
              imageUrl={activeTree.imageUrl}
              imageAlt={`Shoxlar belgilangan ${activeTree.name}`}
              branches={activeTree.branches}
              selectedBranchId={currentBranch?.id ?? ''}
              hidePriorityBranch={false}
              onSelectBranch={setSelectedBranchId}
              compact
            />

            {currentBranch && (
              <section className="bg-surface-lowest border border-outline-variant rounded-2xl p-4 flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-on-error-container bg-error-container px-2.5 py-1 rounded-lg">
                    {currentBranch.status === 'priority'
                      ? 'Birinchi bo‘lib ko‘rib chiqing'
                      : currentBranch.status === 'inspect'
                        ? 'Tekshirish kerak'
                        : 'Saqlash'}
                  </span>
                  <span className="font-mono text-xs text-on-surface-variant tabular-nums">
                    {currentBranch.id}
                  </span>
                </div>
                <h1 className="font-headline text-base font-bold text-on-surface">
                  {currentBranch.title}
                </h1>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  Bu faqat taxminiy AI tahlili. Agar shox ko‘rinishi yetarli bo‘lmasa, boshqa tomondan surat yuklang.
                </p>
              </section>
            )}
          </>
        )}
      </main>

      {/* Telegram Bottom Bar / MainButton */}
      {isMap ? (
        <div className="absolute lg:sticky bottom-0 left-0 right-0 bg-surface-lowest border-t border-outline-variant p-3.5 z-20">
          <button
            type="button"
            onClick={() => {
              if (priorityBranch) {
                onConfirmBranchReview(activeTree.id, priorityBranch.id);
              }
              onRouteChange('tg-home');
            }}
            className="w-full min-h-[48px] rounded-xl bg-primary text-on-primary text-sm font-semibold cursor-pointer active:scale-[0.98] transition-transform"
          >
            Ko‘rib chiqdim
          </button>
        </div>
      ) : (
        <nav
          aria-label="Telegram mini-ilova navigatsiyasi"
          className="fixed lg:sticky bottom-0 left-0 right-0 bg-surface-lowest border-t border-outline-variant px-3 py-1.5 grid grid-cols-3 items-center z-20"
        >
          <button
            type="button"
            onClick={() => onRouteChange('tg-home')}
            className="flex flex-col items-center justify-center gap-0.5 py-1 text-primary min-h-[44px] cursor-pointer"
          >
            <Home className="w-5 h-5" strokeWidth={2} />
            <span className="text-[11px] font-medium">Bosh sahifa</span>
          </button>

          <button
            type="button"
            onClick={() => onOpenAnalyze('pruning')}
            className="flex flex-col items-center justify-center gap-0.5 py-1 text-primary min-h-[44px] cursor-pointer"
          >
            <div className="w-11 h-11 rounded-full bg-primary text-on-primary flex items-center justify-center -mt-4 shadow-sm">
              <Camera className="w-5 h-5" strokeWidth={1.75} />
            </div>
            <span className="text-[11px] font-medium">Tahlil</span>
          </button>

          <button
            type="button"
            onClick={() => onRouteChange('tg-branch-map')}
            className="flex flex-col items-center justify-center gap-0.5 py-1 text-on-surface-variant hover:text-primary min-h-[44px] cursor-pointer"
          >
            <TreeDeciduous className="w-5 h-5" strokeWidth={1.75} />
            <span className="text-[11px] font-medium">Daraxtlarim</span>
          </button>
        </nav>
      )}
    </div>
  );
}
