import { ClinicImage } from '../components/ClinicImage';
import { EmergencyBanner } from '../components/EmergencyBanner';
import { TRANSLATIONS } from '../i18n/translations';
import type { Language, NavigateFn } from '../types';

interface AccueilPageProps {
  language: Language;
  onNavigate: NavigateFn;
  onCallTrigger: () => void;
}

const HERO_IMAGE_URL = '/src/assets/images/hero_clinic_consultation_1797173268881.jpg';

export function AccueilPage({ language, onNavigate, onCallTrigger }: AccueilPageProps) {
  const t = TRANSLATIONS[language].accueil;
  const clinicFallback = TRANSLATIONS[language].imageFallback.clinicLabel;

  return (
    <>
      {/* Hero Section */}
      <section className="bg-surface py-gutter-xl md:py-section border-b border-outline-variant">
        <div className="max-w-[1200px] mx-auto px-gutter-lg md:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
            <div className="inline-flex items-center gap-gutter-sm self-start px-3 py-1.5 rounded bg-primary-container text-on-primary-container">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                location_on
              </span>
              <span className="font-label text-label-md">{t.badge}</span>
            </div>

            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-primary text-balance">
              {t.h1}
            </h1>

            <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
              {t.subtitle}
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-gutter-md pt-gutter-xs">
              <a
                href="tel:0669948309"
                onClick={onCallTrigger}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded bg-primary text-on-primary hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 transition-colors duration-150 whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  call
                </span>
                <span className="font-label text-label-lg">{t.callBtn}</span>
              </a>

              <a
                href="#localisation"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('prendre-contact', { hash: 'localisation' });
                }}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded bg-surface border border-primary text-primary hover:bg-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 transition-colors duration-150 whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  map
                </span>
                <span className="font-label text-label-lg">{t.locateBtn}</span>
              </a>
            </div>

            <div className="pt-gutter-md border-t border-outline-variant flex flex-wrap items-center gap-x-gutter-xl gap-y-gutter-sm text-body-sm text-on-surface-variant">
              <div className="flex items-center gap-gutter-xs">
                <span className="material-symbols-outlined text-secondary text-title-md" aria-hidden="true">
                  pin_drop
                </span>
                <span>{t.addressShort}</span>
              </div>
              <div className="flex items-center gap-gutter-xs">
                <span className="material-symbols-outlined text-secondary text-title-md" aria-hidden="true">
                  phone_in_talk
                </span>
                <span className="font-mono text-mono-md text-primary tabular-nums" dir="ltr">
                  0669 94 83 09
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-lg overflow-hidden border border-outline-variant bg-surface-container-low">
              <ClinicImage
                src={HERO_IMAGE_URL}
                alt={t.heroImageAlt}
                aspectClass="aspect-[4/3]"
                fallbackLabel={t.heroImageFallback}
                fallbackClinicLabel={clinicFallback}
                fallbackIcon="stethoscope"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Trust-focused Introduction Section */}
      <section className="bg-surface-container-low py-gutter-xl md:py-section">
        <div className="max-w-[1200px] mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="max-w-2xl flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
              {t.introTitle}
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">{t.introDesc}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            <article className="bg-surface border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md h-full">
              <div className="w-11 h-11 rounded bg-primary-container text-primary inline-flex items-center justify-center">
                <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                  diversity_1
                </span>
              </div>
              <header className="flex flex-col gap-gutter-xs">
                <h3 className="font-headline text-title-lg text-primary">{t.card1Title}</h3>
              </header>
              <p className="font-body text-body-md text-on-surface-variant">{t.card1Desc}</p>
            </article>

            <article className="bg-surface border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md h-full">
              <div className="w-11 h-11 rounded bg-primary-container text-primary inline-flex items-center justify-center">
                <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                  medical_information
                </span>
              </div>
              <header className="flex flex-col gap-gutter-xs">
                <h3 className="font-headline text-title-lg text-primary">{t.card2Title}</h3>
              </header>
              <p className="font-body text-body-md text-on-surface-variant">{t.card2Desc}</p>
            </article>

            <article className="bg-surface border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md h-full">
              <div className="w-11 h-11 rounded bg-primary-container text-primary inline-flex items-center justify-center">
                <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                  location_city
                </span>
              </div>
              <header className="flex flex-col gap-gutter-xs">
                <h3 className="font-headline text-title-lg text-primary">{t.card3Title}</h3>
              </header>
              <p className="font-body text-body-md text-on-surface-variant">{t.card3Desc}</p>
            </article>
          </div>
        </div>
      </section>

      {/* Quick Access Section */}
      <section className="bg-surface py-gutter-xl md:py-section">
        <div className="max-w-[1200px] mx-auto px-gutter-lg md:px-gutter-xl grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
          <article className="bg-surface-container-low border border-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-lg h-full">
            <div className="flex flex-col gap-gutter-sm">
              <div className="inline-flex items-center gap-gutter-sm text-primary">
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  stethoscope
                </span>
                <h3 className="font-headline text-title-lg text-primary">{t.quickServicesTitle}</h3>
              </div>
              <p className="font-body text-body-md text-on-surface-variant">{t.quickServicesDesc}</p>
            </div>
            <footer className="pt-gutter-sm border-t border-outline-variant">
              <a
                href="#nos-services"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('nos-services');
                }}
                className="inline-flex items-center gap-gutter-sm font-label text-label-lg text-primary hover:text-secondary-hover"
              >
                <span>{t.quickServicesCta}</span>
                <span className="material-symbols-outlined text-title-md rtl:rotate-180" aria-hidden="true">
                  arrow_forward
                </span>
              </a>
            </footer>
          </article>

          <article className="bg-surface-container-low border border-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-lg h-full">
            <div className="flex flex-col gap-gutter-sm">
              <div className="inline-flex items-center gap-gutter-sm text-primary">
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  calendar_month
                </span>
                <h3 className="font-headline text-title-lg text-primary">{t.quickRdvTitle}</h3>
              </div>
              <p className="font-body text-body-md text-on-surface-variant">{t.quickRdvDesc}</p>
            </div>
            <footer className="pt-gutter-sm border-t border-outline-variant">
              <a
                href="#demande-rendez-vous"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('demande-rendez-vous');
                }}
                className="inline-flex items-center gap-gutter-sm font-label text-label-lg text-primary hover:text-secondary-hover"
              >
                <span>{t.quickRdvCta}</span>
                <span className="material-symbols-outlined text-title-md rtl:rotate-180" aria-hidden="true">
                  arrow_forward
                </span>
              </a>
            </footer>
          </article>
        </div>
      </section>

      <EmergencyBanner language={language} onCallTrigger={onCallTrigger} />
    </>
  );
}
