import { useState } from 'react';
import { Stethoscope } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackLabel,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#ECF3FC] via-[#DCEAFE] to-[#65D0F4]/25 text-[#2373F4] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Stethoscope className="w-8 h-8 mb-2 opacity-75" aria-hidden="true" />
        <span className="text-sm font-medium text-[#0F1D36]/80">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
