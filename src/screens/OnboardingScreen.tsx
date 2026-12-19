import { ArrowRight, CalendarCheck, GitBranch, Scissors } from 'lucide-react';
import { BrandMark } from '../components/BrandMark';
import { OrchardImage } from '../components/OrchardImage';
import { ORCHARD_IMAGES } from '../data/orchardData';

interface OnboardingScreenProps {
  onStart: () => void;
  onSkip: () => void;
}

const BENEFITS = [
  {
    icon: Scissors,
    title: 'Butashni rejalashtiring',
    description: 'Bir vaqtda faqat bitta asosiy shoxni ko‘rib chiqing',
  },
  {
    icon: GitBranch,
    title: 'Payvand uchun mos shoxni toping',
    description: 'Nav mosligi va yorug‘lik sharoitini baholang',
  },
  {
    icon: CalendarCheck,
    title: 'Keyingi parvarishni kuzating',
    description: 'Oldin va keyin suratlarini solishtirib boring',
  },
];

export function OnboardingScreen({ onStart, onSkip }: OnboardingScreenProps) {
  return (
    <div className="min-h-[calc(100vh-2rem)] flex flex-col justify-between gap-8 max-w-5xl mx-auto px-4 sm:px-6 py-6 lg:py-10">
      <header className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <BrandMark />
          <div className="min-w-0">
            <span className="font-headline text-base font-semibold text-on-surface block truncate">
              Bog‘ Ustasi AI
            </span>
            <span className="text-xs text-on-surface-variant block truncate">
              Daraxt parvarishida aqlli yordamchi
            </span>
          </div>
        </div>
        <span className="text-xs font-medium text-on-primary-container bg-primary-container px-3 py-1.5 rounded-lg whitespace-nowrap shrink-0">
          O‘zbekcha
        </span>
      </header>

      <main className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch my-auto">
        <div className="lg:col-span-7 rounded-2xl overflow-hidden border border-outline-variant bg-surface-lowest shadow-xs flex flex-col">
          <div className="relative flex-1 min-h-[220px] lg:min-h-[340px]">
            <OrchardImage
              src={ORCHARD_IMAGES.peachHero}
              alt="Quyoshli bog‘dagi sog‘lom shaftoli daraxti"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="p-5 sm:p-6 bg-surface-lowest">
            <h1
              className="font-headline text-2xl sm:text-3xl font-bold tracking-tight text-on-surface mb-2.5"
              style={{ textWrap: 'balance' }}
            >
              Daraxtingizga to‘g‘ri parvarish qiling
            </h1>
            <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed max-w-prose">
              Ortiqcha kesishning oldini oling. Surat orqali avval qaysi bitta shoxni ko‘rib chiqish kerakligini bosqichma-bosqich aniqlang.
            </p>
          </div>
        </div>

        <section
          aria-label="Asosiy imkoniyatlar"
          className="lg:col-span-5 flex flex-col justify-between gap-4"
        >
          <div className="flex flex-col gap-3">
            {BENEFITS.map(({ icon: Icon, title, description }) => (
              <article
                key={title}
                className="bg-surface-lowest border border-outline-variant rounded-2xl p-4 sm:p-5 flex items-center gap-4 shadow-xs"
              >
                <div className="w-11 h-11 rounded-xl bg-primary-container text-primary flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" strokeWidth={1.75} />
                </div>
                <div className="min-w-0">
                  <h2 className="font-headline text-base font-semibold text-on-surface">{title}</h2>
                  <p className="text-sm text-on-surface-variant mt-0.5">{description}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="flex flex-col gap-2.5 pt-2">
            <button
              type="button"
              onClick={onStart}
              className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-primary text-on-primary text-sm font-semibold inline-flex items-center justify-center gap-2 transition-transform active:scale-[0.98] hover:opacity-95 cursor-pointer whitespace-nowrap"
            >
              <span>Boshlash</span>
              <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={2} />
            </button>
            <button
              type="button"
              onClick={onSkip}
              className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-transparent text-primary text-sm font-semibold hover:bg-primary-container transition-colors cursor-pointer whitespace-nowrap"
            >
              Keyinroq
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}
