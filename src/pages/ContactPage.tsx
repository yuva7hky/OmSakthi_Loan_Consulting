import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Info, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { SEO } from '../components/SEO';
import { CONTACT_CONFIG } from '../data/services';
import { useLanguage } from '../hooks/useLanguage';
import { buildWhatsAppUrl } from '../services/enquiryService';

export const ContactPage: React.FC = () => {
  const { t } = useLanguage();
  const whatsappHref = buildWhatsAppUrl(t.common.whatsappPrefill);

  return (
    <>
      <SEO title={t.meta.contactTitle} description={t.meta.contactDescription} />

      <section className="gold-soft-gradient border-b border-gold-200/80">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8 space-y-3">
          <span className="inline-block rounded-full bg-white px-3.5 py-1 text-xs font-bold text-gold-800 border border-gold-300 shadow-sm">
            {t.contactPage.badge}
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-charcoal">
            {t.contactPage.title}
          </h1>
          <p className="max-w-2xl text-sm sm:text-base text-charcoal-muted leading-relaxed">
            {t.contactPage.subtitle}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Phone Call */}
          <div className="rounded-2xl bg-white p-6 sm:p-8 border border-gold-200 shadow-card flex flex-col justify-between gap-5">
            <div className="space-y-3">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-forest text-white">
                <Phone className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="text-xl font-extrabold text-charcoal">
                {t.contactPage.phoneCardTitle}
              </h2>
              <p className="text-sm text-charcoal-muted leading-relaxed">
                {t.contactPage.phoneCardDesc}
              </p>
              <p className="text-2xl font-extrabold tracking-wide text-charcoal">
                {CONTACT_CONFIG.phoneDisplay}
              </p>
              <p className="text-sm font-semibold text-charcoal-muted">
                {t.common.altCallLabel}
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-2.5">
              <a
                href={`tel:${CONTACT_CONFIG.phoneRaw}`}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-forest px-5 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-forest-light"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>{t.contactPage.phoneAction}</span>
              </a>
              <a
                href={`tel:${CONTACT_CONFIG.altPhoneRaw}`}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-gold-400 bg-gold-50 px-5 py-3.5 text-sm font-bold text-charcoal shadow-sm transition hover:bg-gold-100"
              >
                <Phone className="h-4 w-4 text-gold-700" aria-hidden="true" />
                <span>{t.contactPage.altPhoneAction}</span>
              </a>
            </div>
          </div>

          {/* WhatsApp */}
          <div className="rounded-2xl bg-white p-6 sm:p-8 border border-gold-200 shadow-card flex flex-col justify-between gap-5">
            <div className="space-y-3">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-forest-soft text-forest border border-forest/20">
                <MessageCircle className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="text-xl font-extrabold text-charcoal">
                {t.contactPage.whatsappCardTitle}
              </h2>
              <p className="text-sm text-charcoal-muted leading-relaxed">
                {t.contactPage.whatsappCardDesc}
              </p>
              <p className="text-2xl font-extrabold tracking-wide text-charcoal">
                {CONTACT_CONFIG.whatsappDisplay}
              </p>
            </div>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gold-500 px-5 py-3.5 text-sm font-bold text-charcoal shadow-sm transition hover:bg-gold-400"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>{t.contactPage.whatsappAction}</span>
            </a>
          </div>

          {/* Office Location */}
          <div className="rounded-2xl bg-white p-6 sm:p-8 border border-gold-200 shadow-card space-y-3">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gold-100 text-gold-800 border border-gold-300">
              <MapPin className="h-6 w-6" aria-hidden="true" />
            </div>
            <h2 className="text-xl font-extrabold text-charcoal">
              {t.contactPage.officeCardTitle}
            </h2>
            <p className="text-sm text-charcoal-muted">{t.contactPage.officeCardDesc}</p>
            <p className="text-base font-bold text-charcoal">{t.contactPage.officeLocationName}</p>
            <p className="text-sm text-charcoal-muted">{t.common.managerRole}</p>
            <p className="rounded-xl bg-cream p-3.5 text-xs text-charcoal-muted border border-gold-200/70">
              {t.contactPage.officeScopeNote}
            </p>
          </div>

          {/* Enquiry Card */}
          <div className="rounded-2xl bg-white p-6 sm:p-8 border border-gold-200 shadow-card flex flex-col justify-between gap-5">
            <div className="space-y-3">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gold-500 text-charcoal">
                <Send className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="text-xl font-extrabold text-charcoal">
                {t.contactPage.enquiryCardTitle}
              </h2>
              <p className="text-sm text-charcoal-muted leading-relaxed">
                {t.contactPage.enquiryCardDesc}
              </p>
            </div>
            <Link
              to="/enquiry"
              className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-gold-500 bg-gold-50 px-5 py-3.5 text-sm font-bold text-charcoal transition hover:bg-gold-100"
            >
              <span>{t.contactPage.enquiryCardAction}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="rounded-2xl border border-gold-300 bg-gold-50/80 p-5 flex items-start gap-3">
          <Info className="h-5 w-5 text-gold-700 shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-xs sm:text-sm text-charcoal-muted">{t.contactPage.hoursNotice}</p>
        </div>
      </section>
    </>
  );
};
