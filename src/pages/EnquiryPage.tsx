import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { CheckCircle2, MessageCircle, Phone, ShieldAlert } from 'lucide-react';
import { EnquiryForm } from '../components/EnquiryForm';
import { SEO } from '../components/SEO';
import { CONTACT_CONFIG, SERVICES } from '../data/services';
import { useLanguage } from '../hooks/useLanguage';
import { buildWhatsAppUrl } from '../services/enquiryService';
import { ServiceId } from '../types';

function isValidServiceId(value: string | null): value is ServiceId {
  return Boolean(value && SERVICES.some((service) => service.id === value));
}

export const EnquiryPage: React.FC = () => {
  const { t } = useLanguage();
  const [searchParams] = useSearchParams();
  const serviceParam = searchParams.get('service');
  const preselectedService = isValidServiceId(serviceParam) ? serviceParam : undefined;
  const whatsappHref = buildWhatsAppUrl(t.common.whatsappPrefill);

  return (
    <>
      <SEO title={t.meta.enquiryTitle} description={t.meta.enquiryDescription} />

      <section className="gold-soft-gradient border-b border-gold-200/80">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8 space-y-3">
          <span className="inline-block rounded-full bg-white px-3.5 py-1 text-xs font-bold text-gold-800 border border-gold-300 shadow-sm">
            {t.enquiryPage.badge}
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-charcoal">
            {t.enquiryPage.title}
          </h1>
          <p className="max-w-2xl text-sm sm:text-base text-charcoal-muted leading-relaxed">
            {t.enquiryPage.subtitle}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          <div className="lg:col-span-8">
            <EnquiryForm preselectedService={preselectedService} />
          </div>

          <aside className="lg:col-span-4 space-y-5">
            <div className="rounded-2xl bg-white p-6 border border-gold-200 shadow-card space-y-4">
              <h2 className="text-lg font-extrabold text-charcoal">{t.enquiryPage.sideTitle}</h2>
              <p className="text-sm text-charcoal-muted leading-relaxed">
                {t.enquiryPage.sideCopy}
              </p>
              <ul className="space-y-2.5">
                {t.enquiryPage.sideChecklist.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-charcoal">
                    <CheckCircle2 className="h-4 w-4 text-forest shrink-0 mt-1" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="border-t border-gold-100 pt-4 space-y-2.5">
                <a
                  href={`tel:${CONTACT_CONFIG.phoneRaw}`}
                  className="flex items-center justify-center gap-2 rounded-xl bg-forest px-4 py-3 text-sm font-bold text-white transition hover:bg-forest-light"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>{t.common.callLabel}</span>
                </a>
                <a
                  href={`tel:${CONTACT_CONFIG.altPhoneRaw}`}
                  className="flex items-center justify-center gap-2 rounded-xl border border-gold-400 bg-gold-50 px-4 py-3 text-sm font-bold text-charcoal transition hover:bg-gold-100"
                >
                  <Phone className="h-4 w-4 text-gold-700" aria-hidden="true" />
                  <span>{t.common.altCallLabel}</span>
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl border border-forest/30 bg-forest-soft px-4 py-3 text-sm font-bold text-forest transition hover:bg-forest/10"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>{t.common.whatsappLabel}</span>
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-gold-300 bg-gold-50 p-5 flex items-start gap-3">
              <ShieldAlert className="h-5 w-5 text-gold-700 shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-xs text-charcoal-muted leading-relaxed">
                {t.enquiryPage.privacyNotice}
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
};
