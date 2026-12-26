import React from 'react';
import { useLanguage } from '../hooks/useLanguage';

interface LanguageToggleProps {
  compact?: boolean;
}

export const LanguageToggle: React.FC<LanguageToggleProps> = ({ compact = false }) => {
  const { language, setLanguage, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t.nav.languageToggleAria}
      className="inline-flex items-center rounded-full bg-white/95 p-0.5 shadow-sm border border-gold-700/20 shrink-0"
    >
      <button
        type="button"
        onClick={() => setLanguage('en')}
        aria-pressed={language === 'en'}
        className={`rounded-full font-semibold transition-colors whitespace-nowrap ${
          compact ? 'px-2 py-1 text-[11px] sm:text-xs' : 'px-2 py-1 text-[11px] sm:px-2.5 sm:py-1 sm:text-sm'
        } ${
          language === 'en'
            ? 'bg-forest text-white shadow-sm'
            : 'text-charcoal hover:bg-gold-100'
        }`}
      >
        EN
      </button>
      <span aria-hidden="true" className="text-gold-600/40 text-[10px] sm:text-xs px-0.5 select-none">
        |
      </span>
      <button
        type="button"
        onClick={() => setLanguage('ta')}
        aria-pressed={language === 'ta'}
        className={`rounded-full font-semibold transition-colors whitespace-nowrap ${
          compact ? 'px-2 py-1 text-[11px] sm:text-xs' : 'px-2 py-1 text-[11px] sm:px-2.5 sm:py-1 sm:text-sm'
        } ${
          language === 'ta'
            ? 'bg-forest text-white shadow-sm'
            : 'text-charcoal hover:bg-gold-100'
        }`}
      >
        தமிழ்
      </button>
    </div>
  );
};
