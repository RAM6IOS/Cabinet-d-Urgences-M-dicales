import { TRANSLATIONS } from '../i18n/translations';
import type { Language } from '../types';

interface EmergencyBannerProps {
  language: Language;
  onCallTrigger: () => void;
}

export function EmergencyBanner({ language, onCallTrigger }: EmergencyBannerProps) {
  const t = TRANSLATIONS[language].emergency;

  return (
    <section
      aria-labelledby="emergency-title"
      className="bg-surface-container-low border-t border-outline-variant py-gutter-xl"
    >
      <div className="max-w-[1200px] mx-auto px-gutter-lg md:px-gutter-xl">
        <div className="bg-surface border border-outline-variant rounded-md p-gutter-lg flex flex-col md:flex-row md:items-center justify-between gap-gutter-lg">
          <div className="flex items-start gap-gutter-md">
            <div className="w-11 h-11 rounded bg-error-container text-error flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                emergency
              </span>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <h2 id="emergency-title" className="font-headline text-title-lg text-primary">
                {t.title}
              </h2>
              <p className="font-body text-body-md text-on-surface-variant max-w-prose">
                {t.description}
              </p>
            </div>
          </div>
          <a
            href="tel:0669948309"
            onClick={onCallTrigger}
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded border border-primary text-primary hover:bg-primary-container shrink-0 font-label text-label-lg tabular-nums transition-colors duration-150 whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              call
            </span>
            <span dir="ltr">0669 94 83 09</span>
          </a>
        </div>
      </div>
    </section>
  );
}
