// Single place for the operator's contact details.
// Leave a value empty and the site hides it: no page ever prints a blank or a placeholder.
export const config = {
  siteName: 'NanaimoAI',
  // Who runs the site, shown on the About page. Empty = the page just says NanaimoAI.
  operator: '',
  phone: '',
  email: '',
  // Public values, set as build variables in Cloudflare Pages.
  turnstileSiteKey: import.meta.env.PUBLIC_TURNSTILE_SITE_KEY || '',
  gaId: import.meta.env.PUBLIC_GA_ID || '',
};

/** Spread into JSON-LD so empty details are left out instead of published blank. */
export const contactSchema = {
  ...(config.phone && { telephone: config.phone }),
  ...(config.email && { email: config.email }),
};

export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, '')}`;
