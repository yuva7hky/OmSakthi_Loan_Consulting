import React from 'react';
import { Phone } from 'lucide-react';
import { CONTACT_CONFIG } from '../data/services';
import { useLanguage } from '../hooks/useLanguage';

interface CallButtonProps {
  variant?: 'icon' | 'pill';
  className?: string;
}

export const CallButton: React.FC<CallButtonProps> = ({ variant = 'icon', className = '' }) => {
  const { t } = useLanguage();

  if (variant === 'pill') {
    return (
      <a
        href={`tel:${CONTACT_CONFIG.phoneRaw}`}
        aria-label={t.common.callLabel}
        className={`inline-flex items-center justify-center gap-2 rounded-full bg-forest px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-forest-light active:scale-[0.99] ${className}`}
      >
        <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>{CONTACT_CONFIG.phoneDisplay}</span>
      </a>
    );
  }

  return (
    <a
      href={`tel:${CONTACT_CONFIG.phoneRaw}`}
      aria-label={t.common.callLabel}
      title={t.common.callLabel}
      className={`inline-flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-forest text-white shadow-md ring-2 ring-white/80 transition hover:bg-forest-light hover:scale-105 active:scale-95 shrink-0 ${className}`}
    >
      <Phone className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
    </a>
  );
};
