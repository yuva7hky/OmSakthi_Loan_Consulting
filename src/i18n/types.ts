import { ServiceId } from '../types';

export interface ServiceTranslation {
  title: string;
  shortTag: string;
  description: string;
  guidanceNote: string;
  imageAlt: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface TranslationDictionary {
  meta: {
    siteName: string;
    homeTitle: string;
    homeDescription: string;
    servicesTitle: string;
    servicesDescription: string;
    managerTitle: string;
    managerDescription: string;
    contactTitle: string;
    contactDescription: string;
    enquiryTitle: string;
    enquiryDescription: string;
    notFoundTitle: string;
    notFoundDescription: string;
  };
  common: {
    brandName: string;
    brandTagline: string;
    locationShort: string;
    managerName: string;
    managerRole: string;
    callLabel: string;
    altCallLabel: string;
    callNow: string;
    whatsappLabel: string;
    whatsappShort: string;
    whatsappPrefill: string;
    enquiryCta: string;
    exploreServices: string;
    enquireNow: string;
    learnMore: string;
    backToHome: string;
    skipToContent: string;
    languageName: string;
    disclaimerShort: string;
  };
  intro: {
    ariaLabel: string;
    skipButton: string;
    muteButton: string;
    unmuteButton: string;
    replayLabel: string;
    subtitle: string;
    fallbackHeadline: string;
    fallbackAction: string;
  };
  nav: {
    openMenu: string;
    closeMenu: string;
    menuTitle: string;
    home: string;
    services: string;
    manager: string;
    contact: string;
    enquiry: string;
    languageToggleAria: string;
    bottomNavAria: string;
    mobileCallHint: string;
  };
  home: {
    badge: string;
    heroHeadline: string;
    heroSupporting: string;
    heroPrimaryCta: string;
    heroSecondaryCta: string;
    heroDirectHelp: string;
    trustHighlights: {
      title: string;
      detail: string;
    }[];
    featuredTitle: string;
    featuredSubtitle: string;
    viewAllServices: string;
    cibilBadge: string;
    cibilHeadline: string;
    cibilSupporting: string;
    cibilPoints: string[];
    cibilCta: string;
    processTitle: string;
    processSubtitle: string;
    processSteps: {
      step: string;
      title: string;
      description: string;
    }[];
    managerPreviewLabel: string;
    managerPreviewTitle: string;
    managerPreviewCopy: string;
    managerPreviewCta: string;
    officeLabel: string;
    officeTitle: string;
    officeAddress: string;
    officeCopy: string;
    officeDirectionNote: string;
    faqTitle: string;
    faqSubtitle: string;
    faqs: FAQItem[];
    finalCtaTitle: string;
    finalCtaCopy: string;
  };
  servicesPage: {
    badge: string;
    title: string;
    subtitle: string;
    filterAll: string;
    filterHousing: string;
    filterProperty: string;
    filterOther: string;
    filterAdvisory: string;
    enquireButton: string;
    scopeNoticeTitle: string;
    scopeNoticeBody: string;
  };
  services: Record<ServiceId, ServiceTranslation>;
  managerPage: {
    badge: string;
    title: string;
    roleLine: string;
    officeLine: string;
    introHeading: string;
    introParagraphs: string[];
    focusHeading: string;
    focusItems: {
      title: string;
      description: string;
    }[];
    noteText: string;
  };
  contactPage: {
    badge: string;
    title: string;
    subtitle: string;
    phoneCardTitle: string;
    phoneCardDesc: string;
    phoneAction: string;
    altPhoneAction: string;
    whatsappCardTitle: string;
    whatsappCardDesc: string;
    whatsappAction: string;
    officeCardTitle: string;
    officeCardDesc: string;
    officeLocationName: string;
    officeScopeNote: string;
    enquiryCardTitle: string;
    enquiryCardDesc: string;
    enquiryCardAction: string;
    hoursNotice: string;
  };
  enquiryPage: {
    badge: string;
    title: string;
    subtitle: string;
    sideTitle: string;
    sideCopy: string;
    sideChecklist: string[];
    privacyNotice: string;
    form: {
      fullNameLabel: string;
      fullNamePlaceholder: string;
      mobileLabel: string;
      mobilePlaceholder: string;
      mobileHelp: string;
      districtLabel: string;
      districtPlaceholder: string;
      preferredLanguageLabel: string;
      languageEnglish: string;
      languageTamil: string;
      serviceLabel: string;
      servicePlaceholder: string;
      descriptionLabel: string;
      descriptionOptional: string;
      descriptionPlaceholder: string;
      contactMethodLabel: string;
      contactPhone: string;
      contactWhatsapp: string;
      submitButton: string;
      submittingButton: string;
      resetButton: string;
      errors: {
        fullNameRequired: string;
        fullNameMin: string;
        mobileRequired: string;
        mobileInvalid: string;
        districtRequired: string;
        serviceRequired: string;
      };
      status: {
        whatsappTitle: string;
        whatsappNotice: string;
        whatsappOpenButton: string;
        whatsappEditButton: string;
        apiSuccessTitle: string;
        apiSuccessNotice: string;
        apiErrorTitle: string;
        apiErrorNotice: string;
        apiFallbackButton: string;
      };
    };
  };
  footer: {
    aboutCopy: string;
    quickLinksTitle: string;
    servicesTitle: string;
    contactTitle: string;
    replayIntro: string;
    disclaimer: string;
    copyright: string;
  };
  notFound: {
    code: string;
    title: string;
    description: string;
    homeButton: string;
    servicesButton: string;
  };
}
