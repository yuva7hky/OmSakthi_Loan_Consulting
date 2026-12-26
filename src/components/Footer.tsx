import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, MessageCircle, Phone, PlayCircle } from 'lucide-react';
import { CONTACT_CONFIG, SERVICES } from '../data/services';
import { useLanguage } from '../hooks/useLanguage';
import { buildWhatsAppUrl } from '../services/enquiryService';

interface FooterProps {
  onReplayIntro: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onReplayIntro }) => {
  const { t } = useLanguage();
  const whatsappHref = buildWhatsAppUrl(t.common.whatsappPrefill);
  const featuredServices = SERVICES.slice(0, 5);

  return (
    <footer className="border-t border-gold-300/70 bg-[#201D17] text-[#F5EFE0] pb-24">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <div className="inline-flex items-center gap-3 rounded-xl bg-white p-2 shadow-sm">
              <img
                src={CONTACT_CONFIG.logoPath}
                alt={t.common.brandName}
                className="h-11 w-auto object-contain"
              />
            </div>
            <p className="text-sm text-[#DDD3BE] leading-relaxed">{t.footer.aboutCopy}</p>
            <button
              type="button"
              onClick={onReplayIntro}
              className="inline-flex items-center gap-2 rounded-full border border-gold-400/50 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-gold-300 transition hover:bg-white/10"
            >
              <PlayCircle className="h-4 w-4" aria-hidden="true" />
              <span>{t.footer.replayIntro}</span>
            </button>
          </div>

          {/* Quick Links */}
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-gold-400 mb-4">
              {t.footer.quickLinksTitle}
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-[#EAE1CD] hover:text-gold-300 transition">
                  {t.nav.home}
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-[#EAE1CD] hover:text-gold-300 transition">
                  {t.nav.services}
                </Link>
              </li>
              <li>
                <Link to="/manager" className="text-[#EAE1CD] hover:text-gold-300 transition">
                  {t.nav.manager}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-[#EAE1CD] hover:text-gold-300 transition">
                  {t.nav.contact}
                </Link>
              </li>
              <li>
                <Link to="/enquiry" className="text-[#EAE1CD] hover:text-gold-300 transition">
                  {t.nav.enquiry}
                </Link>
              </li>
            </ul>
          </div>

          {/* Featured Services */}
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-gold-400 mb-4">
              {t.footer.servicesTitle}
            </h2>
            <ul className="space-y-2.5 text-sm">
              {featuredServices.map((srv) => (
                <li key={srv.id}>
                  <Link
                    to={`/enquiry?service=${srv.id}`}
                    className="text-[#EAE1CD] hover:text-gold-300 transition"
                  >
                    {t.services[srv.id].title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-3">
            <h2 className="text-sm font-bold uppercase tracking-wider text-gold-400 mb-4">
              {t.footer.contactTitle}
            </h2>
            <p className="text-sm font-semibold text-white">{t.common.managerName}</p>
            <p className="text-xs text-[#D5CBB5]">{t.common.managerRole}</p>

            <div className="space-y-2 pt-1 text-sm">
              <a
                href={`tel:${CONTACT_CONFIG.phoneRaw}`}
                className="flex items-center gap-2.5 text-[#EAE1CD] hover:text-gold-300 transition"
              >
                <Phone className="h-4 w-4 text-gold-400 shrink-0" aria-hidden="true" />
                <span>{CONTACT_CONFIG.phoneDisplay}</span>
              </a>
              <a
                href={`tel:${CONTACT_CONFIG.altPhoneRaw}`}
                className="flex items-center gap-2.5 text-[#EAE1CD] hover:text-gold-300 transition"
              >
                <Phone className="h-4 w-4 text-gold-400 shrink-0" aria-hidden="true" />
                <span>{t.common.altCallLabel}</span>
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-[#EAE1CD] hover:text-gold-300 transition"
              >
                <MessageCircle className="h-4 w-4 text-gold-400 shrink-0" aria-hidden="true" />
                <span>{CONTACT_CONFIG.whatsappDisplay}</span>
              </a>
              <div className="flex items-start gap-2.5 text-[#D5CBB5]">
                <MapPin className="h-4 w-4 text-gold-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{t.common.locationShort}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 space-y-3 text-xs text-[#B9AF99]">
          <p className="leading-relaxed">{t.footer.disclaimer}</p>
          <p>
            © {new Date().getFullYear()} {t.footer.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
};
