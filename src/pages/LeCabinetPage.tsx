import { ClinicImage } from '../components/ClinicImage';
import { EmergencyBanner } from '../components/EmergencyBanner';
import { TRANSLATIONS } from '../i18n/translations';
import type { Language, NavigateFn } from '../types';

interface LeCabinetPageProps {
  language: Language;
  onNavigate: NavigateFn;
  onCallTrigger: () => void;
}

const EXAMINATION_IMAGE_URL = '/src/assets/images/clinic_examination_1797173268622.jpg';

const RECEPTION_IMAGE_URL = '/src/assets/images/clinic_reception_1797173271521.jpg';

export function LeCabinetPage({ language, onNavigate, onCallTrigger }: LeCabinetPageProps) {
  const t = TRANSLATIONS[language].leCabinet;
  const clinicFallback = TRANSLATIONS[language].imageFallback.clinicLabel;

  return (
    <>
      {/* Page Header */}
      <section className="bg-surface-container-low border-b border-outline-variant py-gutter-xl md:py-section">
        <div className="max-w-[1200px] mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-gutter-md">
          <div className="inline-flex items-center gap-gutter-sm self-start px-3 py-1.5 rounded bg-surface border border-outline-variant text-primary">
            <span className="material-symbols-outlined text-title-md text-secondary" aria-hidden="true">
              domain
            </span>
            <span className="font-label text-label-md">{t.badge}</span>
          </div>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-primary text-balance">
            {t.h1}
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
            {t.subtitle}
          </p>
        </div>
      </section>

      {/* Practice & Doctor Verified Info */}
      <section className="bg-surface py-gutter-xl md:py-section">
        <div className="max-w-[1200px] mx-auto px-gutter-lg md:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary">
              {t.approachTitle}
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">{t.approachP1}</p>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">{t.approachP2}</p>

            {/* Verified Doctor Info Card */}
            <div className="bg-surface-container-low border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md mt-gutter-xs">
              <div className="flex items-center gap-gutter-md">
                <div className="w-12 h-12 rounded bg-primary text-on-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                    person
                  </span>
                </div>
                <div>
                  <h3 className="font-headline text-title-lg text-primary">{t.doctorName}</h3>
                  <p className="font-body text-body-sm text-outline">{t.doctorSubtitle}</p>
                </div>
              </div>
              <p className="font-body text-body-sm text-on-surface-variant">{t.doctorNote}</p>
              <div className="flex flex-wrap gap-gutter-md pt-gutter-xs">
                <a
                  href="tel:0669948309"
                  onClick={onCallTrigger}
                  className="inline-flex items-center gap-gutter-sm px-gutter-md py-2.5 rounded bg-primary text-on-primary hover:bg-primary-hover font-label text-label-md transition-colors duration-150 tabular-nums"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    call
                  </span>
                  <span dir="ltr">0669 94 83 09</span>
                </a>
                <a
                  href="#prendre-contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('prendre-contact');
                  }}
                  className="inline-flex items-center gap-gutter-sm px-gutter-md py-2.5 rounded bg-surface border border-primary text-primary hover:bg-primary-container font-label text-label-md transition-colors duration-150"
                >
                  <span>{t.contactBtn}</span>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <div className="rounded-lg overflow-hidden border border-outline-variant bg-surface-container-low">
              <ClinicImage
                src={EXAMINATION_IMAGE_URL}
                alt={t.examImageAlt}
                aspectClass="aspect-[4/3]"
                fallbackLabel={t.examImageFallback}
                fallbackClinicLabel={clinicFallback}
                fallbackIcon="medical_services"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Clinic Environment Photography */}
      <section className="bg-surface-container-low py-gutter-xl md:py-section border-t border-outline-variant">
        <div className="max-w-[1200px] mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-gutter-lg">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-headline text-headline-md text-primary">{t.envTitle}</h2>
              <p className="font-body text-body-md text-on-surface-variant max-w-prose">{t.envDesc}</p>
            </div>
            <a
              href="#nos-services"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('nos-services');
              }}
              className="inline-flex items-center gap-gutter-sm font-label text-label-lg text-primary hover:text-secondary-hover shrink-0"
            >
              <span>{t.envCta}</span>
              <span className="material-symbols-outlined text-title-md rtl:rotate-180" aria-hidden="true">
                arrow_forward
              </span>
            </a>
          </div>

          <div className="rounded-lg overflow-hidden border border-outline-variant bg-surface">
            <ClinicImage
              src={RECEPTION_IMAGE_URL}
              alt={t.receptionImageAlt}
              aspectClass="aspect-[16/9]"
              fallbackLabel={t.receptionImageFallback}
              fallbackClinicLabel={clinicFallback}
              fallbackIcon="domain"
            />
          </div>
        </div>
      </section>

      <EmergencyBanner language={language} onCallTrigger={onCallTrigger} />
    </>
  );
}
