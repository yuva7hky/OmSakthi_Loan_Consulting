import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { ServiceDefinition } from '../types';

interface ServiceCardProps {
  service: ServiceDefinition;
  priorityImage?: boolean;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ service, priorityImage = false }) => {
  const { t } = useLanguage();
  const copy = t.services[service.id];

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl bg-white border border-gold-200/80 shadow-card transition duration-200 hover:-translate-y-0.5 hover:shadow-card-hover">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-gold-100">
        <img
          src={service.image}
          alt={copy.imageAlt}
          loading={priorityImage ? 'eager' : 'lazy'}
          decoding="async"
          width={960}
          height={720}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
        />
        <span className="absolute top-3 left-3 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-gold-800 shadow-sm border border-gold-200">
          {copy.shortTag}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div className="space-y-2">
          <h3 className="text-lg font-bold text-charcoal leading-snug">{copy.title}</h3>
          <p className="text-sm text-charcoal-muted leading-relaxed">{copy.description}</p>
          <p className="text-xs text-charcoal-light leading-relaxed pt-1 border-t border-gold-100">
            {copy.guidanceNote}
          </p>
        </div>

        <div className="pt-4 mt-4">
          <Link
            to={`/enquiry?service=${service.id}`}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gold-500 px-4 py-2.5 text-sm font-bold text-charcoal shadow-sm transition hover:bg-gold-400 active:scale-[0.99]"
          >
            <span>{t.servicesPage.enquireButton}</span>
            <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
};
