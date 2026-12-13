import { useState } from 'react';
import type { NavigateFn, PageRoute } from '../types';

interface HeaderProps {
  currentRoute: PageRoute;
  onNavigate: NavigateFn;
  onCallTrigger: () => void;
}

export function Header({ currentRoute, onNavigate, onCallTrigger }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (route: PageRoute, hash?: string) => {
    setMobileMenuOpen(false);
    onNavigate(route, hash ? { hash } : undefined);
  };

  const navLinkClass = (isActive: boolean) =>
    isActive
      ? 'font-label text-label-md text-primary font-semibold border-b-2 border-secondary py-1 whitespace-nowrap shrink-0'
      : 'font-label text-label-md text-on-surface-variant hover:text-primary py-1 transition-colors duration-150 whitespace-nowrap shrink-0';

  const mobileLinkClass = (isActive: boolean) =>
    isActive
      ? 'px-gutter-md py-2.5 rounded bg-primary-container text-primary font-label text-label-lg text-left'
      : 'px-gutter-md py-2.5 rounded text-on-surface-variant hover:bg-surface-container-low font-label text-label-lg text-left';

  return (
    <header className="sticky top-0 z-40 bg-surface border-b border-outline-variant">
      <div className="max-w-[1200px] mx-auto px-gutter-lg md:px-gutter-xl h-20 flex items-center justify-between gap-gutter-md">
        <a
          href="#accueil"
          onClick={(e) => {
            e.preventDefault();
            handleNav('accueil');
          }}
          className="flex items-center gap-gutter-md shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded"
        >
          <div className="w-10 h-10 rounded bg-primary text-on-primary flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
              medical_services
            </span>
          </div>
          <div>
            <span className="font-headline text-title-md text-primary block leading-tight whitespace-nowrap">
              Dr Ouzeri
            </span>
            <span className="font-label text-label-sm text-outline block whitespace-nowrap">
              Urgences Médicales · Boufarik
            </span>
          </div>
        </a>

        <nav aria-label="Navigation principale" className="hidden lg:flex items-center gap-gutter-lg">
          <a
            href="#accueil"
            aria-current={currentRoute === 'accueil' ? 'page' : undefined}
            onClick={(e) => {
              e.preventDefault();
              handleNav('accueil');
            }}
            className={navLinkClass(currentRoute === 'accueil')}
          >
            Accueil
          </a>
          <a
            href="#le-cabinet"
            aria-current={currentRoute === 'le-cabinet' ? 'page' : undefined}
            onClick={(e) => {
              e.preventDefault();
              handleNav('le-cabinet');
            }}
            className={navLinkClass(currentRoute === 'le-cabinet')}
          >
            Le Cabinet
          </a>
          <a
            href="#nos-services"
            aria-current={currentRoute === 'nos-services' ? 'page' : undefined}
            onClick={(e) => {
              e.preventDefault();
              handleNav('nos-services');
            }}
            className={navLinkClass(currentRoute === 'nos-services')}
          >
            Nos Services
          </a>
          <a
            href="#infos-pratiques"
            onClick={(e) => {
              e.preventDefault();
              handleNav('prendre-contact', 'infos-pratiques');
            }}
            className={navLinkClass(false)}
          >
            Informations Pratiques
          </a>
          <a
            href="#prendre-contact"
            aria-current={currentRoute === 'prendre-contact' ? 'page' : undefined}
            onClick={(e) => {
              e.preventDefault();
              handleNav('prendre-contact');
            }}
            className={navLinkClass(currentRoute === 'prendre-contact')}
          >
            Contact
          </a>
        </nav>

        <div className="hidden lg:flex items-center gap-gutter-md shrink-0">
          <a
            href="tel:0669948309"
            onClick={onCallTrigger}
            className="inline-flex items-center gap-gutter-xs font-mono text-mono-md text-primary hover:text-secondary tabular-nums transition-colors duration-150 whitespace-nowrap shrink-0"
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
              handleNav('prendre-contact');
            }}
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-2.5 rounded bg-secondary text-on-secondary hover:bg-secondary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            <span className="font-label text-label-lg">Contacter le cabinet</span>
          </a>
        </div>

        <div className="flex lg:hidden items-center gap-gutter-sm">
          <a
            href="tel:0669948309"
            onClick={onCallTrigger}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded bg-primary text-on-primary font-label text-label-md whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              call
            </span>
            <span>Appeler</span>
          </a>
          <button
            type="button"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex items-center justify-center w-10 h-10 rounded border border-outline-variant bg-surface text-primary hover:bg-surface-container-low"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobile-menu"
          className="lg:hidden bg-surface border-t border-outline-variant px-gutter-lg py-gutter-lg"
        >
          <nav aria-label="Navigation mobile" className="flex flex-col gap-gutter-sm">
            <a
              href="#accueil"
              aria-current={currentRoute === 'accueil' ? 'page' : undefined}
              onClick={(e) => {
                e.preventDefault();
                handleNav('accueil');
              }}
              className={mobileLinkClass(currentRoute === 'accueil')}
            >
              Accueil
            </a>
            <a
              href="#le-cabinet"
              aria-current={currentRoute === 'le-cabinet' ? 'page' : undefined}
              onClick={(e) => {
                e.preventDefault();
                handleNav('le-cabinet');
              }}
              className={mobileLinkClass(currentRoute === 'le-cabinet')}
            >
              Le Cabinet
            </a>
            <a
              href="#nos-services"
              aria-current={currentRoute === 'nos-services' ? 'page' : undefined}
              onClick={(e) => {
                e.preventDefault();
                handleNav('nos-services');
              }}
              className={mobileLinkClass(currentRoute === 'nos-services')}
            >
              Nos Services
            </a>
            <a
              href="#infos-pratiques"
              onClick={(e) => {
                e.preventDefault();
                handleNav('prendre-contact', 'infos-pratiques');
              }}
              className={mobileLinkClass(false)}
            >
              Informations Pratiques
            </a>
            <a
              href="#prendre-contact"
              aria-current={currentRoute === 'prendre-contact' ? 'page' : undefined}
              onClick={(e) => {
                e.preventDefault();
                handleNav('prendre-contact');
              }}
              className={mobileLinkClass(currentRoute === 'prendre-contact')}
            >
              Contact
            </a>
            <a
              href="#demande-rendez-vous"
              aria-current={currentRoute === 'demande-rendez-vous' ? 'page' : undefined}
              onClick={(e) => {
                e.preventDefault();
                handleNav('demande-rendez-vous');
              }}
              className={mobileLinkClass(currentRoute === 'demande-rendez-vous')}
            >
              Demande de rendez-vous
            </a>
            <div className="pt-gutter-sm border-t border-outline-variant mt-gutter-xs">
              <a
                href="#prendre-contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleNav('prendre-contact');
                }}
                className="w-full inline-flex items-center justify-center px-gutter-lg py-3 rounded bg-secondary text-on-secondary font-label text-label-lg"
              >
                Contacter le cabinet
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
