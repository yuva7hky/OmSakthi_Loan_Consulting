import React, { useState } from 'react';
import { Info } from 'lucide-react';
import { SEO } from '../components/SEO';
import { ServiceCard } from '../components/ServiceCard';
import { SERVICES } from '../data/services';
import { useLanguage } from '../hooks/useLanguage';
import { ServiceDefinition } from '../types';

type FilterCategory = 'all' | ServiceDefinition['category'];

export const ServicesPage: React.FC = () => {
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<FilterCategory>('all');

  const categories: { id: FilterCategory; label: string }[] = [
    { id: 'all', label: t.servicesPage.filterAll },
    { id: 'housing', label: t.servicesPage.filterHousing },
    { id: 'property', label: t.servicesPage.filterProperty },
    { id: 'other', label: t.servicesPage.filterOther },
    { id: 'advisory', label: t.servicesPage.filterAdvisory },
  ];

  const visibleServices =
    selectedCategory === 'all'
      ? SERVICES
      : SERVICES.filter((service) => service.category === selectedCategory);

  return (
    <>
      <SEO title={t.meta.servicesTitle} description={t.meta.servicesDescription} />

      <section className="gold-soft-gradient border-b border-gold-200/80">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8 space-y-4">
          <span className="inline-block rounded-full bg-white px-3.5 py-1 text-xs font-bold text-gold-800 border border-gold-300 shadow-sm">
            {t.servicesPage.badge}
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-charcoal">
            {t.servicesPage.title}
          </h1>
          <p className="max-w-3xl text-sm sm:text-base text-charcoal-muted leading-relaxed">
            {t.servicesPage.subtitle}
          </p>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2 pt-2" role="tablist" aria-label={t.servicesPage.title}>
            {categories.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`rounded-full px-4 py-2 text-xs sm:text-sm font-bold transition ${
                    active
                      ? 'bg-forest text-white shadow-sm'
                      : 'bg-white text-charcoal border border-gold-300 hover:bg-gold-50'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleServices.map((service, index) => (
            <ServiceCard key={service.id} service={service} priorityImage={index < 3} />
          ))}
        </div>

        <div className="mt-12 rounded-2xl border border-gold-300 bg-gold-50/80 p-5 sm:p-6 flex items-start gap-3.5">
          <Info className="h-5 w-5 text-gold-700 shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-1">
            <h2 className="text-sm font-bold text-charcoal">{t.servicesPage.scopeNoticeTitle}</h2>
            <p className="text-xs sm:text-sm text-charcoal-muted leading-relaxed">
              {t.servicesPage.scopeNoticeBody}
            </p>
          </div>
        </div>
      </section>
    </>
  );
};
