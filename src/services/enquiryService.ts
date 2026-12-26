import { CONTACT_CONFIG } from '../data/services';
import { TAMIL_NADU_DISTRICTS } from '../data/districts';
import { EnquiryPayload, EnquirySubmissionResult, Language } from '../types';

/**
 * Builds a clean, URL-encoded WhatsApp link with a prefilled enquiry message.
 * Uses the verified WhatsApp number 919488849029 (94888 49029).
 */
export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${CONTACT_CONFIG.whatsappNumber}?text=${encoded}`;
}

export function formatEnquiryWhatsAppMessage(
  payload: EnquiryPayload,
  serviceTitle: string,
  uiLanguage: Language,
): string {
  const districtObj = TAMIL_NADU_DISTRICTS.find((d) => d.value === payload.district);
  const districtLabel = districtObj
    ? uiLanguage === 'ta'
      ? districtObj.ta
      : districtObj.en
    : payload.district;

  const preferredLangLabel =
    payload.preferredLanguage === 'ta'
      ? uiLanguage === 'ta'
        ? 'தமிழ்'
        : 'Tamil'
      : uiLanguage === 'ta'
        ? 'ஆங்கிலம்'
        : 'English';

  const contactMethodLabel =
    payload.preferredContactMethod === 'whatsapp'
      ? 'WhatsApp'
      : uiLanguage === 'ta'
        ? 'தொலைபேசி அழைப்பு'
        : 'Phone Call';

  const descriptionText = payload.requirementDescription.trim();

  if (uiLanguage === 'ta') {
    const lines = [
      'வணக்கம் OM SAKTHI LOAN CONSULTING,',
      'புதிய ஆலோசனை விசாரணை விவரங்கள்:',
      `• பெயர்: ${payload.fullName.trim()}`,
      `• கைபேசி எண்: ${payload.mobileNumber.trim()}`,
      `• மாவட்டம்: ${districtLabel}`,
      `• விருப்ப மொழி: ${preferredLangLabel}`,
      `• தேவையான சேவை: ${serviceTitle}`,
      `• தொடர்பு கொள்ள விருப்பமான முறை: ${contactMethodLabel}`,
    ];
    if (descriptionText) {
      lines.push(`• தேவை விவரம்: ${descriptionText}`);
    }
    return lines.join('\n');
  }

  const lines = [
    'Hello OM SAKTHI LOAN CONSULTING,',
    'New consultation enquiry details:',
    `• Name: ${payload.fullName.trim()}`,
    `• Mobile: ${payload.mobileNumber.trim()}`,
    `• District: ${districtLabel}`,
    `• Preferred Language: ${preferredLangLabel}`,
    `• Service Required: ${serviceTitle}`,
    `• Preferred Contact Method: ${contactMethodLabel}`,
  ];
  if (descriptionText) {
    lines.push(`• Requirement Details: ${descriptionText}`);
  }
  return lines.join('\n');
}

/**
 * Modular enquiry submission handler.
 * If VITE_ENQUIRY_API_URL is configured at build time, posts JSON to that endpoint.
 * Otherwise prepares the transparent WhatsApp fallback using +91 94888 49029.
 */
export async function submitEnquiry(
  payload: EnquiryPayload,
  serviceTitle: string,
  uiLanguage: Language,
): Promise<EnquirySubmissionResult> {
  const apiEndpoint = import.meta.env.VITE_ENQUIRY_API_URL?.trim();

  if (apiEndpoint) {
    try {
      const response = await fetch(apiEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...payload,
          submittedAt: new Date().toISOString(),
        }),
      });

      if (!response.ok) {
        return {
          success: false,
          mode: 'api',
          messageKey: 'apiError',
          errorDetail: `HTTP ${response.status}`,
        };
      }

      return {
        success: true,
        mode: 'api',
        messageKey: 'apiSuccess',
      };
    } catch (error) {
      return {
        success: false,
        mode: 'api',
        messageKey: 'apiError',
        errorDetail: error instanceof Error ? error.message : 'Network error',
      };
    }
  }

  const message = formatEnquiryWhatsAppMessage(payload, serviceTitle, uiLanguage);
  const whatsappUrl = buildWhatsAppUrl(message);

  return {
    success: true,
    mode: 'whatsapp',
    whatsappUrl,
    messageKey: 'whatsappReady',
  };
}
