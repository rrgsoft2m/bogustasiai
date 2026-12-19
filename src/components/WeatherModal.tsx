import { useState } from 'react';
import { X } from 'lucide-react';
import type { WeatherContext } from '../types';

interface WeatherModalProps {
  open: boolean;
  weather: WeatherContext;
  onClose: () => void;
  onSave: (next: WeatherContext) => void;
}

const CITY_OPTIONS = ['Toshkent', 'Samarqand', 'Farg‘ona', 'Andijon', 'Buxoro', 'Namangan', 'Qarshi'];
const SUN_OPTIONS = [
  'Quyosh janubdan tushmoqda',
  'Quyosh janub-sharqdan tushmoqda',
  'Quyosh g‘arbdan tushmoqda',
  'Bulutli, yorug‘lik tarqoq',
];

export function WeatherModal({ open, weather, onClose, onSave }: WeatherModalProps) {
  const [city, setCity] = useState(weather.city);
  const [sunDirection, setSunDirection] = useState(weather.sunDirection);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-on-surface/45 p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="weather-modal-title"
    >
      <div className="w-full max-w-md bg-surface-lowest rounded-t-3xl sm:rounded-2xl border border-outline-variant p-5 flex flex-col gap-4 animate-sheet-enter">
        <div className="flex items-center justify-between">
          <div>
            <h2 id="weather-modal-title" className="text-lg font-bold text-on-surface">
              Joylashuv va quyosh yo‘nalishi
            </h2>
            <p className="text-xs text-on-surface-variant">
              Toj yorug‘ligini to‘g‘ri baholash uchun hududni kiriting
            </p>
          </div>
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
            <label htmlFor="city-select" className="block text-xs font-medium text-on-surface-variant mb-1">
              Hudud
            </label>
            <select
              id="city-select"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full min-h-[44px] rounded-xl border border-outline-variant bg-surface-lowest px-3 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
            >
              {CITY_OPTIONS.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="sun-select" className="block text-xs font-medium text-on-surface-variant mb-1">
              Quyosh yo‘nalishi
            </label>
            <select
              id="sun-select"
              value={sunDirection}
              onChange={(e) => setSunDirection(e.target.value)}
              className="w-full min-h-[44px] rounded-xl border border-outline-variant bg-surface-lowest px-3 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
            >
              {SUN_OPTIONS.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-col gap-2 pt-1">
          <button
            type="button"
            onClick={() => {
              onSave({ ...weather, city, sunDirection });
              onClose();
            }}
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
      </div>
    </div>
  );
}
