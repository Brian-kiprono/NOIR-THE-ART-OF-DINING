import { useState } from 'react';
import { Utensils } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  priority = true,
  fallbackTitle,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#1C1B19] text-[#B8B2A6] p-6 text-center ${className}`}
      >
        <Utensils className="w-6 h-6 text-[#C9AE7E] mb-3 opacity-70" aria-hidden="true" />
        <span className="font-editorial text-lg tracking-wide text-[#F6F3EC]">
          {fallbackTitle || 'NOIRÉ Culinary Archive'}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#1A1917] ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="sync"
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className="w-full h-full object-cover opacity-100"
      />
    </div>
  );
}
