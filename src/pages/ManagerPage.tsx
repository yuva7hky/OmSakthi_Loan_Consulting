import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, MapPin, MessageCircle, Phone } from 'lucide-react';
import { SEO } from '../components/SEO';
import { CONTACT_CONFIG } from '../data/services';
import { useLanguage } from '../hooks/useLanguage';
import { buildWhatsAppUrl } from '../services/enquiryService';

export const ManagerPage: React.FC = () => {
  const { t } = useLanguage();
  const whatsappHref = buildWhatsAppUrl(t.common.whatsappPrefill);

  return (
    <>
      <SEO title={t.meta.managerTitle} description={t.meta.managerDescription} />

      <section className="gold-soft-gradient border-b border-gold-200/80">
        <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <div className="rounded-3xl bg-white p-6 sm:p-10 shadow-card border border-gold-200 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            {/* Tasteful Branded Monogram & Logo Emblem (no fabricated portrait) */}
            <div className="md:col-span-4 flex flex-col items-center text-center">
              <div className="relative flex h-44 w-44 flex-col items-center justify-center rounded-3xl bg-gradient-to-br from-gold-100 via-cream to-gold-200 border-2 border-gold-400/70 shadow-inner p-4">
                <img
                  src={CONTACT_CONFIG.logoPath}
                  alt={t.common.brandName}
                  className="h-24 w-auto object-contain"
                />
                <span className="mt-2 rounded-full bg-forest px-3 py-0.5 text-[11px] font-bold tracking-wider text-white">
                  RR • MANAGER
                </span>
              </div>
            </div>

            {/* Profile Header & Direct CTAs */}
            <div className="md:col-span-8 space-y-4">
              <span className="inline-block rounded-full bg-gold-100 px-3.5 py-1 text-xs font-bold text-gold-800 border border-gold-300">
                {t.managerPage.badge}
              </span>
              <div>
                <h1 className="text-3xl sm:text-4xl font-extrabold text-charcoal">
                  {t.managerPage.title}
                </h1>
                <p className="text-base sm:text-lg font-semibold text-gold-700 mt-1">
                  {t.managerPage.roleLine}
                </p>
                <p className="inline-flex items-center gap-1.5 text-sm text-charcoal-muted mt-1.5">
                  <MapPin className="h-4 w-4 text-forest shrink-0" aria-hidden="true" />
                  <span>{t.managerPage.officeLine}</span>
                </p>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={`tel:${CONTACT_CONFIG.phoneRaw}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-forest px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-forest-light"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>{t.common.callLabel}</span>
                </a>

                <a
                  href={`tel:${CONTACT_CONFIG.altPhoneRaw}`}
                  className="inline-flex items-center gap-2 rounded-xl border border-gold-400 bg-white px-5 py-3 text-sm font-bold text-charcoal shadow-sm transition hover:bg-gold-50"
                >
                  <Phone className="h-4 w-4 text-gold-700" aria-hidden="true" />
                  <span>{t.common.altCallLabel}</span>
                </a>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-forest/30 bg-forest-soft px-5 py-3 text-sm font-bold text-forest shadow-sm transition hover:bg-forest/10"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>{t.common.whatsappLabel}</span>
                </a>

                <Link
                  to="/enquiry"
                  className="inline-flex items-center gap-2 rounded-xl bg-gold-500 px-5 py-3 text-sm font-bold text-charcoal shadow-sm transition hover:bg-gold-400"
                >
                  <span>{t.common.enquiryCta}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 space-y-10">
        <div className="rounded-2xl bg-white p-6 sm:p-8 border border-gold-200 shadow-card space-y-4">
          <h2 className="text-xl sm:text-2xl font-extrabold text-charcoal">
            {t.managerPage.introHeading}
          </h2>
          {t.managerPage.introParagraphs.map((paragraph) => (
            <p key={paragraph} className="text-sm sm:text-base text-charcoal-muted leading-relaxed">
              {paragraph}
            </p>
          ))}
        </div>

        <div className="space-y-5">
          <h2 className="text-xl sm:text-2xl font-extrabold text-charcoal">
            {t.managerPage.focusHeading}
          </h2>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {t.managerPage.focusItems.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl bg-white p-6 border border-gold-200 shadow-card space-y-2.5"
              >
                <CheckCircle2 className="h-6 w-6 text-forest" aria-hidden="true" />
                <h3 className="text-base font-bold text-charcoal">{item.title}</h3>
                <p className="text-sm text-charcoal-muted leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-gold-50 p-5 border border-gold-300 text-sm text-charcoal">
          {t.managerPage.noteText}
        </div>
      </section>
    </>
  );
};
