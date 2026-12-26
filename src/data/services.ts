import { ServiceDefinition } from '../types';

export const SERVICES: ServiceDefinition[] = [
  {
    id: 'home-construction',
    image: '/assets/services/home-construction.webp',
    featured: true,
    category: 'housing',
  },
  {
    id: 'new-home-purchase',
    image: '/assets/services/new-home-purchase.webp',
    featured: true,
    category: 'housing',
  },
  {
    id: 'existing-home-purchase',
    image: '/assets/services/existing-home-purchase.webp',
    featured: true,
    category: 'housing',
  },
  {
    id: 'land-purchase',
    image: '/assets/services/land-purchase.webp',
    featured: true,
    category: 'property',
  },
  {
    id: 'home-mortgage',
    image: '/assets/services/home-mortgage.webp',
    featured: false,
    category: 'property',
  },
  {
    id: 'loan-against-property',
    image: '/assets/services/loan-against-property.webp',
    featured: true,
    category: 'property',
  },
  {
    id: 'home-renovation',
    image: '/assets/services/home-renovation.webp',
    featured: false,
    category: 'housing',
  },
  {
    id: 'vehicle-loans',
    image: '/assets/services/vehicle-loans.webp',
    featured: true,
    category: 'other',
  },
  {
    id: 'personal-loans',
    image: '/assets/services/personal-loans.webp',
    featured: false,
    category: 'other',
  },
  {
    id: 'civil-consultation',
    image: '/assets/services/civil-consultation.webp',
    featured: false,
    category: 'advisory',
  },
];

export const CONTACT_CONFIG = {
  brandName: 'OM SAKTHI LOAN CONSULTING',
  managerName: 'Mr. R. Rajesh',
  phoneRaw: '+916369897475',
  phoneDisplay: '63698 97475',
  altPhoneRaw: '+919442812481',
  altPhoneDisplay: '94428 12481',
  whatsappNumber: '919488849029',
  whatsappDisplay: '94888 49029',
  logoPath: '/assets/logo/OM_SAkTHI_LOGO.png',
  introVideoPath: '/assets/intro/OM_SAKTHI_INTRO.mp4',
} as const;
