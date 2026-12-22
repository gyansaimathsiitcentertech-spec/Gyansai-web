// Campaign attribution capture + env-var-driven GTM / GA4 / Google Ads tracking.
// Strictly non-PII: student names, phone numbers, and emails are never pushed to analytics.

export interface LeadAttribution {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
  gclid?: string;
  gbraid?: string;
  wbraid?: string;
  landing_page?: string;
}

export type AnalyticsEventName =
  | 'generate_lead'
  | 'admission_form_submit'
  | 'whatsapp_click'
  | 'phone_click'
  | 'demo_booking';

const ATTRIBUTION_KEY = 'gyansai_lead_attribution_v1';
const TRACKED_PARAMS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
  'gclid',
  'gbraid',
  'wbraid',
] as const;

const ALLOWED_EVENT_KEYS = new Set([
  'form_source',
  'class_level',
  'target_exam',
  'course_name',
  'cta_location',
  'page_path',
  'method',
  'lead_type',
]);

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
    __gyansaiAnalyticsInitialized?: boolean;
  }
}

function sanitizeValue(val: string | null | undefined, maxLen: number): string {
  if (!val) return '';
  return val
    .replace(/[\r\n\t]/g, ' ')
    .trim()
    .slice(0, maxLen);
}

export function captureCampaignAttribution(): void {
  if (typeof window === 'undefined') return;
  try {
    const params = new URLSearchParams(window.location.search);
    const existingRaw = window.sessionStorage.getItem(ATTRIBUTION_KEY);
    const stored: LeadAttribution = existingRaw ? (JSON.parse(existingRaw) as LeadAttribution) : {};
    let updated = false;

    for (const key of TRACKED_PARAMS) {
      const value = sanitizeValue(params.get(key), key.startsWith('utm_') ? 120 : 160);
      if (value) {
        stored[key] = value;
        updated = true;
      }
    }

    if (!stored.landing_page) {
      stored.landing_page = sanitizeValue(window.location.pathname || '/', 160);
      updated = true;
    }

    if (updated) {
      window.sessionStorage.setItem(ATTRIBUTION_KEY, JSON.stringify(stored));
    }
  } catch {
    // Ignore storage access errors in restricted browsing modes
  }
}

export function getLeadAttribution(): LeadAttribution {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.sessionStorage.getItem(ATTRIBUTION_KEY);
    if (!raw) return { landing_page: sanitizeValue(window.location.pathname || '/', 160) };
    const parsed = JSON.parse(raw) as LeadAttribution;
    const clean: LeadAttribution = {};
    for (const key of TRACKED_PARAMS) {
      const v = sanitizeValue(parsed[key], key.startsWith('utm_') ? 120 : 160);
      if (v) clean[key] = v;
    }
    const landing = sanitizeValue(parsed.landing_page || window.location.pathname || '/', 160);
    if (landing) clean.landing_page = landing;
    return clean;
  } catch {
    return {};
  }
}

function injectScript(id: string, src: string): void {
  if (document.getElementById(id)) return;
  const script = document.createElement('script');
  script.id = id;
  script.async = true;
  script.src = src;
  document.head.appendChild(script);
}

export function initAnalytics(): void {
  if (typeof window === 'undefined') return;
  captureCampaignAttribution();

  if (window.__gyansaiAnalyticsInitialized) return;
  window.__gyansaiAnalyticsInitialized = true;

  window.dataLayer = window.dataLayer || [];

  const gtmId = (import.meta.env.VITE_GTM_ID || '').trim();
  const ga4Id = (import.meta.env.VITE_GA4_MEASUREMENT_ID || '').trim();
  const adsId = (import.meta.env.VITE_GOOGLE_ADS_ID || '').trim();

  if (
    gtmId &&
    /^GTM-[A-Z0-9]+$/.test(gtmId) &&
    !document.querySelector('script[src*="googletagmanager.com/gtm.js"]')
  ) {
    window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
    injectScript('gyansai-gtm', `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmId)}`);
  }

  const validGa4 = ga4Id && /^G-[A-Z0-9]+$/.test(ga4Id) ? ga4Id : '';
  const validAds = adsId && /^AW-[0-9]+$/.test(adsId) ? adsId : '';
  const primaryGtagId = validGa4 || validAds;

  if (primaryGtagId) {
    if (!window.gtag) {
      window.gtag = function gtag(...args: unknown[]) {
        window.dataLayer?.push(args as unknown as Record<string, unknown>);
      };
    }
    window.gtag('js', new Date());
    if (validGa4) window.gtag('config', validGa4, { send_page_view: true });
    if (validAds) window.gtag('config', validAds);
    injectScript(
      'gyansai-gtag',
      `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(primaryGtagId)}`
    );
  }
}

export function trackEvent(
  eventName: AnalyticsEventName,
  params: Record<string, string | undefined> = {}
): void {
  if (typeof window === 'undefined') return;
  const safeParams: Record<string, string> = {
    page_path: sanitizeValue(window.location.pathname || '/', 160),
  };

  for (const [key, value] of Object.entries(params)) {
    if (ALLOWED_EVENT_KEYS.has(key) && value) {
      safeParams[key] = sanitizeValue(value, 120);
    }
  }

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: eventName,
    ...safeParams,
  });

  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, safeParams);

    const adsId = (import.meta.env.VITE_GOOGLE_ADS_ID || '').trim();
    const leadLabel = (import.meta.env.VITE_GOOGLE_ADS_LEAD_LABEL || '').trim();
    if (
      (eventName === 'generate_lead' || eventName === 'admission_form_submit') &&
      adsId &&
      leadLabel &&
      /^AW-[0-9]+$/.test(adsId)
    ) {
      window.gtag('event', 'conversion', {
        send_to: `${adsId}/${leadLabel}`,
      });
    }
  }
}

export function normalizeIndianMobile(raw: string): string | null {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 10 && /^[6-9]\d{9}$/.test(digits)) return digits;
  if (digits.length === 11 && digits.startsWith('0') && /^[6-9]\d{9}$/.test(digits.slice(1))) {
    return digits.slice(1);
  }
  if (digits.length === 12 && digits.startsWith('91') && /^[6-9]\d{9}$/.test(digits.slice(2))) {
    return digits.slice(2);
  }
  return null;
}
