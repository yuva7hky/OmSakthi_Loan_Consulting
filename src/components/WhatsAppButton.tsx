import React from 'react';
import { MessageCircle } from 'lucide-react';
import { CONTACT_CONFIG } from '../data/services';
import { useLanguage } from '../hooks/useLanguage';
import { buildWhatsAppUrl } from '../services/enquiryService';

export const WhatsAppButton: React.FC = () => {
  const { t } = useLanguage();
  const href = buildWhatsAppUrl(t.common.whatsappPrefill);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.common.whatsappLabel}
      title={t.common.whatsappLabel}
      className="fixed bottom-20 right-3.5 md:bottom-24 md:right-6 z-30 inline-flex items-center gap-2.5 rounded-full bg-forest px-4 py-3 text-white shadow-lg ring-2 ring-white transition hover:bg-forest-light hover:scale-105 active:scale-95"
    >
      <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline text-sm font-semibold tracking-wide">
        {t.common.whatsappShort} • {CONTACT_CONFIG.whatsappDisplay}
      </span>
      <span className="sm:hidden text-xs font-bold">{t.common.whatsappShort}</span>
    </a>
  );
};
