import React, { useEffect, useRef } from 'react';
import { NavLink } from 'react-router-dom';
import {
  Briefcase,
  Home,
  MessageCircle,
  Phone,
  Send,
  UserCheck,
  MapPin,
  X,
} from 'lucide-react';
import { CONTACT_CONFIG } from '../data/services';
import { useLanguage } from '../hooks/useLanguage';
import { buildWhatsAppUrl } from '../services/enquiryService';

interface HamburgerMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export const HamburgerMenu: React.FC<HamburgerMenuProps> = ({ isOpen, onClose }) => {
  const { t } = useLanguage();
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const previousActive = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousActive?.focus?.();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const navItems = [
    { to: '/', label: t.nav.home, icon: Home, end: true },
    { to: '/services', label: t.nav.services, icon: Briefcase, end: false },
    { to: '/manager', label: t.nav.manager, icon: UserCheck, end: false },
    { to: '/contact', label: t.nav.contact, icon: MapPin, end: false },
    { to: '/enquiry', label: t.nav.enquiry, icon: Send, end: false },
  ];

  const whatsappHref = buildWhatsAppUrl(t.common.whatsappPrefill);

  return (
    <div
      className="fixed inset-0 z-50 flex"
      role="dialog"
      aria-modal="true"
      aria-label={t.nav.menuTitle}
    >
      <div
        className="fixed inset-0 bg-charcoal/50 backdrop-blur-[2px] transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      <nav className="relative z-10 flex h-full w-[min(86vw,340px)] flex-col bg-cream shadow-2xl border-r border-gold-200 overflow-y-auto">
        <div className="gold-gradient flex items-center justify-between px-4 py-3.5 text-charcoal">
          <div className="flex items-center gap-2.5">
            <div className="rounded-lg bg-white p-1 shadow-sm">
              <img
                src={CONTACT_CONFIG.logoPath}
                alt={t.common.brandName}
                className="h-9 w-auto object-contain"
              />
            </div>
            <div>
              <p className="text-xs font-extrabold tracking-wide text-charcoal">
                {t.common.brandName}
              </p>
              <p className="text-[11px] font-medium text-charcoal/80">{t.nav.menuTitle}</p>
            </div>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={t.nav.closeMenu}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/85 text-charcoal shadow-sm transition hover:bg-white"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 px-3 py-4 space-y-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-4 py-3 text-base font-semibold transition ${
                    isActive
                      ? 'bg-gold-500 text-charcoal shadow-sm'
                      : 'text-charcoal hover:bg-gold-100'
                  }`
                }
              >
                <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </div>

        <div className="border-t border-gold-200 bg-gold-50/80 p-4 space-y-2.5">
          <p className="text-xs font-semibold uppercase tracking-wider text-charcoal-muted">
            {t.common.locationShort}
          </p>
          <a
            href={`tel:${CONTACT_CONFIG.phoneRaw}`}
            onClick={onClose}
            className="flex items-center justify-center gap-2 rounded-xl bg-forest px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-forest-light"
          >
            <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t.common.callLabel}</span>
          </a>
          <a
            href={`tel:${CONTACT_CONFIG.altPhoneRaw}`}
            onClick={onClose}
            className="flex items-center justify-center gap-2 rounded-xl border border-gold-400 bg-white px-4 py-2.5 text-sm font-semibold text-charcoal shadow-sm transition hover:bg-gold-50"
          >
            <Phone className="h-4 w-4 shrink-0 text-gold-700" aria-hidden="true" />
            <span>{t.common.altCallLabel}</span>
          </a>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="flex items-center justify-center gap-2 rounded-xl border border-forest/25 bg-white px-4 py-3 text-sm font-semibold text-forest shadow-sm transition hover:bg-forest-soft"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t.common.whatsappLabel}</span>
          </a>
        </div>
      </nav>
    </div>
  );
};
