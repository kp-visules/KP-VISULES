import { useState } from 'react';
import { Film } from 'lucide-react';

interface MediaImageProps {
  src: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
  loading?: 'lazy' | 'eager';
  fallbackLabel?: string;
}

export function MediaImage({
  src,
  alt,
  className = '',
  style,
  loading = 'lazy',
  fallbackLabel,
}: MediaImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#0A0A0D] text-white/55 ${className}`}
        style={style}
        role="img"
        aria-label={alt}
      >
        <Film className="w-7 h-7 mb-2 text-white/60" strokeWidth={1.5} />
        {fallbackLabel && (
          <span className="text-xs tracking-wide text-white/55">{fallbackLabel}</span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
      style={style}
    />
  );
}
