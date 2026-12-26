import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { SEO } from '../components/SEO';
import { ServiceCard } from '../components/ServiceCard';
import { CONTACT_CONFIG, SERVICES } from '../data/services';
import { useLanguage } from '../hooks/useLanguage';
import { buildWhatsAppUrl } from '../services/enquiryService';

export const HomePage: React.FC = () => {
  const { t } = useLanguage();
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const featuredServices = SERVICES.filter((service) => service.featured);
  const whatsappHref = buildWhatsAppUrl(t.common.whatsappPrefill);

  return (
    <>
      <SEO title={t.meta.homeTitle} description={t.meta.homeDescription} />

      {/* 1. Responsive Hero Section */}
      <section className="relative overflow-hidden gold-soft-gradient border-b border-gold-200/80">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-gold-300/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-gold-400/20 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-6 animate-fade-in-up">
              <div className="inline-flex items-center gap-2 rounded-full border border-gold-400/60 bg-white px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-gold-800 shadow-sm">
                <MapPin className="h-3.5 w-3.5 text-gold-600 shrink-0" aria-hidden="true" />
                <span>{t.home.badge}</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-charcoal leading-[1.15]">
                {t.home.heroHeadline}
              </h1>

              <p className="max-w-2xl text-base sm:text-lg text-charcoal-muted leading-relaxed">
                {t.home.heroSupporting}
              </p>

              {/* Primary & Secondary CTAs */}
              <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-1">
                <Link
                  to="/services"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gold-500 px-6 py-3.5 text-base font-bold text-charcoal shadow-md transition hover:bg-gold-400 active:scale-[0.99]"
                >
                  <span>{t.home.heroPrimaryCta}</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>

                <Link
                  to="/enquiry"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-forest bg-white px-6 py-3.5 text-base font-bold text-forest shadow-sm transition hover:bg-forest-soft active:scale-[0.99]"
                >
                  <span>{t.home.heroSecondaryCta}</span>
                </Link>
              </div>

              {/* Direct Call & WhatsApp Options */}
              <div className="pt-2 space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-charcoal-light">
                  {t.home.heroDirectHelp}
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={`tel:${CONTACT_CONFIG.phoneRaw}`}
                    className="inline-flex items-center gap-2 rounded-full bg-forest px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-forest-light"
                  >
                    <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{CONTACT_CONFIG.phoneDisplay}</span>
                  </a>

                  <a
                    href={`tel:${CONTACT_CONFIG.altPhoneRaw}`}
                    className="inline-flex items-center gap-2 rounded-full border border-gold-400 bg-white px-4 py-2.5 text-sm font-semibold text-charcoal shadow-sm transition hover:bg-gold-50"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-gold-700" aria-hidden="true" />
                    <span>{t.common.altCallLabel}</span>
                  </a>

                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-forest/30 bg-white px-4 py-2.5 text-sm font-semibold text-forest shadow-sm transition hover:bg-forest-soft"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>
                      {t.common.whatsappShort}: {CONTACT_CONFIG.whatsappDisplay}
                    </span>
                  </a>
                </div>
              </div>
            </div>

            {/* Brand Showcase Card */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-white p-6 sm:p-8 shadow-card border border-gold-200/90 text-center space-y-5">
                <div className="mx-auto inline-flex items-center justify-center rounded-2xl bg-cream p-4 border border-gold-200/80">
                  <img
                    src={CONTACT_CONFIG.logoPath}
                    alt={`${t.common.brandName} emblem`}
                    width={1350}
                    height={1165}
                    className="h-28 sm:h-36 w-auto object-contain"
                  />
                </div>
                <div className="space-y-1.5">
                  <h2 className="text-xl font-extrabold tracking-wide text-charcoal">
                    {t.common.brandName}
                  </h2>
                  <p className="text-sm font-semibold text-gold-700">{t.common.brandTagline}</p>
                  <p className="text-xs text-charcoal-muted">
                    {t.common.managerRole} • {t.common.locationShort}
                  </p>
                </div>
                <p className="rounded-xl bg-gold-50 px-4 py-3 text-xs text-charcoal-muted leading-relaxed border border-gold-200/60">
                  {t.common.disclaimerShort}
                </p>
              </div>
            </div>
          </div>

          {/* Highlights Strip */}
          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
            {t.home.trustHighlights.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl bg-white/90 p-5 border border-gold-200/80 shadow-sm"
              >
                <h3 className="text-base font-bold text-charcoal mb-1.5">{item.title}</h3>
                <p className="text-sm text-charcoal-muted leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Featured Loan Services */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div className="space-y-2 max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-charcoal">
              {t.home.featuredTitle}
            </h2>
            <p className="text-sm sm:text-base text-charcoal-muted">{t.home.featuredSubtitle}</p>
          </div>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 self-start sm:self-auto rounded-full border border-gold-500 bg-white px-5 py-2.5 text-sm font-bold text-gold-800 shadow-sm transition hover:bg-gold-50"
          >
            <span>{t.home.viewAllServices}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredServices.map((service, index) => (
            <ServiceCard key={service.id} service={service} priorityImage={index < 3} />
          ))}
        </div>
      </section>

      {/* 3. Dedicated CIBIL-Related Consultation Section */}
      <section className="border-y border-gold-200 bg-gold-50/75">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-white p-6 sm:p-10 shadow-card border border-gold-200 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-forest-soft px-3.5 py-1 text-xs font-bold text-forest">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>{t.home.cibilBadge}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-charcoal">
                {t.home.cibilHeadline}
              </h2>
              <p className="text-sm sm:text-base text-charcoal-muted leading-relaxed">
                {t.home.cibilSupporting}
              </p>
              <ul className="space-y-2.5 pt-1">
                {t.home.cibilPoints.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-charcoal">
                    <CheckCircle2 className="h-5 w-5 text-forest shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 flex flex-col justify-center gap-3 rounded-2xl bg-cream p-6 border border-gold-200">
              <Link
                to="/enquiry?service=personal-loans"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gold-500 px-5 py-3.5 text-sm sm:text-base font-bold text-charcoal shadow-sm transition hover:bg-gold-400"
              >
                <span>{t.home.cibilCta}</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
              <a
                href={`tel:${CONTACT_CONFIG.phoneRaw}`}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-forest px-5 py-3 text-sm font-semibold text-white transition hover:bg-forest-light"
              >
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t.common.callLabel}</span>
              </a>
              <a
                href={`tel:${CONTACT_CONFIG.altPhoneRaw}`}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-gold-400 bg-white px-5 py-3 text-sm font-semibold text-charcoal transition hover:bg-gold-50"
              >
                <Phone className="h-4 w-4 shrink-0 text-gold-700" aria-hidden="true" />
                <span>{t.common.altCallLabel}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 4. How Consultation Works */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-charcoal">
            {t.home.processTitle}
          </h2>
          <p className="text-sm sm:text-base text-charcoal-muted">{t.home.processSubtitle}</p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {t.home.processSteps.map((step) => (
            <div
              key={step.step}
              className="rounded-2xl bg-white p-6 border border-gold-200 shadow-card space-y-3"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gold-500 text-sm font-extrabold text-charcoal">
                {step.step}
              </span>
              <h3 className="text-lg font-bold text-charcoal">{step.title}</h3>
              <p className="text-sm text-charcoal-muted leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Manager Introduction & 6. Neyveli Township Office */}
      <section className="border-y border-gold-200 bg-gold-50/60">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Manager Card */}
          <div className="rounded-2xl bg-white p-6 sm:p-8 border border-gold-200 shadow-card flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gold-100 border border-gold-300 text-gold-800">
                  <UserCheck className="h-8 w-8" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-gold-700">
                    {t.home.managerPreviewLabel}
                  </p>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-charcoal">
                    {t.home.managerPreviewTitle}
                  </h2>
                </div>
              </div>
              <p className="text-sm sm:text-base text-charcoal-muted leading-relaxed">
                {t.home.managerPreviewCopy}
              </p>
            </div>

            <div>
              <Link
                to="/manager"
                className="inline-flex items-center gap-2 rounded-xl border border-gold-500 bg-gold-50 px-5 py-2.5 text-sm font-bold text-gold-800 transition hover:bg-gold-100"
              >
                <span>{t.home.managerPreviewCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Office Card */}
          <div className="rounded-2xl bg-white p-6 sm:p-8 border border-gold-200 shadow-card flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-forest-soft border border-forest/20 text-forest">
                  <MapPin className="h-8 w-8" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-forest">
                    {t.home.officeLabel}
                  </p>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-charcoal">
                    {t.home.officeTitle}
                  </h2>
                </div>
              </div>
              <p className="text-sm font-semibold text-charcoal">{t.home.officeAddress}</p>
              <p className="text-sm text-charcoal-muted leading-relaxed">{t.home.officeCopy}</p>
              <p className="rounded-xl bg-cream p-3.5 text-xs text-charcoal-muted border border-gold-200/70">
                {t.home.officeDirectionNote}
              </p>
            </div>

            <div>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-forest px-5 py-2.5 text-sm font-bold text-white transition hover:bg-forest-light"
              >
                <span>{t.nav.contact}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 7. FAQ Section */}
      <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="text-center mb-8 space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-charcoal">{t.home.faqTitle}</h2>
          <p className="text-sm sm:text-base text-charcoal-muted">{t.home.faqSubtitle}</p>
        </div>

        <div className="space-y-3">
          {t.home.faqs.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div
                key={faq.question}
                className="rounded-2xl bg-white border border-gold-200 shadow-sm overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm sm:text-base font-bold text-charcoal hover:bg-gold-50/60 transition"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-gold-700 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-gold-100 px-5 py-4 text-sm text-charcoal-muted leading-relaxed">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 8. Final Contact CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
        <div className="gold-gradient rounded-3xl p-7 sm:p-10 shadow-card border border-gold-600/30 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-charcoal">
              {t.home.finalCtaTitle}
            </h2>
            <p className="text-sm sm:text-base font-medium text-charcoal/85">
              {t.home.finalCtaCopy}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
            <Link
              to="/enquiry"
              className="inline-flex flex-1 sm:flex-none items-center justify-center gap-2 rounded-xl bg-charcoal px-6 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-charcoal/90"
            >
              <span>{t.common.enquiryCta}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={`tel:${CONTACT_CONFIG.phoneRaw}`}
              className="inline-flex flex-1 sm:flex-none items-center justify-center gap-2 rounded-xl bg-white px-5 py-3.5 text-sm font-bold text-forest shadow-sm transition hover:bg-gold-50"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>{CONTACT_CONFIG.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
};
