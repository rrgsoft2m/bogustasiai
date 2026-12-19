import { ChevronRight, MapPin, RotateCcw, Send, Smartphone } from 'lucide-react';
import type { AppMode, WeatherContext } from '../types';

interface ProfileScreenProps {
  weather: WeatherContext;
  appMode: AppMode;
  onSwitchMode: (mode: AppMode) => void;
  onOpenWeather: () => void;
  onOpenOnboarding: () => void;
  onResetDemo: () => void;
}

export function ProfileScreen({
  weather,
  appMode,
  onSwitchMode,
  onOpenWeather,
  onOpenOnboarding,
  onResetDemo,
}: ProfileScreenProps) {
  return (
    <div className="flex flex-col gap-5">
      <header className="pb-3 border-b border-outline-variant">
        <h1 className="font-headline text-xl sm:text-2xl font-bold text-on-surface">Profil</h1>
        <p className="text-xs text-on-surface-variant mt-0.5">Ilova rejimi, joylashuv va bog‘ sozlamalari</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <section className="lg:col-span-6 bg-surface-lowest border border-outline-variant rounded-2xl p-5 flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-primary-container text-primary flex items-center justify-center font-headline text-xl font-bold shrink-0">
            A
          </div>
          <div className="min-w-0">
            <h2 className="font-headline text-lg font-bold text-on-surface truncate">Aziz Karimov</h2>
            <p className="text-sm text-on-surface-variant truncate">Shaxsiy bog‘ · O‘zbekcha</p>
          </div>
        </section>

        <section className="lg:col-span-6 bg-surface-lowest border border-outline-variant rounded-2xl overflow-hidden divide-y divide-outline-variant">
          <button
            type="button"
            onClick={() => onSwitchMode(appMode === 'mobile' ? 'telegram' : 'mobile')}
            className="w-full px-5 py-4 min-h-[56px] flex items-center justify-between gap-3 hover:bg-surface-low transition-colors cursor-pointer text-left"
          >
            <div className="flex items-center gap-3 min-w-0">
              {appMode === 'mobile' ? (
                <Send className="w-5 h-5 text-primary shrink-0" strokeWidth={1.75} />
              ) : (
                <Smartphone className="w-5 h-5 text-primary shrink-0" strokeWidth={1.75} />
              )}
              <div className="min-w-0">
                <p className="text-sm font-semibold text-on-surface">
                  {appMode === 'mobile' ? 'Telegram mini-ilova ko‘rinishi' : 'Mobil ilova ko‘rinishi'}
                </p>
                <p className="text-xs text-on-surface-variant">
                  Hozirgi rejim: {appMode === 'mobile' ? 'Mobil ilova' : 'Telegram mini-ilova'}
                </p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-on-surface-variant shrink-0" />
          </button>

          <button
            type="button"
            onClick={onOpenWeather}
            className="w-full px-5 py-4 min-h-[56px] flex items-center justify-between gap-3 hover:bg-surface-low transition-colors cursor-pointer text-left"
          >
            <div className="flex items-center gap-3 min-w-0">
              <MapPin className="w-5 h-5 text-primary shrink-0" strokeWidth={1.75} />
              <div className="min-w-0">
                <p className="text-sm font-semibold text-on-surface">Hudud va quyosh yo‘nalishi</p>
                <p className="text-xs text-on-surface-variant truncate">
                  {weather.city} · {weather.sunDirection}
                </p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-on-surface-variant shrink-0" />
          </button>

          <button
            type="button"
            onClick={onOpenOnboarding}
            className="w-full px-5 py-4 min-h-[56px] flex items-center justify-between gap-3 hover:bg-surface-low transition-colors cursor-pointer text-left"
          >
            <div className="min-w-0">
              <p className="text-sm font-semibold text-on-surface">Tanishuv ekranini ochish</p>
              <p className="text-xs text-on-surface-variant">Bog‘ Ustasi AI imkoniyatlari haqida</p>
            </div>
            <ChevronRight className="w-5 h-5 text-on-surface-variant shrink-0" />
          </button>

          <button
            type="button"
            onClick={onResetDemo}
            className="w-full px-5 py-4 min-h-[56px] flex items-center justify-between gap-3 hover:bg-surface-low transition-colors cursor-pointer text-left"
          >
            <div className="flex items-center gap-3 min-w-0">
              <RotateCcw className="w-5 h-5 text-on-surface-variant shrink-0" strokeWidth={1.75} />
              <div className="min-w-0">
                <p className="text-sm font-semibold text-on-surface">Boshlang‘ich holatga qaytarish</p>
                <p className="text-xs text-on-surface-variant">Namuna daraxtlar va tarixni tiklash</p>
              </div>
            </div>
          </button>
        </section>
      </div>
    </div>
  );
}
