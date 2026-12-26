import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Loader2,
  MessageCircle,
  Phone,
  RotateCcw,
  Send,
} from 'lucide-react';
import { TAMIL_NADU_DISTRICTS } from '../data/districts';
import { SERVICES } from '../data/services';
import { DICTIONARIES } from '../i18n';
import { useLanguage } from '../hooks/useLanguage';
import {
  buildWhatsAppUrl,
  formatEnquiryWhatsAppMessage,
  submitEnquiry,
} from '../services/enquiryService';
import {
  EnquirySubmissionResult,
  Language,
  PreferredContactMethod,
  ServiceId,
} from '../types';

interface EnquiryFormProps {
  preselectedService?: ServiceId;
}

interface FormErrors {
  fullName?: string;
  mobileNumber?: string;
  district?: string;
  serviceRequired?: string;
}

function normalizeIndianMobile(input: string): string {
  const digits = input.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return digits.slice(1);
  }
  return digits;
}

export const EnquiryForm: React.FC<EnquiryFormProps> = ({ preselectedService }) => {
  const { language, t } = useLanguage();
  const f = t.enquiryPage.form;

  const [fullName, setFullName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [district, setDistrict] = useState('');
  const [preferredLanguage, setPreferredLanguage] = useState<Language>(language);
  const [languageTouched, setLanguageTouched] = useState(false);
  const [serviceRequired, setServiceRequired] = useState<ServiceId | ''>(preselectedService ?? '');
  const [requirementDescription, setRequirementDescription] = useState('');
  const [preferredContactMethod, setPreferredContactMethod] =
    useState<PreferredContactMethod>('whatsapp');

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionResult, setSubmissionResult] = useState<EnquirySubmissionResult | null>(null);

  // Sync preferred language default to site language until user manually changes it
  useEffect(() => {
    if (!languageTouched) {
      setPreferredLanguage(language);
    }
  }, [language, languageTouched]);

  // Update selected service when navigating from a service card
  useEffect(() => {
    if (preselectedService) {
      setServiceRequired(preselectedService);
      setErrors((prev) => ({ ...prev, serviceRequired: undefined }));
    }
  }, [preselectedService]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    const trimmedName = fullName.trim();
    if (!trimmedName) {
      nextErrors.fullName = f.errors.fullNameRequired;
    } else if (trimmedName.length < 2) {
      nextErrors.fullName = f.errors.fullNameMin;
    }

    const normalizedMobile = normalizeIndianMobile(mobileNumber);
    if (!mobileNumber.trim()) {
      nextErrors.mobileNumber = f.errors.mobileRequired;
    } else if (!/^[6-9]\d{9}$/.test(normalizedMobile)) {
      nextErrors.mobileNumber = f.errors.mobileInvalid;
    }

    if (!district) {
      nextErrors.district = f.errors.districtRequired;
    }

    if (!serviceRequired) {
      nextErrors.serviceRequired = f.errors.serviceRequired;
    }

    return nextErrors;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const selectedServiceId = serviceRequired as ServiceId;
    const uiService = t.services[selectedServiceId];
    const preferredService = DICTIONARIES[preferredLanguage].services[selectedServiceId];
    const serviceDetails =
      preferredService.title !== uiService.title
        ? `${uiService.title} (${preferredService.title}) — ${uiService.description}`
        : `${uiService.title} — ${uiService.description}`;

    const normalizedMobile = normalizeIndianMobile(mobileNumber);
    const payload = {
      fullName: fullName.trim(),
      mobileNumber: normalizedMobile,
      district,
      preferredLanguage,
      serviceRequired: selectedServiceId,
      requirementDescription: requirementDescription.trim(),
      preferredContactMethod,
    };

    // If no backend endpoint is configured, open WhatsApp synchronously on click
    // so popup blockers do not prevent launching WhatsApp with the chosen service content.
    const apiEndpoint = import.meta.env.VITE_ENQUIRY_API_URL?.trim();
    if (!apiEndpoint) {
      const whatsappMessage = formatEnquiryWhatsAppMessage(payload, serviceDetails, language);
      const whatsappUrl = buildWhatsAppUrl(whatsappMessage);
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      setSubmissionResult({
        success: true,
        mode: 'whatsapp',
        whatsappUrl,
        messageKey: 'whatsappReady',
      });
      return;
    }

    setIsSubmitting(true);
    setSubmissionResult(null);

    try {
      const result = await submitEnquiry(payload, serviceDetails, language);
      setSubmissionResult(result);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFullName('');
    setMobileNumber('');
    setDistrict('');
    setPreferredLanguage(language);
    setLanguageTouched(false);
    setServiceRequired('');
    setRequirementDescription('');
    setPreferredContactMethod('whatsapp');
    setErrors({});
    setSubmissionResult(null);
  };

  const handleWhatsAppFallbackFromApiError = () => {
    if (!serviceRequired) return;
    const selectedServiceId = serviceRequired as ServiceId;
    const serviceTitle = t.services[selectedServiceId].title;
    const normalizedMobile = normalizeIndianMobile(mobileNumber);
    const message = formatEnquiryWhatsAppMessage(
      {
        fullName: fullName.trim(),
        mobileNumber: normalizedMobile,
        district,
        preferredLanguage,
        serviceRequired: selectedServiceId,
        requirementDescription: requirementDescription.trim(),
        preferredContactMethod,
      },
      serviceTitle,
      language,
    );
    const url = buildWhatsAppUrl(message);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="rounded-2xl bg-white p-5 sm:p-8 shadow-card border border-gold-200">
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        {/* 1. Full Name */}
        <div>
          <label
            htmlFor="enquiry-full-name"
            className="block text-sm font-semibold text-charcoal mb-1.5"
          >
            {f.fullNameLabel} <span className="text-red-600" aria-hidden="true">*</span>
          </label>
          <input
            id="enquiry-full-name"
            name="fullName"
            type="text"
            autoComplete="name"
            required
            value={fullName}
            onChange={(e) => {
              setFullName(e.target.value);
              if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
            }}
            placeholder={f.fullNamePlaceholder}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? 'error-full-name' : undefined}
            className={`w-full rounded-xl border px-4 py-3 text-base text-charcoal bg-cream/40 transition focus:bg-white focus:outline-none focus:ring-2 ${
              errors.fullName
                ? 'border-red-500 focus:ring-red-200'
                : 'border-gold-300 focus:border-gold-600 focus:ring-gold-200'
            }`}
          />
          {errors.fullName && (
            <p id="error-full-name" role="alert" className="mt-1.5 text-xs font-medium text-red-700">
              {errors.fullName}
            </p>
          )}
        </div>

        {/* 2. Mobile Number & 3. District */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label
              htmlFor="enquiry-mobile"
              className="block text-sm font-semibold text-charcoal mb-1.5"
            >
              {f.mobileLabel} <span className="text-red-600" aria-hidden="true">*</span>
            </label>
            <input
              id="enquiry-mobile"
              name="mobileNumber"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              required
              value={mobileNumber}
              onChange={(e) => {
                setMobileNumber(e.target.value);
                if (errors.mobileNumber) setErrors((prev) => ({ ...prev, mobileNumber: undefined }));
              }}
              placeholder={f.mobilePlaceholder}
              aria-invalid={Boolean(errors.mobileNumber)}
              aria-describedby={errors.mobileNumber ? 'error-mobile' : 'help-mobile'}
              className={`w-full rounded-xl border px-4 py-3 text-base text-charcoal bg-cream/40 transition focus:bg-white focus:outline-none focus:ring-2 ${
                errors.mobileNumber
                  ? 'border-red-500 focus:ring-red-200'
                  : 'border-gold-300 focus:border-gold-600 focus:ring-gold-200'
              }`}
            />
            {errors.mobileNumber ? (
              <p id="error-mobile" role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                {errors.mobileNumber}
              </p>
            ) : (
              <p id="help-mobile" className="mt-1 text-xs text-charcoal-light">
                {f.mobileHelp}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="enquiry-district"
              className="block text-sm font-semibold text-charcoal mb-1.5"
            >
              {f.districtLabel} <span className="text-red-600" aria-hidden="true">*</span>
            </label>
            <select
              id="enquiry-district"
              name="district"
              required
              value={district}
              onChange={(e) => {
                setDistrict(e.target.value);
                if (errors.district) setErrors((prev) => ({ ...prev, district: undefined }));
              }}
              aria-invalid={Boolean(errors.district)}
              aria-describedby={errors.district ? 'error-district' : undefined}
              className={`w-full rounded-xl border px-4 py-3 text-base text-charcoal bg-cream/40 transition focus:bg-white focus:outline-none focus:ring-2 ${
                errors.district
                  ? 'border-red-500 focus:ring-red-200'
                  : 'border-gold-300 focus:border-gold-600 focus:ring-gold-200'
              }`}
            >
              <option value="">{f.districtPlaceholder}</option>
              {TAMIL_NADU_DISTRICTS.map((item) => (
                <option key={item.value} value={item.value}>
                  {language === 'ta' ? item.ta : item.en}
                </option>
              ))}
            </select>
            {errors.district && (
              <p id="error-district" role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                {errors.district}
              </p>
            )}
          </div>
        </div>

        {/* 4. Preferred Language & 5. Service Required */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <span
              id="enquiry-lang-label"
              className="block text-sm font-semibold text-charcoal mb-1.5"
            >
              {f.preferredLanguageLabel}
            </span>
            <div
              role="radiogroup"
              aria-labelledby="enquiry-lang-label"
              className="grid grid-cols-2 gap-2.5"
            >
              <button
                type="button"
                role="radio"
                aria-checked={preferredLanguage === 'en'}
                onClick={() => {
                  setPreferredLanguage('en');
                  setLanguageTouched(true);
                }}
                className={`rounded-xl border px-3 py-3 text-sm font-semibold transition ${
                  preferredLanguage === 'en'
                    ? 'border-forest bg-forest-soft text-forest shadow-sm'
                    : 'border-gold-300 bg-cream/40 text-charcoal hover:bg-gold-50'
                }`}
              >
                {f.languageEnglish}
              </button>
              <button
                type="button"
                role="radio"
                aria-checked={preferredLanguage === 'ta'}
                onClick={() => {
                  setPreferredLanguage('ta');
                  setLanguageTouched(true);
                }}
                className={`rounded-xl border px-3 py-3 text-sm font-semibold transition ${
                  preferredLanguage === 'ta'
                    ? 'border-forest bg-forest-soft text-forest shadow-sm'
                    : 'border-gold-300 bg-cream/40 text-charcoal hover:bg-gold-50'
                }`}
              >
                {f.languageTamil}
              </button>
            </div>
          </div>

          <div>
            <label
              htmlFor="enquiry-service"
              className="block text-sm font-semibold text-charcoal mb-1.5"
            >
              {f.serviceLabel} <span className="text-red-600" aria-hidden="true">*</span>
            </label>
            <select
              id="enquiry-service"
              name="serviceRequired"
              required
              value={serviceRequired}
              onChange={(e) => {
                setServiceRequired(e.target.value as ServiceId | '');
                if (errors.serviceRequired) {
                  setErrors((prev) => ({ ...prev, serviceRequired: undefined }));
                }
              }}
              aria-invalid={Boolean(errors.serviceRequired)}
              aria-describedby={errors.serviceRequired ? 'error-service' : undefined}
              className={`w-full rounded-xl border px-4 py-3 text-base text-charcoal bg-cream/40 transition focus:bg-white focus:outline-none focus:ring-2 ${
                errors.serviceRequired
                  ? 'border-red-500 focus:ring-red-200'
                  : 'border-gold-300 focus:border-gold-600 focus:ring-gold-200'
              }`}
            >
              <option value="">{f.servicePlaceholder}</option>
              {SERVICES.map((srv) => (
                <option key={srv.id} value={srv.id}>
                  {t.services[srv.id].title}
                </option>
              ))}
            </select>
            {errors.serviceRequired && (
              <p id="error-service" role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                {errors.serviceRequired}
              </p>
            )}
          </div>
        </div>

        {/* 6. Brief Description of Requirement (Optional) */}
        <div>
          <label
            htmlFor="enquiry-description"
            className="block text-sm font-semibold text-charcoal mb-1.5"
          >
            {f.descriptionLabel}{' '}
            <span className="text-xs font-normal text-charcoal-light">
              {f.descriptionOptional}
            </span>
          </label>
          <textarea
            id="enquiry-description"
            name="requirementDescription"
            rows={4}
            maxLength={800}
            value={requirementDescription}
            onChange={(e) => setRequirementDescription(e.target.value)}
            placeholder={f.descriptionPlaceholder}
            className="w-full rounded-xl border border-gold-300 bg-cream/40 px-4 py-3 text-base text-charcoal transition focus:bg-white focus:border-gold-600 focus:outline-none focus:ring-2 focus:ring-gold-200"
          />
        </div>

        {/* 7. Preferred Contact Method */}
        <div>
          <span
            id="enquiry-contact-method-label"
            className="block text-sm font-semibold text-charcoal mb-1.5"
          >
            {f.contactMethodLabel}
          </span>
          <div
            role="radiogroup"
            aria-labelledby="enquiry-contact-method-label"
            className="grid grid-cols-1 sm:grid-cols-2 gap-3"
          >
            <button
              type="button"
              role="radio"
              aria-checked={preferredContactMethod === 'whatsapp'}
              onClick={() => setPreferredContactMethod('whatsapp')}
              className={`inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold transition ${
                preferredContactMethod === 'whatsapp'
                  ? 'border-forest bg-forest-soft text-forest shadow-sm'
                  : 'border-gold-300 bg-cream/40 text-charcoal hover:bg-gold-50'
              }`}
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{f.contactWhatsapp}</span>
            </button>

            <button
              type="button"
              role="radio"
              aria-checked={preferredContactMethod === 'phone'}
              onClick={() => setPreferredContactMethod('phone')}
              className={`inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold transition ${
                preferredContactMethod === 'phone'
                  ? 'border-forest bg-forest-soft text-forest shadow-sm'
                  : 'border-gold-300 bg-cream/40 text-charcoal hover:bg-gold-50'
              }`}
            >
              <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{f.contactPhone}</span>
            </button>
          </div>
        </div>

        {/* Submit & Clear */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gold-500 px-6 py-3.5 text-base font-bold text-charcoal shadow-md transition hover:bg-gold-400 active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                <span>{f.submittingButton}</span>
              </>
            ) : (
              <>
                <Send className="h-5 w-5" aria-hidden="true" />
                <span>{f.submitButton}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleReset}
            disabled={isSubmitting}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-gold-300 bg-white px-5 py-3.5 text-sm font-semibold text-charcoal-muted transition hover:bg-gold-50 hover:text-charcoal disabled:opacity-50"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>{f.resetButton}</span>
          </button>
        </div>
      </form>

      {/* Accessible Submission Result Feedback */}
      {submissionResult && (
        <div
          role="status"
          aria-live="polite"
          className={`mt-6 rounded-2xl border p-5 ${
            submissionResult.success
              ? 'border-forest/30 bg-forest-soft text-charcoal'
              : 'border-red-300 bg-red-50 text-charcoal'
          }`}
        >
          {submissionResult.mode === 'whatsapp' && submissionResult.whatsappUrl && (
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="h-6 w-6 text-forest shrink-0 mt-0.5" aria-hidden="true" />
                <div className="space-y-1">
                  <h3 className="text-base font-bold text-forest">{f.status.whatsappTitle}</h3>
                  <p className="text-sm text-charcoal leading-relaxed">
                    {f.status.whatsappNotice}
                  </p>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <a
                  href={submissionResult.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-forest px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-forest-light"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>{f.status.whatsappOpenButton}</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => setSubmissionResult(null)}
                  className="inline-flex items-center justify-center rounded-xl border border-forest/30 bg-white px-4 py-3 text-sm font-semibold text-forest transition hover:bg-gold-50"
                >
                  {f.status.whatsappEditButton}
                </button>
              </div>
            </div>
          )}

          {submissionResult.mode === 'api' && submissionResult.success && (
            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-6 w-6 text-forest shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-1">
                <h3 className="text-base font-bold text-forest">{f.status.apiSuccessTitle}</h3>
                <p className="text-sm text-charcoal leading-relaxed">
                  {f.status.apiSuccessNotice}
                </p>
              </div>
            </div>
          )}

          {submissionResult.mode === 'api' && !submissionResult.success && (
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <AlertCircle className="h-6 w-6 text-red-700 shrink-0 mt-0.5" aria-hidden="true" />
                <div className="space-y-1">
                  <h3 className="text-base font-bold text-red-800">{f.status.apiErrorTitle}</h3>
                  <p className="text-sm text-charcoal leading-relaxed">
                    {f.status.apiErrorNotice}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleWhatsAppFallbackFromApiError}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-forest px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-forest-light"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{f.status.apiFallbackButton}</span>
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
