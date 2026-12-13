import { useState } from 'react';

interface ClinicImageProps {
  src: string;
  alt: string;
  aspectClass?: string;
  fallbackLabel: string;
  fallbackClinicLabel: string;
  fallbackIcon?: string;
}

export function ClinicImage({
  src,
  alt,
  aspectClass = 'aspect-[4/3]',
  fallbackLabel,
  fallbackClinicLabel,
  fallbackIcon = 'local_hospital',
}: ClinicImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`w-full ${aspectClass} bg-gradient-to-br from-primary-container via-surface-container-low to-surface flex flex-col items-center justify-center gap-gutter-sm p-gutter-lg text-center`}
        role="img"
        aria-label={alt}
      >
        <div className="w-12 h-12 rounded bg-surface border border-outline-variant text-primary flex items-center justify-center">
          <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
            {fallbackIcon}
          </span>
        </div>
        <span className="font-label text-label-md text-primary">{fallbackLabel}</span>
        <span className="font-body text-body-sm text-outline">{fallbackClinicLabel}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`w-full ${aspectClass} object-cover`}
    />
  );
}
