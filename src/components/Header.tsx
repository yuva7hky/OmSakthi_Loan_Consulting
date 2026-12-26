import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, Send } from 'lucide-react';
import { CONTACT_CONFIG } from '../data/services';
import { useLanguage } from '../hooks/useLanguage';
import { CallButton } from './CallButton';
import { HamburgerMenu } from './HamburgerMenu';
import { LanguageToggle } from './LanguageToggle';

export const Header: React.FC = () => {
  const { t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 w-full gold-gradient shadow-header border-b border-gold-600/30">
        <div className="mx-auto grid max-w-7xl grid-cols-[1fr_auto_1fr] items-center gap-1.5 px-2.5 py-1 sm:gap-2 sm:px-6 sm:py-1.5">
          {/* 1. Hamburger menu button on the left */}
          <div className="flex items-center justify-start gap-2">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label={t.nav.openMenu}
              aria-expanded={menuOpen}
              className="inline-flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-xl bg-white/90 text-charcoal shadow-sm transition hover:bg-white active:scale-95"
            >
              <Menu className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
            </button>
          </div>

          {/* 2. OM Sakthi Loan Consulting logo centered & broadened to fit navbar */}
          <Link
            to="/"
            aria-label={t.common.brandName}
            className="justify-self-center inline-flex items-center justify-center rounded-xl bg-white px-3.5 py-0.5 sm:px-8 md:px-11 shadow-sm border border-gold-200/90 transition hover:shadow-md"
          >
            <img
              src={CONTACT_CONFIG.logoPath}
              alt={`${t.common.brandName} logo`}
              width={1350}
              height={1165}
              className="h-11 sm:h-14 md:h-16 w-auto object-contain"
            />
          </Link>

          {/* 3. Enquiry button, 4. Language toggle, 5. Circular phone-call button on the far right */}
          <div className="flex items-center justify-end gap-1 sm:gap-2.5">
            <Link
              to="/enquiry"
              className="hidden md:inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-sm font-bold text-charcoal shadow-sm border border-gold-700/20 transition hover:bg-gold-50 hover:text-gold-800 whitespace-nowrap"
            >
              <Send className="h-3.5 w-3.5 text-gold-600" aria-hidden="true" />
              <span>{t.common.enquiryCta}</span>
            </Link>

            <LanguageToggle />

            <CallButton variant="icon" />
          </div>
        </div>
      </header>

      <HamburgerMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
};
