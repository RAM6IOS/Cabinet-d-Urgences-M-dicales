import { EmergencyBanner } from '../components/EmergencyBanner';
import type { NavigateFn } from '../types';

interface NosServicesPageProps {
  onNavigate: NavigateFn;
  onCallTrigger: () => void;
}

export function NosServicesPage({ onNavigate, onCallTrigger }: NosServicesPageProps) {
  return (
    <>
      {/* Page Header */}
      <section className="bg-surface-container-low border-b border-outline-variant py-gutter-xl md:py-section">
        <div className="max-w-[1200px] mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-gutter-md">
          <div className="inline-flex items-center gap-gutter-sm self-start px-3 py-1.5 rounded bg-surface border border-outline-variant text-primary">
            <span className="material-symbols-outlined text-title-md text-secondary" aria-hidden="true">
              medical_services
            </span>
            <span className="font-label text-label-md">Domaines d&apos;activité</span>
          </div>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-primary text-balance">
            Nos Services
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
            Le Cabinet d&apos;Urgences Médicales Dr Ouzeri s&apos;articule autour de deux domaines principaux. Les
            détails pratiques et modalités d&apos;accueil sont confirmés directement par le cabinet.
          </p>
        </div>
      </section>

      {/* Verified Service Categories (ONLY 2) */}
      <section className="bg-surface py-gutter-xl md:py-section">
        <div className="max-w-[1200px] mx-auto px-gutter-lg md:px-gutter-xl grid grid-cols-1 md:grid-cols-2 gap-gutter-xl items-stretch">
          {/* Card 1: Médecine générale */}
          <article className="bg-surface border border-outline-variant rounded-md p-gutter-xl flex flex-col justify-between gap-gutter-lg h-full">
            <div className="flex flex-col gap-gutter-md">
              <div className="w-12 h-12 rounded bg-primary-container text-primary inline-flex items-center justify-center">
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  stethoscope
                </span>
              </div>
              <header className="flex flex-col gap-gutter-xs">
                <h2 className="font-headline text-headline-md text-primary">Médecine générale</h2>
              </header>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Accueil et consultations de médecine générale pour les besoins courants de santé. Le détail précis des
                prestations est soumis à validation directe par le cabinet.
              </p>
            </div>
            <footer className="pt-gutter-md border-t border-outline-variant flex flex-wrap items-center justify-between gap-gutter-md">
              <a
                href="#demande-rendez-vous"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('demande-rendez-vous');
                }}
                className="inline-flex items-center gap-gutter-sm font-label text-label-lg text-secondary hover:text-secondary-hover"
              >
                <span>Demander un rendez-vous</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </a>
            </footer>
          </article>

          {/* Card 2: Médecine d'urgence */}
          <article className="bg-surface border border-outline-variant rounded-md p-gutter-xl flex flex-col justify-between gap-gutter-lg h-full">
            <div className="flex flex-col gap-gutter-md">
              <div className="w-12 h-12 rounded bg-primary-container text-primary inline-flex items-center justify-center">
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  monitor_heart
                </span>
              </div>
              <header className="flex flex-col gap-gutter-xs">
                <h2 className="font-headline text-headline-md text-primary">Médecine d&apos;urgence</h2>
              </header>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Orientation et prise en charge relevant de la médecine d&apos;urgence au sein du cabinet. Le champ exact
                des interventions est à confirmer auprès de l&apos;équipe médicale.
              </p>
            </div>
            <footer className="pt-gutter-md border-t border-outline-variant flex flex-wrap items-center justify-between gap-gutter-md">
              <a
                href="tel:0669948309"
                onClick={onCallTrigger}
                className="inline-flex items-center gap-gutter-sm font-label text-label-lg text-primary hover:text-secondary"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  call
                </span>
                <span>Appeler le cabinet</span>
              </a>
            </footer>
          </article>
        </div>
      </section>

      {/* Orientation Note */}
      <section className="bg-surface pb-gutter-xl md:pb-section">
        <div className="max-w-[1200px] mx-auto px-gutter-lg md:px-gutter-xl">
          <div className="bg-primary-container border border-outline-variant rounded-md p-gutter-lg flex flex-col md:flex-row md:items-center justify-between gap-gutter-lg">
            <div className="flex items-start gap-gutter-md">
              <span className="material-symbols-outlined text-primary text-headline-sm shrink-0 mt-0.5" aria-hidden="true">
                info
              </span>
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-headline text-title-md text-primary">Renseignements complémentaires</h3>
                <p className="font-body text-body-md text-on-primary-container max-w-prose">
                  Pour connaître la disponibilité du cabinet ou obtenir une information pratique avant votre déplacement,
                  contactez notre accueil par téléphone au 0669 94 83 09.
                </p>
              </div>
            </div>
            <a
              href="#prendre-contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('prendre-contact');
              }}
              className="inline-flex items-center justify-center px-gutter-lg py-3 rounded bg-primary text-on-primary hover:bg-primary-hover shrink-0 font-label text-label-lg transition-colors duration-150 whitespace-nowrap"
            >
              <span>Prendre contact</span>
            </a>
          </div>
        </div>
      </section>

      <EmergencyBanner onCallTrigger={onCallTrigger} />
    </>
  );
}
