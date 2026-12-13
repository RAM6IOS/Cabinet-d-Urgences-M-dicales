import { useCallback, useEffect, useRef, useState } from 'react';
import { CallToast } from './components/CallToast';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { AccueilPage } from './pages/AccueilPage';
import { DemandeRendezVousPage } from './pages/DemandeRendezVousPage';
import { LeCabinetPage } from './pages/LeCabinetPage';
import { NosServicesPage } from './pages/NosServicesPage';
import { PrendreContactPage } from './pages/PrendreContactPage';
import type { NavigateOptions, PageRoute, ToastMessage } from './types';

const ROUTE_TITLES: Record<PageRoute, string> = {
  accueil: "Accueil — Cabinet d'Urgences Médicales Dr Ouzeri",
  'le-cabinet': "Le Cabinet — Cabinet d'Urgences Médicales Dr Ouzeri",
  'nos-services': "Nos Services — Cabinet d'Urgences Médicales Dr Ouzeri",
  'prendre-contact': "Prendre Contact — Cabinet d'Urgences Médicales Dr Ouzeri",
  'demande-rendez-vous': "Demande de Rendez-vous — Cabinet d'Urgences Médicales Dr Ouzeri",
};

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

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<PageRoute>(() => parseRouteFromLocation());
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
    showToast('Appel vers le cabinet', '0669 94 83 09', 'call');
  }, [showToast]);

  const handleFacebookTrigger = useCallback(() => {
    showToast('Page Facebook du cabinet', 'Lien confirmé au 0669 94 83 09', 'public');
  }, [showToast]);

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
    document.title = ROUTE_TITLES[currentRoute];
  }, [currentRoute]);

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
        onNavigate={handleNavigate}
        onCallTrigger={handleCallTrigger}
      />

      <main className="flex-1">
        {currentRoute === 'accueil' && (
          <AccueilPage onNavigate={handleNavigate} onCallTrigger={handleCallTrigger} />
        )}
        {currentRoute === 'le-cabinet' && (
          <LeCabinetPage onNavigate={handleNavigate} onCallTrigger={handleCallTrigger} />
        )}
        {currentRoute === 'nos-services' && (
          <NosServicesPage onNavigate={handleNavigate} onCallTrigger={handleCallTrigger} />
        )}
        {currentRoute === 'prendre-contact' && (
          <PrendreContactPage onNavigate={handleNavigate} onCallTrigger={handleCallTrigger} />
        )}
        {currentRoute === 'demande-rendez-vous' && (
          <DemandeRendezVousPage onNavigate={handleNavigate} onCallTrigger={handleCallTrigger} />
        )}
      </main>

      <Footer
        onNavigate={handleNavigate}
        onCallTrigger={handleCallTrigger}
        onFacebookTrigger={handleFacebookTrigger}
      />

      <CallToast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
}
