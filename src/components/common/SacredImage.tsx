import { useState } from 'react';
import { Flame } from 'lucide-react';

interface SacredImageProps {
  src?: string;
  fallbackSrc?: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
}

/**
 * Resilient media container that satisfies Zero-Broken-Image policy.
 * Falls back gracefully from remote AstroVed URL -> local generated artwork -> styled temple emblem frame.
 */
export function SacredImage({
  src,
  fallbackSrc,
  alt,
  className = '',
  loading = 'lazy',
}: SacredImageProps) {
  const [stage, setStage] = useState<'primary' | 'fallback' | 'emblem'>(
    src ? 'primary' : fallbackSrc ? 'fallback' : 'emblem'
  );

  const activeSrc = stage === 'primary' ? src : stage === 'fallback' ? fallbackSrc : undefined;

  if (!activeSrc || stage === 'emblem') {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#4E2659] via-[#5E1119] to-[#36285C] text-[#F5D88A] p-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Flame className="h-7 w-7 opacity-80 mb-2" strokeWidth={1.5} />
        <span className="font-display text-sm tracking-wide text-[#FAF8F4]/90 line-clamp-2">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={activeSrc}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => {
        if (stage === 'primary' && fallbackSrc && fallbackSrc !== src) {
          setStage('fallback');
        } else {
          setStage('emblem');
        }
      }}
      className={className}
    />
  );
}
