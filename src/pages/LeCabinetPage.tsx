import { ClinicImage } from '../components/ClinicImage';
import { EmergencyBanner } from '../components/EmergencyBanner';
import type { NavigateFn } from '../types';

interface LeCabinetPageProps {
  onNavigate: NavigateFn;
  onCallTrigger: () => void;
}

const EXAMINATION_IMAGE_URL = '/src/assets/images/clinic_examination_1797173268622.jpg';

const RECEPTION_IMAGE_URL = '/src/assets/images/clinic_reception_1797173271521.jpg';

export function LeCabinetPage({ onNavigate, onCallTrigger }: LeCabinetPageProps) {
  return (
    <>
      {/* Page Header */}
      <section className="bg-surface-container-low border-b border-outline-variant py-gutter-xl md:py-section">
        <div className="max-w-[1200px] mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-gutter-md">
          <div className="inline-flex items-center gap-gutter-sm self-start px-3 py-1.5 rounded bg-surface border border-outline-variant text-primary">
            <span className="material-symbols-outlined text-title-md text-secondary" aria-hidden="true">
              domain
            </span>
            <span className="font-label text-label-md">Présentation du cabinet</span>
          </div>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-primary text-balance">
            Bienvenue au Cabinet Dr Ouzeri
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
            Situé à Boufarik, dans la wilaya de Blida, le Cabinet d&apos;Urgences Médicales Dr Ouzeri accueille les
            patients dans un environnement médical sobre, organisé et rassurant.
          </p>
        </div>
      </section>

      {/* Practice & Doctor Verified Info */}
      <section className="bg-surface py-gutter-xl md:py-section">
        <div className="max-w-[1200px] mx-auto px-gutter-lg md:px-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary">
              Une approche humaine et rigoureuse
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Le cabinet est conçu pour offrir aux patients de Boufarik et des environs un cadre serein, avec une
              signalétique claire et des espaces adaptés à l&apos;accueil médical.
            </p>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Chaque demande est traitée avec attention afin d&apos;orienter le patient vers la consultation appropriée
              ou vers les informations pratiques nécessaires à sa venue.
            </p>

            {/* Verified Doctor Info Card */}
            <div className="bg-surface-container-low border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md mt-gutter-xs">
              <div className="flex items-center gap-gutter-md">
                <div className="w-12 h-12 rounded bg-primary text-on-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                    person
                  </span>
                </div>
                <div>
                  <h3 className="font-headline text-title-lg text-primary">Dr Ouzeri</h3>
                  <p className="font-body text-body-sm text-outline">
                    Cabinet d&apos;Urgences Médicales — Boufarik, Blida
                  </p>
                </div>
              </div>
              <p className="font-body text-body-sm text-on-surface-variant">
                Informations complémentaires sur le parcours et les qualifications disponibles uniquement après
                validation directe auprès du praticien.
              </p>
              <div className="flex flex-wrap gap-gutter-md pt-gutter-xs">
                <a
                  href="tel:0669948309"
                  onClick={onCallTrigger}
                  className="inline-flex items-center gap-gutter-sm px-gutter-md py-2.5 rounded bg-primary text-on-primary hover:bg-primary-hover font-label text-label-md transition-colors duration-150 tabular-nums"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    call
                  </span>
                  <span>0669 94 83 09</span>
                </a>
                <a
                  href="#prendre-contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('prendre-contact');
                  }}
                  className="inline-flex items-center gap-gutter-sm px-gutter-md py-2.5 rounded bg-surface border border-primary text-primary hover:bg-primary-container font-label text-label-md transition-colors duration-150"
                >
                  <span>Prendre contact</span>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <div className="rounded-lg overflow-hidden border border-outline-variant bg-surface-container-low">
              <ClinicImage
                src={EXAMINATION_IMAGE_URL}
                alt="Salle de consultation médicale au Cabinet Dr Ouzeri"
                aspectClass="aspect-[4/3]"
                fallbackLabel="Salle de consultation médicale"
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
              <h2 className="font-headline text-headline-md text-primary">
                Un environnement calme et accueillant
              </h2>
              <p className="font-body text-body-md text-on-surface-variant max-w-prose">
                Des espaces lumineux et entretenus avec soin pour recevoir les patients dans de bonnes conditions.
              </p>
            </div>
            <a
              href="#nos-services"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('nos-services');
              }}
              className="inline-flex items-center gap-gutter-sm font-label text-label-lg text-primary hover:text-secondary-hover shrink-0"
            >
              <span>Découvrir nos services</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_forward
              </span>
            </a>
          </div>

          <div className="rounded-lg overflow-hidden border border-outline-variant bg-surface">
            <ClinicImage
              src={RECEPTION_IMAGE_URL}
              alt="Espace d'accueil lumineux du Cabinet Dr Ouzeri à Boufarik"
              aspectClass="aspect-[16/9]"
              fallbackLabel="Espace d'accueil lumineux du cabinet"
              fallbackIcon="domain"
            />
          </div>
        </div>
      </section>

      <EmergencyBanner onCallTrigger={onCallTrigger} />
    </>
  );
}
