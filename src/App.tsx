import { useEffect, useMemo, useState } from 'react';
import {
  Camera,
  History,
  Home,
  Map as MapIcon,
  ScanLine,
  Send,
  Smartphone,
  Sparkles,
  TreeDeciduous,
  User,
} from 'lucide-react';
import { AddTreeModal } from './components/AddTreeModal';
import { AnalyzeModal } from './components/AnalyzeModal';
import { BrandMark } from './components/BrandMark';
import { WeatherModal } from './components/WeatherModal';
import {
  INITIAL_HISTORY,
  INITIAL_NOTIFICATIONS,
  INITIAL_TREES,
  INITIAL_WEATHER,
} from './data/orchardData';
import { AnalysisOverviewScreen } from './screens/AnalysisOverviewScreen';
import { BranchMapScreen } from './screens/BranchMapScreen';
import { HistoryScreen } from './screens/HistoryScreen';
import { HomeDashboardScreen } from './screens/HomeDashboardScreen';
import { OnboardingScreen } from './screens/OnboardingScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { TelegramMiniAppScreen } from './screens/TelegramMiniAppScreen';
import { TreesListScreen } from './screens/TreesListScreen';
import type {
  AnalysisPurpose,
  AppMode,
  CareNotification,
  HistoryEntry,
  MobileRoute,
  TelegramRoute,
  TreeRecord,
  WeatherContext,
} from './types';

const STORAGE_KEY = 'bog-ustasi-ai-state-v1';

interface PersistedState {
  trees: TreeRecord[];
  history: HistoryEntry[];
  weather: WeatherContext;
  notifications: CareNotification[];
  activeTreeId: string;
}

function loadState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        trees: INITIAL_TREES,
        history: INITIAL_HISTORY,
        weather: INITIAL_WEATHER,
        notifications: INITIAL_NOTIFICATIONS,
        activeTreeId: INITIAL_TREES[0].id,
      };
    }
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    const trees = Array.isArray(parsed.trees) && parsed.trees.length > 0 ? parsed.trees : INITIAL_TREES;
    return {
      trees,
      history: Array.isArray(parsed.history) ? parsed.history : INITIAL_HISTORY,
      weather: parsed.weather?.city ? parsed.weather : INITIAL_WEATHER,
      notifications: Array.isArray(parsed.notifications) ? parsed.notifications : INITIAL_NOTIFICATIONS,
      activeTreeId:
        parsed.activeTreeId && trees.some((t) => t.id === parsed.activeTreeId)
          ? parsed.activeTreeId
          : trees[0].id,
    };
  } catch {
    return {
      trees: INITIAL_TREES,
      history: INITIAL_HISTORY,
      weather: INITIAL_WEATHER,
      notifications: INITIAL_NOTIFICATIONS,
      activeTreeId: INITIAL_TREES[0].id,
    };
  }
}

