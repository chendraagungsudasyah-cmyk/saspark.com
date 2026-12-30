import { useState } from 'react';
import { Building2 } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  priority?: boolean;
  draggable?: boolean;
  width?: number;
  height?: number;
  fetchPriority?: 'high' | 'low' | 'auto';
}

export function ResilientImage({
  src,
  alt,
  className = 'h-full w-full object-cover',
  fallbackLabel = 'PT Sejahtera Aman Sejati',
  priority = false,
  draggable,
  width,
  height,
  fetchPriority,
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#001C3E] via-[#003166] to-[#00529C] p-6 text-center text-white ${className}`}
      >
        <Building2 className="h-10 w-10 text-white/85" aria-hidden="true" />
        <span className="font-display text-sm font-semibold tracking-tight text-white">
          {fallbackLabel}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={fetchPriority}
      decoding="async"
      draggable={draggable}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
