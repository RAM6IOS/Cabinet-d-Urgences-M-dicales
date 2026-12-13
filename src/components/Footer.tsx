import type { NavigateFn } from '../types';

interface FooterProps {
  onNavigate: NavigateFn;
  onCallTrigger: () => void;
  onFacebookTrigger: () => void;
}

export function Footer({ onNavigate, onCallTrigger, onFacebookTrigger }: FooterProps) {
  return (
    <footer className="bg-primary text-on-primary py-section">
      <div className="max-w-[1200px] mx-auto px-gutter-lg md:px-gutter-xl flex flex-col gap-gutter-xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm">
            <h3 className="font-headline text-title-lg text-on-primary">
              Cabinet d&apos;Urgences Médicales Dr Ouzeri
            </h3>
            <p className="font-body text-body-md text-primary-container">
              83, Rue Si Ben Youcef
              <br />
              Boufarik, Blida, Algérie
            </p>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <h4 className="font-label text-label-md text-primary-container uppercase tracking-wider">
              Navigation rapide
            </h4>
            <nav aria-label="Liens du pied de page" className="flex flex-col gap-gutter-xs">
              <a
                href="#accueil"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('accueil');
                }}
                className="font-body text-body-sm text-on-primary hover:underline self-start"
              >
                Accueil
              </a>
              <a
                href="#le-cabinet"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('le-cabinet');
                }}
                className="font-body text-body-sm text-on-primary hover:underline self-start"
              >
                Le Cabinet
              </a>
              <a
                href="#nos-services"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('nos-services');
                }}
                className="font-body text-body-sm text-on-primary hover:underline self-start"
              >
                Nos Services
              </a>
              <a
                href="#prendre-contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('prendre-contact');
                }}
                className="font-body text-body-sm text-on-primary hover:underline self-start"
              >
                Prendre Contact
              </a>
              <a
                href="#demande-rendez-vous"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('demande-rendez-vous');
                }}
                className="font-body text-body-sm text-on-primary hover:underline self-start"
              >
                Demande de Rendez-vous
              </a>
            </nav>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <h4 className="font-label text-label-md text-primary-container uppercase tracking-wider">
              Contact
            </h4>
            <a
              href="tel:0669948309"
              onClick={onCallTrigger}
              className="inline-flex items-center gap-gutter-sm font-mono text-mono-md text-on-primary hover:underline tabular-nums self-start"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                call
              </span>
              <span>0669 94 83 09</span>
            </a>
            <a
              href="#facebook"
              onClick={(e) => {
                e.preventDefault();
                onFacebookTrigger();
              }}
              className="inline-flex items-center gap-gutter-sm font-body text-body-sm text-on-primary hover:underline pt-gutter-xs self-start"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                public
              </span>
              <span>Page Facebook du cabinet</span>
            </a>
          </div>
        </div>

        <div className="pt-gutter-lg border-t border-primary-hover flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-sm">
          <p className="font-body text-body-sm text-primary-container">
            © 2026 Cabinet d&apos;Urgences Médicales Dr Ouzeri — Boufarik, Blida, Algérie.
          </p>
        </div>
      </div>
    </footer>
  );
}
