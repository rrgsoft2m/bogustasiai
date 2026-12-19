export function BrandMark({ size = 'md' }: { size?: 'sm' | 'md' }) {
  const boxClass = size === 'sm' ? 'w-9 h-9 rounded-lg' : 'w-10 h-10 rounded-xl';
  return (
    <div className={`${boxClass} bg-primary flex items-center justify-center text-on-primary shrink-0 shadow-xs`}>
      <svg
        className="w-5 h-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 22v-7" />
        <path d="M17 14c2.5 0 4-1.8 4-4 0-1.9-1.3-3.5-3-3.9-.4-2.3-2.4-4.1-4.9-4.1-2 0-3.8 1.2-4.5 3C6.1 5.2 4 7.3 4 10c0 2.2 1.8 4 4 4h9Z" />
        <circle cx="12" cy="8.5" r="1.2" fill="currentColor" />
      </svg>
    </div>
  );
}
