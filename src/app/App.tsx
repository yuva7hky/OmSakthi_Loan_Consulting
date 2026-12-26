import React, { useState } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { BottomNavigation } from '../components/BottomNavigation';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { IntroVideo, shouldAutoShowIntro } from '../components/IntroVideo';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { LanguageProvider, useLanguage } from '../hooks/useLanguage';
import { AppRouter } from './router';

const AppShell: React.FC = () => {
  const { t } = useLanguage();
  const [showIntro, setShowIntro] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    // Show intro on first visit when landing on the homepage
    if (window.location.pathname !== '/') return false;
    return shouldAutoShowIntro();
  });

  return (
    <div className="min-h-screen flex flex-col bg-cream text-charcoal">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-forest focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
      >
        {t.common.skipToContent}
      </a>

      <IntroVideo isOpen={showIntro} onComplete={() => setShowIntro(false)} />

      <Header />

      <main id="main-content" className="flex-1">
        <AppRouter />
      </main>

      <Footer onReplayIntro={() => setShowIntro(true)} />

      <WhatsAppButton />
      <BottomNavigation />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </LanguageProvider>
  );
};

export default App;
