declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export const GOOGLE_ADS_ID = 'AW-16916173106';
export const CONTACT_CONVERSION_SEND_TO = 'AW-16916173106/7oEBCLXjnr0aELKioYI_';

export interface PurchaseConversionParams {
  value?: number;
  currency?: string;
  lessonLevel?: string;
}

export const trackPurchaseConversion = (params?: PurchaseConversionParams): void => {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') {
    return;
  }

  const eventParams: Record<string, string | number> = {
    currency: params?.currency || 'USD',
  };

  if (typeof params?.value === 'number' && !Number.isNaN(params.value)) {
    eventParams.value = params.value;
  }

  if (params?.lessonLevel) {
    eventParams.lesson_level = params.lessonLevel;
  }

  window.gtag('event', 'ads_conversion_Purchase_1', eventParams);
};

export const trackContactConversion = (source?: string): void => {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') {
    return;
  }

  const eventParams: Record<string, string> = {
    send_to: CONTACT_CONVERSION_SEND_TO,
  };

  if (source) {
    eventParams.contact_source = source;
  }

  window.gtag('event', 'conversion', eventParams);
};
