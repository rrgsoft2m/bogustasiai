import {
  Bell,
  Camera,
  ChevronRight,
  GitBranch,
  Info,
  Plus,
  Scissors,
  ShieldCheck,
  SunMedium,
} from 'lucide-react';
import { BrandMark } from '../components/BrandMark';
import { OrchardImage } from '../components/OrchardImage';
import type { CareNotification, MobileRoute, TreeRecord, WeatherContext } from '../types';

interface HomeDashboardScreenProps {
  trees: TreeRecord[];
  weather: WeatherContext;
  notifications: CareNotification[];
  showNotifications: boolean;
  onToggleNotifications: () => void;
  onMarkNotificationsRead: () => void;
  onOpenAnalyze: (purpose: 'pruning' | 'grafting') => void;
  onOpenAddTree: () => void;
  onOpenWeather: () => void;
  onSelectTree: (treeId: string, route: MobileRoute) => void;
  onNavigate: (route: MobileRoute) => void;
}

export function HomeDashboardScreen({
  trees,
  weather,
  notifications,
  showNotifications,
  onToggleNotifications,
  onMarkNotificationsRead,
  onOpenAnalyze,
  onOpenAddTree,
  onOpenWeather,
  onSelectTree,
  onNavigate,
}: HomeDashboardScreenProps) {
  const unreadCount = notifications.filter((n) => !n.read).length;
  const primaryTree = trees[0];

  return (
    <div className="flex flex-col gap-5 lg:gap-6">
      <header className="flex items-center justify-between gap-4 pb-3 border-b border-outline-variant">
        <div className="flex items-center gap-3 min-w-0">
          <div className="lg:hidden">
            <BrandMark size="sm" />
          </div>
          <div className="min-w-0">
            <p className="text-xs text-on-surface-variant truncate lg:hidden">Bog‘ Ustasi AI</p>
            <h1 className="font-headline text-xl sm:text-2xl font-bold text-on-surface truncate">
              Assalomu alaykum!
            </h1>
            <p className="hidden lg:block text-xs text-on-surface-variant mt-0.5">
              Bugungi parvarish rejasi va daraxtlar holati
            </p>
          </div>
        </div>

        <div className="relative shrink-0">
          <button
            type="button"
            onClick={onToggleNotifications}
            aria-label="Bildirishnomalar"
            className="relative inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-lowest border border-outline-variant text-on-surface hover:bg-surface-low transition-colors cursor-pointer"
          >
            <Bell className="w-5 h-5" strokeWidth={1.75} />
            {unreadCount > 0 && (
              <span
                aria-label={`${unreadCount} ta o‘qilmagan eslatma`}
                className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-pruning-red"
              />
            )}
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 max-w-[calc(100vw-2rem)] bg-surface-lowest border border-outline-variant rounded-2xl shadow-lg p-4 z-40 animate-fade-in">
              <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-outline-variant">
                <h2 className="font-headline text-sm font-bold text-on-surface">Eslatmalar</h2>
                {unreadCount > 0 && (
                  <button
                    type="button"
                    onClick={onMarkNotificationsRead}
                    className="text-xs font-semibold text-primary hover:underline cursor-pointer"
                  >
                    Hammasini o‘qilgan deb belgilash
                  </button>
                )}
              </div>
              <ul className="flex flex-col gap-2">
                {notifications.map((notif) => (
                  <li key={notif.id}>
                    <button
                      type="button"
                      onClick={() => {
                        onToggleNotifications();
                        if (primaryTree) {
                          onSelectTree(primaryTree.id, notif.targetRoute);
                        } else {
                          onNavigate(notif.targetRoute);
                        }
                      }}
                      className={`w-full text-left rounded-xl p-3 transition-colors cursor-pointer ${
                        notif.read ? 'bg-surface-low/60 hover:bg-surface-low' : 'bg-primary-container/70 hover:bg-primary-container'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-on-surface">{notif.title}</span>
                        <span className="text-[11px] font-mono text-on-surface-variant shrink-0">
                          {notif.timeLabel}
                        </span>
                      </div>
                      <p className="text-xs text-on-surface-variant mt-1">{notif.detail}</p>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start">
        <div className="lg:col-span-7 flex flex-col gap-5">
          {/* Hero Analysis Card */}
          <section className="rounded-2xl bg-primary text-on-primary p-5 sm:p-6 shadow-xs flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-on-primary/90 w-fit">
                <ShieldCheck className="w-4 h-4 shrink-0" strokeWidth={2} />
                Xavfsiz bosqichma-bosqich tahlil
              </span>
              <h2
                className="font-headline text-2xl sm:text-[26px] font-bold leading-tight text-on-primary"
                style={{ textWrap: 'balance' }}
              >
                Daraxtni suratga olib tekshiring
              </h2>
              <p className="text-sm text-on-primary/90 leading-relaxed max-w-lg">
                Qaysi bitta shoxni ko‘rib chiqish kerakligini va qayerda to‘xtashni bilib oling.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => onOpenAnalyze('pruning')}
                className="sm:w-auto min-h-[48px] px-6 py-3 rounded-xl bg-surface-lowest text-primary text-sm font-semibold inline-flex items-center justify-center gap-2 transition-transform active:scale-[0.98] hover:bg-primary-container cursor-pointer whitespace-nowrap"
              >
                <Camera className="w-5 h-5 shrink-0" strokeWidth={1.75} />
                <span>Daraxtni tahlil qilish</span>
              </button>
              {primaryTree && (
                <button
                  type="button"
                  onClick={() => onSelectTree(primaryTree.id, 'analysis')}
                  className="sm:w-auto min-h-[48px] px-5 py-3 rounded-xl bg-on-primary/15 text-on-primary text-sm font-semibold inline-flex items-center justify-center hover:bg-on-primary/25 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Oxirgi natijani ochish
                </button>
              )}
            </div>
          </section>

          {/* Quick Action Tiles */}
          <section aria-label="Tezkor amallar" className="grid grid-cols-3 gap-3">
            <button
              type="button"
              onClick={() => primaryTree && onSelectTree(primaryTree.id, 'branch-map')}
              className="bg-surface-lowest border border-outline-variant rounded-2xl p-3.5 sm:p-4 flex flex-col items-center justify-center gap-2 text-center min-h-[92px] hover:bg-primary-container transition-colors cursor-pointer"
            >
              <div className="w-10 h-10 rounded-full bg-primary-container text-primary flex items-center justify-center">
                <Scissors className="w-5 h-5" strokeWidth={1.75} />
              </div>
              <span className="text-xs sm:text-sm font-medium text-on-surface whitespace-nowrap">Butash</span>
            </button>

            <button
              type="button"
              onClick={() => onOpenAnalyze('grafting')}
              className="bg-surface-lowest border border-outline-variant rounded-2xl p-3.5 sm:p-4 flex flex-col items-center justify-center gap-2 text-center min-h-[92px] hover:bg-primary-container transition-colors cursor-pointer"
            >
              <div className="w-10 h-10 rounded-full bg-primary-container text-primary flex items-center justify-center">
                <GitBranch className="w-5 h-5" strokeWidth={1.75} />
              </div>
              <span className="text-xs sm:text-sm font-medium text-on-surface whitespace-nowrap">Payvandlash</span>
            </button>

            <button
              type="button"
              onClick={onOpenAddTree}
              className="bg-surface-lowest border border-outline-variant rounded-2xl p-3.5 sm:p-4 flex flex-col items-center justify-center gap-2 text-center min-h-[92px] hover:bg-primary-container transition-colors cursor-pointer"
            >
              <div className="w-10 h-10 rounded-full bg-primary-container text-primary flex items-center justify-center">
                <Plus className="w-5 h-5" strokeWidth={1.75} />
              </div>
              <span className="text-xs sm:text-sm font-medium text-on-surface whitespace-nowrap">Daraxt qo‘shish</span>
            </button>
          </section>

          {/* My Trees Preview */}
          <section className="flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-headline text-lg sm:text-xl font-semibold text-on-surface">Daraxtlarim</h2>
              <button
                type="button"
                onClick={() => onNavigate('trees')}
                className="text-xs font-semibold text-primary hover:underline cursor-pointer whitespace-nowrap"
              >
                Barchasi ({trees.length})
              </button>
            </div>

            <div className="flex flex-col gap-3">
              {trees.slice(0, 2).map((tree) => {
                const priorityCount = tree.branches.filter((b) => b.status === 'priority').length;
                return (
                  <button
                    key={tree.id}
                    type="button"
                    onClick={() => onSelectTree(tree.id, 'analysis')}
                    className="w-full text-left bg-surface-lowest border border-outline-variant rounded-2xl p-3.5 flex items-center gap-3.5 shadow-xs hover:bg-primary-container/50 transition-colors cursor-pointer"
                  >
                    <OrchardImage
                      src={tree.imageUrl}
                      alt={tree.name}
                      className="w-16 h-16 rounded-xl object-cover shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-headline text-base font-semibold text-on-surface truncate">
                          {tree.name}
                        </h3>
                        <span
                          className={`text-xs font-medium shrink-0 ${
                            tree.statusTone === 'warning'
                              ? 'text-on-warning-container'
                              : 'text-primary'
                          }`}
                        >
                          {tree.statusLabel}
                        </span>
                      </div>
                      <p className="text-sm text-on-surface-variant truncate">
                        {tree.speciesEstimate} · {tree.ageEstimate}
                      </p>
                      <p className="text-xs text-on-surface-variant mt-0.5 truncate">
                        {priorityCount} ta shox ko‘rib chiqishga tavsiya etilgan
                      </p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-on-surface-variant shrink-0" strokeWidth={1.75} />
                  </button>
                );
              })}
            </div>
          </section>
        </div>

        <div className="lg:col-span-5 flex flex-col gap-5">
          {/* Weather & Sunlight Context */}
          <button
            type="button"
            onClick={onOpenWeather}
            className="w-full text-left bg-surface-lowest border border-outline-variant rounded-2xl p-4 flex items-center justify-between gap-3 hover:bg-surface-low/60 transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-11 h-11 rounded-full bg-warning-container text-on-warning-container flex items-center justify-center shrink-0">
                <SunMedium className="w-5 h-5" strokeWidth={1.75} />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium text-on-surface truncate">
                  {weather.city} · Taxminiy ob-havo
                </p>
                <p className="text-sm text-on-surface-variant tabular-nums truncate mt-0.5">
                  {weather.temperature} · {weather.sunDirection}
                </p>
              </div>
            </div>
            <span className="font-mono text-xs text-on-surface-variant shrink-0 tabular-nums">
              {weather.dateLabel}
            </span>
          </button>

          {/* Next Care Reminder */}
          <section className="flex flex-col gap-3">
            <h2 className="font-headline text-lg sm:text-xl font-semibold text-on-surface">
              Keyingi parvarish
            </h2>
            <article className="bg-surface-lowest border border-outline-variant rounded-2xl p-5 flex flex-col gap-4 shadow-xs">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-headline text-base font-semibold text-on-surface">
                    Butashdan keyingi suratni yuklash
                  </h3>
                  <p className="text-sm text-on-surface-variant mt-1">
                    {primaryTree ? primaryTree.name : 'Oq shaftoli'} · Belgilangan shoxni ko‘rib chiqqandan so‘ng
                  </p>
                </div>
                <span className="font-mono text-xs text-primary bg-primary-container px-2.5 py-1 rounded-lg shrink-0">
                  Bugun
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => primaryTree && onSelectTree(primaryTree.id, 'branch-map')}
                  className="min-h-[44px] px-4 py-2 rounded-xl bg-primary-container text-on-primary-container text-sm font-semibold hover:bg-secondary-container transition-colors cursor-pointer whitespace-nowrap"
                >
                  Xaritani ochish
                </button>
              </div>
            </article>
          </section>

          {/* Concise Safety Note */}
          <aside className="bg-surface-low border border-outline-variant rounded-2xl p-4 flex items-start gap-3">
            <Info className="w-5 h-5 text-primary shrink-0 mt-0.5" strokeWidth={1.75} />
            <p className="text-xs text-on-surface leading-relaxed">
              Eslatma: AI tavsiyalari taxminiy yordamchi ko‘rsatma hisoblanadi. Har bir shoxni daraxt holatini shaxsan tekshirib tasdiqlang.
            </p>
          </aside>
        </div>
      </div>
    </div>
  );
}
