import { useState } from 'react';
import { TRANSLATIONS } from '../i18n/translations';
import type { Language, NavigateFn, PageRoute } from '../types';

interface HeaderProps {
  currentRoute: PageRoute;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onNavigate: NavigateFn;
  onCallTrigger: () => void;
}

export function Header({
  currentRoute,
  language,
  onLanguageChange,
  onNavigate,
  onCallTrigger,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = TRANSLATIONS[language].header;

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
      ? 'px-gutter-md py-2.5 rounded bg-primary-container text-primary font-label text-label-lg text-start'
      : 'px-gutter-md py-2.5 rounded text-on-surface-variant hover:bg-surface-container-low font-label text-label-lg text-start';

  const nextLanguage: Language = language === 'fr' ? 'ar' : 'fr';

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
              {t.brandTitle}
            </span>
            <span className="font-label text-label-sm text-outline block whitespace-nowrap">
              {t.brandSubtitle}
            </span>
          </div>
        </a>

        <nav aria-label={t.mainNavLabel} className="hidden lg:flex items-center gap-gutter-lg">
          <a
            href="#accueil"
            aria-current={currentRoute === 'accueil' ? 'page' : undefined}
            onClick={(e) => {
              e.preventDefault();
              handleNav('accueil');
            }}
            className={navLinkClass(currentRoute === 'accueil')}
          >
            {t.navAccueil}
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
            {t.navCabinet}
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
            {t.navServices}
          </a>
          <a
            href="#infos-pratiques"
            onClick={(e) => {
              e.preventDefault();
              handleNav('prendre-contact', 'infos-pratiques');
            }}
            className={navLinkClass(false)}
          >
            {t.navInfos}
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
            {t.navContact}
          </a>
        </nav>

        <div className="hidden lg:flex items-center gap-gutter-md shrink-0">
          <div
            role="group"
            aria-label={t.languageLabel}
            className="inline-flex items-center rounded border border-outline-variant bg-surface-container-low p-0.5 shrink-0"
          >
            <button
              type="button"
              onClick={() => onLanguageChange('fr')}
              aria-pressed={language === 'fr'}
              className={`px-2 py-1 rounded text-label-sm font-label transition-colors duration-150 whitespace-nowrap ${
                language === 'fr'
                  ? 'bg-primary text-on-primary'
                  : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              FR
            </button>
            <button
              type="button"
              onClick={() => onLanguageChange('ar')}
              aria-pressed={language === 'ar'}
              className={`px-2 py-1 rounded text-label-sm font-label transition-colors duration-150 whitespace-nowrap ${
                language === 'ar'
                  ? 'bg-primary text-on-primary'
                  : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              عربي
            </button>
          </div>

          <a
            href="tel:0669948309"
            onClick={onCallTrigger}
            className="inline-flex items-center gap-gutter-xs font-mono text-mono-md text-primary hover:text-secondary tabular-nums transition-colors duration-150 whitespace-nowrap shrink-0"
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
              handleNav('prendre-contact');
            }}
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-2.5 rounded bg-secondary text-on-secondary hover:bg-secondary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            <span className="font-label text-label-lg">{t.ctaContact}</span>
          </a>
        </div>

        <div className="flex lg:hidden items-center gap-gutter-sm">
          <button
            type="button"
            onClick={() => onLanguageChange(nextLanguage)}
            aria-label={t.languageLabel}
            className="inline-flex items-center justify-center px-2.5 py-2 rounded border border-outline-variant bg-surface-container-low text-primary font-label text-label-sm whitespace-nowrap shrink-0"
          >
            {language === 'fr' ? 'عربي' : 'FR'}
          </button>
          <a
            href="tel:0669948309"
            onClick={onCallTrigger}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded bg-primary text-on-primary font-label text-label-md whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              call
            </span>
            <span>{t.ctaCallShort}</span>
          </a>
          <button
            type="button"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label={mobileMenuOpen ? t.closeMenu : t.openMenu}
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
          <nav aria-label={t.mobileNavLabel} className="flex flex-col gap-gutter-sm">
            <a
              href="#accueil"
              aria-current={currentRoute === 'accueil' ? 'page' : undefined}
              onClick={(e) => {
                e.preventDefault();
                handleNav('accueil');
              }}
              className={mobileLinkClass(currentRoute === 'accueil')}
            >
              {t.navAccueil}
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
              {t.navCabinet}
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
              {t.navServices}
            </a>
            <a
              href="#infos-pratiques"
              onClick={(e) => {
                e.preventDefault();
                handleNav('prendre-contact', 'infos-pratiques');
              }}
              className={mobileLinkClass(false)}
            >
              {t.navInfos}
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
              {t.navContact}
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
              {t.navRdv}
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
                {t.ctaContact}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
