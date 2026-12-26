import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Briefcase } from 'lucide-react';
import { SEO } from '../components/SEO';
import { useLanguage } from '../hooks/useLanguage';

export const NotFoundPage: React.FC = () => {
  const { t } = useLanguage();

  return (
    <>
      <SEO title={t.meta.notFoundTitle} description={t.meta.notFoundDescription} />
      <section className="mx-auto max-w-2xl px-4 py-20 text-center space-y-6">
        <p className="text-6xl font-extrabold text-gold-500">{t.notFound.code}</p>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-charcoal">{t.notFound.title}</h1>
        <p className="text-sm sm:text-base text-charcoal-muted">{t.notFound.description}</p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-xl bg-gold-500 px-5 py-3 text-sm font-bold text-charcoal shadow-sm transition hover:bg-gold-400"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{t.notFound.homeButton}</span>
          </Link>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 rounded-xl border border-gold-300 bg-white px-5 py-3 text-sm font-bold text-charcoal transition hover:bg-gold-50"
          >
            <Briefcase className="h-4 w-4" aria-hidden="true" />
            <span>{t.notFound.servicesButton}</span>
          </Link>
        </div>
      </section>
    </>
  );
};
