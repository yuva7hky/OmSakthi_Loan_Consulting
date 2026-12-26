import React from 'react';
import { NavLink } from 'react-router-dom';
import { Briefcase, Home, UserCheck } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';

export const BottomNavigation: React.FC = () => {
  const { t } = useLanguage();

  const items = [
    { to: '/', label: t.nav.home, icon: Home, end: true },
    { to: '/services', label: t.nav.services, icon: Briefcase, end: false },
    { to: '/manager', label: t.nav.manager, icon: UserCheck, end: false },
  ];

  return (
    <nav
      aria-label={t.nav.bottomNavAria}
      className="fixed bottom-0 inset-x-0 z-40 gold-gradient border-t border-gold-700/25 shadow-[0_-4px_18px_rgba(36,36,36,0.12)]"
      style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
    >
      <div className="mx-auto grid max-w-3xl grid-cols-3 items-stretch">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `flex min-h-[58px] flex-col items-center justify-center gap-0.5 px-2 py-1.5 text-xs sm:text-sm font-bold transition ${
                  isActive
                    ? 'bg-charcoal/10 text-charcoal'
                    : 'text-charcoal/80 hover:bg-white/25 hover:text-charcoal'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span
                    className={`inline-flex items-center justify-center rounded-full px-3 py-0.5 transition ${
                      isActive ? 'bg-white text-forest shadow-sm' : ''
                    }`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="truncate max-w-full leading-tight">{item.label}</span>
                </>
              )}
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
};