export default function App() {
  const initial = useMemo(() => loadState(), []);

  const [trees, setTrees] = useState<TreeRecord[]>(initial.trees);
  const [history, setHistory] = useState<HistoryEntry[]>(initial.history);
  const [weather, setWeather] = useState<WeatherContext>(initial.weather);
  const [notifications, setNotifications] = useState<CareNotification[]>(initial.notifications);
  const [activeTreeId, setActiveTreeId] = useState<string>(initial.activeTreeId);

  const [appMode, setAppMode] = useState<AppMode>('mobile');
  const [mobileRoute, setMobileRoute] = useState<MobileRoute>('home');
  const [telegramRoute, setTelegramRoute] = useState<TelegramRoute>('tg-home');

  const [showNotifications, setShowNotifications] = useState(false);
  const [analyzeOpen, setAnalyzeOpen] = useState(false);
  const [analyzePurpose, setAnalyzePurpose] = useState<AnalysisPurpose>('pruning');
  const [addTreeOpen, setAddTreeOpen] = useState(false);
  const [weatherOpen, setWeatherOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      const payload: PersistedState = {
        trees,
        history,
        weather,
        notifications,
        activeTreeId,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors (e.g., very large uploaded base64 image)
    }
  }, [trees, history, weather, notifications, activeTreeId]);

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((current) => (current === message ? null : current));
    }, 2600);
  };

  const activeTree = trees.find((t) => t.id === activeTreeId) ?? trees[0];

  const handleOpenAnalyze = (purpose: AnalysisPurpose) => {
    setAnalyzePurpose(purpose);
    setAnalyzeOpen(true);
  };

  const handleAnalysisComplete = (newTree: TreeRecord) => {
    setTrees((prev) => [newTree, ...prev]);
    setActiveTreeId(newTree.id);
    const priorityBranch = newTree.branches.find((b) => b.status === 'priority') ?? newTree.branches[0];
    setHistory((prev) => [
      {
        id: `hist-${Date.now()}`,
        treeId: newTree.id,
        treeName: newTree.name,
        branchId: priorityBranch?.id ?? '#B-01',
        purpose: newTree.purpose,
        actionTitle: 'Yangi AI tahlili yakunlandi',
        note: priorityBranch?.title ?? 'Birinchi shox belgilandi.',
        dateLabel: 'Hozirgina',
        imageUrl: newTree.imageUrl,
      },
      ...prev,
    ]);
    if (appMode === 'telegram') {
      setTelegramRoute('tg-branch-map');
    } else {
      setMobileRoute('analysis');
    }
    showToast(`${newTree.name} tahlili tayyor`);
  };

  const handleAddTree = (newTree: TreeRecord) => {
    setTrees((prev) => [newTree, ...prev]);
    setActiveTreeId(newTree.id);
    showToast(`${newTree.name} bog‘ga qo‘shildi`);
  };

  const handleDeleteTree = (treeId: string) => {
    setTrees((prev) => {
      const next = prev.filter((t) => t.id !== treeId);
      if (next.length > 0 && activeTreeId === treeId) {
        setActiveTreeId(next[0].id);
      }
      return next.length > 0 ? next : prev;
    });
    showToast('Daraxt ro‘yxatdan o‘chirildi');
  };

  const handleConfirmBranchReview = (treeId: string, branchId: string) => {
    const targetTree = trees.find((t) => t.id === treeId);
    if (!targetTree) return;

    setTrees((prev) =>
      prev.map((tree) =>
        tree.id === treeId
          ? {
              ...tree,
              statusLabel: 'Ko‘rib chiqilgan',
              statusTone: 'success',
              lastReviewedAt: 'Bugun',
              branches: tree.branches.map((b) =>
                b.id === branchId ? { ...b, reviewed: true } : b
              ),
            }
          : tree
      )
    );

    const nowTime = new Intl.DateTimeFormat('uz-UZ', {
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date());

    setHistory((prev) => [
      {
        id: `hist-${Date.now()}`,
        treeId: targetTree.id,
        treeName: targetTree.name,
        branchId,
        purpose: targetTree.purpose,
        actionTitle: `Shox ${branchId} ko‘rib chiqildi deb tasdiqlandi`,
        note: 'Bir xil burchakdan keyingi surat yuklash tavsiya etiladi.',
        dateLabel: `Bugun · ${nowTime}`,
        imageUrl: targetTree.imageUrl,
      },
      ...prev,
    ]);

    setNotifications((prev) =>
      prev.map((n) => (n.id === 'notif-1' ? { ...n, read: true } : n))
    );

    if (appMode === 'mobile') {
      setMobileRoute('home');
    }
    showToast(`Shox ${branchId} tasdiqlandi`);
  };

  const handleSaveSnapshot = () => {
    const priorityBranch = activeTree.branches.find((b) => b.status === 'priority') ?? activeTree.branches[0];
    setHistory((prev) => [
      {
        id: `hist-${Date.now()}`,
        treeId: activeTree.id,
        treeName: activeTree.name,
        branchId: priorityBranch?.id ?? '#B-01',
        purpose: activeTree.purpose,
        actionTitle: 'Tahlil natijasi saqlandi',
        note: `${activeTree.speciesEstimate} · ${activeTree.ageEstimate}`,
        dateLabel: 'Hozirgina',
        imageUrl: activeTree.imageUrl,
      },
      ...prev,
    ]);
    showToast('Natija tarixga saqlandi');
  };

  const handleResetDemo = () => {
    setTrees(INITIAL_TREES);
    setHistory(INITIAL_HISTORY);
    setWeather(INITIAL_WEATHER);
    setNotifications(INITIAL_NOTIFICATIONS);
    setActiveTreeId(INITIAL_TREES[0].id);
    setMobileRoute('home');
    setAppMode('mobile');
    showToast('Boshlang‘ich ma’lumotlar tiklandi');
  };

  const showMobileBottomBar =
    appMode === 'mobile' &&
    ['home', 'trees', 'history', 'profile'].includes(mobileRoute);

  const sidebarItems: { id: MobileRoute; label: string; icon: typeof Home }[] = [
    { id: 'home', label: 'Bosh sahifa', icon: Home },
    { id: 'trees', label: 'Daraxtlarim', icon: TreeDeciduous },
    { id: 'analysis', label: 'Tahlil natijasi', icon: ScanLine },
    { id: 'branch-map', label: 'Shoxlar xaritasi', icon: MapIcon },
    { id: 'history', label: 'Tarix', icon: History },
    { id: 'profile', label: 'Profil', icon: User },
  ];

  const handleSelectTree = (treeId: string, route: MobileRoute) => {
    setActiveTreeId(treeId);
    setMobileRoute(route);
  };

  if (appMode === 'mobile' && mobileRoute === 'onboarding') {
    return (
      <div className="min-h-screen bg-background">
        <OnboardingScreen
          onStart={() => setMobileRoute('home')}
          onSkip={() => setMobileRoute('home')}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-on-surface flex">
      {/* Desktop Left Navigation Rail */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:shrink-0 lg:sticky lg:top-0 lg:h-screen bg-surface-lowest border-r border-outline-variant p-5 justify-between gap-6">
        <div className="flex flex-col gap-6">
          <button
            type="button"
            onClick={() => {
              setAppMode('mobile');
              setMobileRoute('home');
            }}
            className="flex items-center gap-3 text-left cursor-pointer"
          >
            <BrandMark />
            <div className="min-w-0">
              <span className="font-headline text-base font-bold text-on-surface block truncate">
                Bog‘ Ustasi AI
              </span>
              <span className="text-xs text-on-surface-variant block truncate">
                Daraxt parvarishi
              </span>
            </div>
          </button>

          {/* Mode Switcher: Mobile App vs Telegram Mini App */}
          <div className="p-1 bg-surface-low rounded-xl border border-outline-variant grid grid-cols-2 gap-1">
            <button
              type="button"
              onClick={() => setAppMode('mobile')}
              className={`min-h-[38px] rounded-lg px-2 py-1.5 text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                appMode === 'mobile'
                  ? 'bg-surface-lowest text-primary shadow-xs'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5 shrink-0" />
              <span>Ilova</span>
            </button>
            <button
              type="button"
              onClick={() => setAppMode('telegram')}
              className={`min-h-[38px] rounded-lg px-2 py-1.5 text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                appMode === 'telegram'
                  ? 'bg-surface-lowest text-primary shadow-xs'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <Send className="w-3.5 h-3.5 shrink-0" />
              <span>Telegram</span>
            </button>
          </div>

          {/* Nav Links */}
          {appMode === 'mobile' ? (
            <nav aria-label="Asosiy navigatsiya" className="flex flex-col gap-1">
              {sidebarItems.map(({ id, label, icon: Icon }) => {
                const active = mobileRoute === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setMobileRoute(id)}
                    className={`min-h-[44px] px-3.5 py-2.5 rounded-xl text-sm font-medium flex items-center gap-3 transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-primary-container text-primary font-semibold'
                        : 'text-on-surface-variant hover:bg-surface-low hover:text-on-surface'
                    }`}
                  >
                    <Icon className="w-5 h-5 shrink-0" strokeWidth={active ? 2 : 1.75} />
                    <span className="truncate">{label}</span>
                  </button>
                );
              })}
            </nav>
          ) : (
            <nav aria-label="Telegram mini-ilova ekranlari" className="flex flex-col gap-1">
              <button
                type="button"
                onClick={() => setTelegramRoute('tg-home')}
                className={`min-h-[44px] px-3.5 py-2.5 rounded-xl text-sm font-medium flex items-center gap-3 transition-colors cursor-pointer whitespace-nowrap ${
                  telegramRoute === 'tg-home'
                    ? 'bg-primary-container text-primary font-semibold'
                    : 'text-on-surface-variant hover:bg-surface-low hover:text-on-surface'
                }`}
              >
                <Home className="w-5 h-5 shrink-0" strokeWidth={1.75} />
                <span>TG Bosh sahifa</span>
              </button>
              <button
                type="button"
                onClick={() => setTelegramRoute('tg-branch-map')}
                className={`min-h-[44px] px-3.5 py-2.5 rounded-xl text-sm font-medium flex items-center gap-3 transition-colors cursor-pointer whitespace-nowrap ${
                  telegramRoute === 'tg-branch-map'
                    ? 'bg-primary-container text-primary font-semibold'
                    : 'text-on-surface-variant hover:bg-surface-low hover:text-on-surface'
                }`}
              >
                <MapIcon className="w-5 h-5 shrink-0" strokeWidth={1.75} />
                <span>TG Shoxlar xaritasi</span>
              </button>
            </nav>
          )}
        </div>

        <div className="flex flex-col gap-2 pt-4 border-t border-outline-variant">
          <button
            type="button"
            onClick={() => handleOpenAnalyze('pruning')}
            className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-primary text-on-primary text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer active:scale-[0.98] transition-transform whitespace-nowrap"
          >
            <Camera className="w-4 h-4 shrink-0" strokeWidth={1.75} />
            <span>Yangi tahlil</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setAppMode('mobile');
              setMobileRoute('onboarding');
            }}
            className="w-full min-h-[40px] px-3 py-2 rounded-xl text-xs font-medium text-on-surface-variant hover:text-on-surface hover:bg-surface-low inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Sparkles className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} />
            <span>Tanishuv ekrani</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {appMode === 'telegram' ? (
          <div className="flex-1 flex flex-col items-center justify-start lg:justify-center lg:p-8">
            <TelegramMiniAppScreen
              route={telegramRoute}
              trees={trees}
              activeTree={activeTree}
              weather={weather}
              onRouteChange={setTelegramRoute}
              onCloseMiniApp={() => setAppMode('mobile')}
              onOpenAnalyze={handleOpenAnalyze}
              onOpenWeather={() => setWeatherOpen(true)}
              onConfirmBranchReview={handleConfirmBranchReview}
            />
          </div>
        ) : (
          <main
            className={`flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 pt-5 lg:pt-8 ${
              showMobileBottomBar ? 'pb-24 lg:pb-10' : 'pb-6 lg:pb-10'
            }`}
          >
            {mobileRoute === 'home' && (
              <HomeDashboardScreen
                trees={trees}
                weather={weather}
                notifications={notifications}
                showNotifications={showNotifications}
                onToggleNotifications={() => setShowNotifications((prev) => !prev)}
                onMarkNotificationsRead={() =>
                  setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
                }
                onOpenAnalyze={handleOpenAnalyze}
                onOpenAddTree={() => setAddTreeOpen(true)}
                onOpenWeather={() => setWeatherOpen(true)}
                onSelectTree={handleSelectTree}
                onNavigate={setMobileRoute}
              />
            )}

            {mobileRoute === 'trees' && (
              <TreesListScreen
                trees={trees}
                onAddTree={() => setAddTreeOpen(true)}
                onSelectTree={handleSelectTree}
                onDeleteTree={handleDeleteTree}
              />
            )}

            {mobileRoute === 'analysis' && (
              <AnalysisOverviewScreen
                tree={activeTree}
                onBack={() => setMobileRoute('home')}
                onOpenBranchMap={() => setMobileRoute('branch-map')}
                onRequestNewAngle={() => handleOpenAnalyze(activeTree.purpose)}
                onSaveSnapshot={handleSaveSnapshot}
              />
            )}

            {mobileRoute === 'branch-map' && (
              <BranchMapScreen
                tree={activeTree}
                onBack={() => setMobileRoute('analysis')}
                onConfirmBranchReview={handleConfirmBranchReview}
                onRequestNewAngle={() => handleOpenAnalyze(activeTree.purpose)}
              />
            )}

            {mobileRoute === 'history' && (
              <HistoryScreen
                history={history}
                onOpenTree={(treeId) => handleSelectTree(treeId, 'analysis')}
              />
            )}

            {mobileRoute === 'profile' && (
              <ProfileScreen
                weather={weather}
                appMode={appMode}
                onSwitchMode={setAppMode}
                onOpenWeather={() => setWeatherOpen(true)}
                onOpenOnboarding={() => setMobileRoute('onboarding')}
                onResetDemo={handleResetDemo}
              />
            )}
          </main>
        )}
      </div>

      {/* Native Mobile Bottom Navigation (5 destinations) */}
      {showMobileBottomBar && (
        <nav
          aria-label="Asosiy navigatsiya"
          className="lg:hidden fixed bottom-0 left-0 right-0 bg-surface-lowest border-t border-outline-variant px-2 py-1.5 grid grid-cols-5 items-center z-30"
        >
          <button
            type="button"
            onClick={() => setMobileRoute('home')}
            className={`flex flex-col items-center justify-center gap-0.5 py-1 min-h-[44px] cursor-pointer ${
              mobileRoute === 'home' ? 'text-primary' : 'text-on-surface-variant'
            }`}
          >
            <Home className="w-5 h-5" strokeWidth={mobileRoute === 'home' ? 2.1 : 1.75} />
            <span className="text-[11px] font-medium whitespace-nowrap">Bosh sahifa</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileRoute('trees')}
            className={`flex flex-col items-center justify-center gap-0.5 py-1 min-h-[44px] cursor-pointer ${
              mobileRoute === 'trees' ? 'text-primary' : 'text-on-surface-variant'
            }`}
          >
            <TreeDeciduous className="w-5 h-5" strokeWidth={mobileRoute === 'trees' ? 2.1 : 1.75} />
            <span className="text-[11px] font-medium whitespace-nowrap">Daraxtlarim</span>
          </button>

          <button
            type="button"
            onClick={() => handleOpenAnalyze('pruning')}
            className="flex flex-col items-center justify-center gap-0.5 py-1 min-h-[44px] text-on-surface-variant cursor-pointer"
          >
            <div className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center -mt-3.5 shadow-sm">
              <Camera className="w-5 h-5" strokeWidth={1.75} />
            </div>
            <span className="text-[11px] font-medium text-primary whitespace-nowrap">Tahlil</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileRoute('history')}
            className={`flex flex-col items-center justify-center gap-0.5 py-1 min-h-[44px] cursor-pointer ${
              mobileRoute === 'history' ? 'text-primary' : 'text-on-surface-variant'
            }`}
          >
            <History className="w-5 h-5" strokeWidth={mobileRoute === 'history' ? 2.1 : 1.75} />
            <span className="text-[11px] font-medium whitespace-nowrap">Tarix</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileRoute('profile')}
            className={`flex flex-col items-center justify-center gap-0.5 py-1 min-h-[44px] cursor-pointer ${
              mobileRoute === 'profile' ? 'text-primary' : 'text-on-surface-variant'
            }`}
          >
            <User className="w-5 h-5" strokeWidth={mobileRoute === 'profile' ? 2.1 : 1.75} />
            <span className="text-[11px] font-medium whitespace-nowrap">Profil</span>
          </button>
        </nav>
      )}

      {/* Modals */}
      <AnalyzeModal
        open={analyzeOpen}
        defaultPurpose={analyzePurpose}
        onClose={() => setAnalyzeOpen(false)}
        onAnalysisComplete={handleAnalysisComplete}
      />

      <AddTreeModal
        open={addTreeOpen}
        onClose={() => setAddTreeOpen(false)}
        onAddTree={handleAddTree}
      />

      <WeatherModal
        open={weatherOpen}
        weather={weather}
        onClose={() => setWeatherOpen(false)}
        onSave={(next) => {
          setWeather(next);
          showToast(`${next.city} ob-havo konteksti yangilandi`);
        }}
      />

      {/* Non-blocking Toast Feedback */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-on-surface text-surface-lowest px-4 py-2.5 rounded-xl text-xs font-medium shadow-md animate-fade-in whitespace-nowrap"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
