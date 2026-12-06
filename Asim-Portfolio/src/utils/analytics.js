export const GA_MEASUREMENT_ID = 'G-RTTL3NJVBL';

export const trackEvent = (eventName, params = {}) => {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') {
    return;
  }
  window.gtag('event', eventName, params);
};

export const trackCtaClick = (location, label, tierId = null) => {
  trackEvent('cta_click', {
    location,
    label,
    ...(tierId ? { tier_id: tierId } : {})
  });
};

export const trackIntroVideoOpen = (location = 'hero') => {
  trackEvent('watch_intro_click', { location });
};

export const trackSelectConsultationTier = (tier, source = 'consultation_card') => {
  if (!tier) return;
  trackEvent('select_consultation_tier', {
    tier_id: tier.id,
    tier_name: tier.title,
    value: tier.amount,
    currency: tier.currency || 'USD',
    source
  });
};

export const trackCalendlyDateSelected = (tier) => {
  trackEvent('calendly_date_selected', {
    tier_id: tier?.id || 'unknown',
    tier_name: tier?.title || 'Consultation',
    value: tier?.amount || 0,
    currency: tier?.currency || 'USD'
  });
};

export const trackCalendlyBookingCompleted = (tier) => {
  trackEvent('calendly_booking_completed', {
    tier_id: tier?.id || 'unknown',
    tier_name: tier?.title || 'Consultation',
    value: tier?.amount || 0,
    currency: tier?.currency || 'USD'
  });
};

export const trackDirectCalendlyClick = (tier) => {
  if (!tier) return;
  trackEvent('direct_calendly_click', {
    tier_id: tier.id,
    tier_name: tier.title,
    value: tier.amount,
    currency: tier.currency || 'USD'
  });
};

export const trackOutboundTrustClick = (platform, label, location) => {
  trackEvent('outbound_trust_click', {
    platform,
    label,
    location
  });
};
