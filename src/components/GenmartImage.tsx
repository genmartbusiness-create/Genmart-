import { useState } from 'react';
import { PackageCheck } from 'lucide-react';

interface GenmartImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  toneClass?: string;
}

export function GenmartImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackLabel,
  toneClass = 'from-[#EEECF8] to-[#F8F7FC]',
}: GenmartImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`w-full h-full bg-gradient-to-br ${toneClass} flex flex-col items-center justify-center p-4 text-center`}
        role="img"
        aria-label={alt}
      >
        <PackageCheck className="w-8 h-8 text-[#4B2E83]/50 mb-2" strokeWidth={1.6} />
        {fallbackLabel && (
          <span className="text-xs font-medium text-[#77748A] line-clamp-2">{fallbackLabel}</span>
        )}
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
      loading="lazy"
    />
  );
}
