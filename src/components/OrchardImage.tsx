import { useState } from 'react';
import { TreeDeciduous } from 'lucide-react';

interface OrchardImageProps {
  src: string;
  alt: string;
  className?: string;
}

export function OrchardImage({ src, alt, className = '' }: OrchardImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-primary-container text-primary p-4 text-center ${className}`}
      >
        <TreeDeciduous className="w-8 h-8 mb-1.5 opacity-80" strokeWidth={1.75} />
        <span className="text-xs font-medium text-on-primary-container opacity-80 line-clamp-2">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
