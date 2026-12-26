export type Language = 'en' | 'ta';

export type ServiceId =
  | 'home-construction'
  | 'new-home-purchase'
  | 'existing-home-purchase'
  | 'land-purchase'
  | 'home-mortgage'
  | 'loan-against-property'
  | 'home-renovation'
  | 'vehicle-loans'
  | 'personal-loans'
  | 'civil-consultation';

export interface ServiceDefinition {
  id: ServiceId;
  image: string;
  featured: boolean;
  category: 'housing' | 'property' | 'other' | 'advisory';
}

export interface TamilNaduDistrict {
  value: string;
  en: string;
  ta: string;
}

export type PreferredContactMethod = 'phone' | 'whatsapp';

export interface EnquiryPayload {
  fullName: string;
  mobileNumber: string;
  district: string;
  preferredLanguage: Language;
  serviceRequired: ServiceId;
  requirementDescription: string;
  preferredContactMethod: PreferredContactMethod;
}

export interface EnquirySubmissionResult {
  success: boolean;
  mode: 'api' | 'whatsapp';
  whatsappUrl?: string;
  messageKey: 'apiSuccess' | 'whatsappReady' | 'apiError';
  errorDetail?: string;
}
