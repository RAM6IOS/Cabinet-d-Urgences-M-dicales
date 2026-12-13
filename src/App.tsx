import { useCallback, useEffect, useRef, useState } from 'react';
import { CallToast } from './components/CallToast';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { TRANSLATIONS } from './i18n/translations';
import { AccueilPage } from './pages/AccueilPage';
import { DemandeRendezVousPage } from './pages/DemandeRendezVousPage';
import { LeCabinetPage } from './pages/LeCabinetPage';
import { NosServicesPage } from './pages/NosServicesPage';
import { PrendreContactPage } from './pages/PrendreContactPage';
import type { Language, NavigateOptions, PageRoute, ToastMessage } from './types';

const LANGUAGE_STORAGE_KEY = 'cabinet_dr_ouzeri_lang';

const ROUTE_PATHS: Record<PageRoute, string> = {
  accueil: '/',
  'le-cabinet': '/le-cabinet',
  'nos-services': '/nos-services',
  'prendre-contact': '/prendre-contact',
  'demande-rendez-vous': '/demande-rendez-vous',
};

function parseRouteFromLocation(): PageRoute {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  if (path === '/le-cabinet') return 'le-cabinet';
  if (path === '/nos-services') return 'nos-services';
  if (path === '/prendre-contact') return 'prendre-contact';
  if (path === '/demande-rendez-vous') return 'demande-rendez-vous';
  return 'accueil';
}

function getInitialLanguage(): Language {
  try {
    const saved = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (saved === 'ar' || saved === 'fr') return saved;
  } catch {
    // Ignore storage errors
  }
  return 'fr';
}

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<PageRoute>(() => parseRouteFromLocation());
  const [language, setLanguage] = useState<Language>(() => getInitialLanguage());
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((title: string, detail: string, icon: string) => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({
      id: Date.now(),
      title,
      detail,
      icon,
    });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 5000);
  }, []);

  const handleCallTrigger = useCallback(() => {
    showToast(TRANSLATIONS[language].toast.callTitle, '0669 94 83 09', 'call');
  }, [language, showToast]);

  const handleFacebookTrigger = useCallback(() => {
    const t = TRANSLATIONS[language].toast;
    showToast(t.facebookTitle, t.facebookDetail, 'public');
  }, [language, showToast]);

  const handleLanguageChange = useCallback((nextLang: Language) => {
    setLanguage(nextLang);
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, nextLang);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const scrollToTarget = useCallback((hash?: string) => {
    if (hash) {
      window.requestAnimationFrame(() => {
        const target = document.getElementById(hash);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleNavigate = useCallback(
    (route: PageRoute, options?: NavigateOptions) => {
      const targetPath = ROUTE_PATHS[route];
      const nextUrl = options?.hash ? `${targetPath}#${options.hash}` : targetPath;
      if (window.location.pathname + window.location.hash !== nextUrl) {
        window.history.pushState({ route, hash: options?.hash }, '', nextUrl);
      }
      setCurrentRoute(route);
      scrollToTarget(options?.hash);
    },
    [scrollToTarget],
  );

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.title = TRANSLATIONS[language].routeTitles[currentRoute];
  }, [currentRoute, language]);

  useEffect(() => {
    const initialHash = window.location.hash.replace(/^#/, '');
    if (initialHash) {
      scrollToTarget(initialHash);
    }

    const onPopState = () => {
      const nextRoute = parseRouteFromLocation();
      const nextHash = window.location.hash.replace(/^#/, '');
      setCurrentRoute(nextRoute);
      scrollToTarget(nextHash || undefined);
    };

    window.addEventListener('popstate', onPopState);
    return () => {
      window.removeEventListener('popstate', onPopState);
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, [scrollToTarget]);

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body antialiased">
      <Header
        currentRoute={currentRoute}
        language={language}
        onLanguageChange={handleLanguageChange}
        onNavigate={handleNavigate}
        onCallTrigger={handleCallTrigger}
      />

      <main className="flex-1">
        {currentRoute === 'accueil' && (
          <AccueilPage
            language={language}
            onNavigate={handleNavigate}
            onCallTrigger={handleCallTrigger}
          />
        )}
        {currentRoute === 'le-cabinet' && (
          <LeCabinetPage
            language={language}
            onNavigate={handleNavigate}
            onCallTrigger={handleCallTrigger}
          />
        )}
        {currentRoute === 'nos-services' && (
          <NosServicesPage
            language={language}
            onNavigate={handleNavigate}
            onCallTrigger={handleCallTrigger}
          />
        )}
        {currentRoute === 'prendre-contact' && (
          <PrendreContactPage
            language={language}
            onNavigate={handleNavigate}
            onCallTrigger={handleCallTrigger}
          />
        )}
        {currentRoute === 'demande-rendez-vous' && (
          <DemandeRendezVousPage
            language={language}
            onNavigate={handleNavigate}
            onCallTrigger={handleCallTrigger}
          />
        )}
      </main>

      <Footer
        language={language}
        onNavigate={handleNavigate}
        onCallTrigger={handleCallTrigger}
        onFacebookTrigger={handleFacebookTrigger}
      />

      <CallToast language={language} toast={toast} onClose={() => setToast(null)} />
    </div>
  );
}
