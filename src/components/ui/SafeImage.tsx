import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackSubtitle?: string;
}

export default function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  fallbackSubtitle,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-primary-soft via-slate-100 to-blue-100 text-primary p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/80 shadow-sm">
          <ImageOff className="h-6 w-6 text-primary/70" />
        </div>
        <p className="text-sm font-semibold text-primary line-clamp-2">
          {fallbackTitle || alt}
        </p>
        {fallbackSubtitle && (
          <p className="mt-1 text-xs text-slate-600">{fallbackSubtitle}</p>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}
