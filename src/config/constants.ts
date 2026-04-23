/**
 * Reusable constants and environmental variables access layer.
 * This is a standard template for landing pages.
 *
 * CENTRALIZED CONFIGURATION: Edit this file to update business info,
 * contact details, services, and SEO metadata across the entire site.
 */

// ============================================
// BUSINESS INFORMATION
// ============================================
export const BUSINESS_INFO = {
  /** Business name used across the site */
  NAME: 'Placeholder Business',
  /** Short tagline displayed in header/footer */
  TAGLINE: 'Business',
  /** Full business description for SEO and footer */
  DESCRIPTION: 'Descripción placeholder para el negocio. Este es texto de prueba.',
  /** Business logo path */
  LOGO: '/assets/images/placeholder-logo.jpg',
  /** Hero image for SEO and meta tags */
  HERO_IMAGE: '/assets/images/placeholder-hero.jpg',
  /** Carousel preview image for home page */
  CAROUSEL_IMAGE: '/assets/images/carousel-preview.jpg',
  /** Website URL (no trailing slash) */
  URL: 'https://placeholder.com',
  /** Copyright year auto-updates */
  get COPYRIGHT_YEAR() { return new Date().getFullYear(); },
} as const;

// ============================================
// SEO DEFAULTS
// ============================================
export const SEO_DEFAULTS = {
  /** Default page title template: `{page} | {site}` */
  TITLE_TEMPLATE: (pageTitle: string) => `${pageTitle} | ${BUSINESS_INFO.NAME}`,
  /** Default meta description */
  DESCRIPTION: BUSINESS_INFO.DESCRIPTION,
  /** Default OG/Twitter image */
  IMAGE: BUSINESS_INFO.HERO_IMAGE,
  /** Default keywords */
  KEYWORDS: 'business, services, professional',
  /** Author meta tag */
  AUTHOR: BUSINESS_INFO.NAME,
} as const;

// ============================================
// CONTACT INFORMATION
// ============================================
const phoneRaw = '+1 (555) 123-4567';
const whatsappRaw = '+1 (555) 123-4567';

export const CONTACT_INFO = {
  // Email
  EMAIL: 'contact@ejemplo.com',

  // Phone
  PHONE_DISPLAY: phoneRaw,
  PHONE_CALL: `tel:${phoneRaw}`,

  // WhatsApp
  WHATSAPP_DISPLAY: whatsappRaw,
  WHATSAPP_URL: `https://wa.me/${whatsappRaw.replace(/[^\d]/g, '')}`,

  // Social Media URLs
  SOCIAL: {
    INSTAGRAM: 'https://instagram.com/ejemplo',
    FACEBOOK: 'https://facebook.com/ejemplo',
    GOOGLE: 'https://google.com',
  },

  // Physical Location
  LOCATION: '123 Calle Placeholder, Ciudad, Estado 12345',

  // Business Hours
  HOURS: 'Lunes - Viernes: 9:00 AM - 6:00 PM',

  // Supported Languages
  LANGUAGES: ['Inglés', 'Español'] as const,

  // Marketing Agency
  AGENCY_URL: 'https://crescendodigitalmarketingagency.com/en/',
  AGENCY_NAME: 'CDM Marketing',
} as const;

// ============================================
// SERVICES CONFIGURATION
// ============================================
export interface ServiceConfig {
  key: string;
  image: string;
  /** Optional: override icon for service cards */
  icon?: string;
}

export const APP_SERVICES: ServiceConfig[] = [
  { key: 'service1', image: '/assets/images/placeholder-service.jpg' },
  { key: 'service2', image: '/assets/images/placeholder-service.jpg' },
  { key: 'service3', image: '/assets/images/placeholder-service.jpg' },
] as const;

// ============================================
// THIRD-PARTY INTEGRATIONS
// ============================================
export const REVIEWS_WIDGET_ID = '';

// ============================================
// NAVIGATION CONFIGURATION
// ============================================
export const NAV_LINKS = [
  { key: 'home', path: '/' },
  { key: 'services', path: '/services' },
  { key: 'about', path: '/about' },
  { key: 'gallery', path: '/gallery' },
  { key: 'faq', path: '/faq' },
  { key: 'contact', path: '/contact' },
] as const;

// ============================================
// UTILITY FUNCTIONS
// ============================================

/**
 * Get service options for contact form select
 * Includes all services + "General Contact" + "Other"
 */
export const getServiceOptions = (t: (key: string) => string) => [
  ...APP_SERVICES.map(s => ({ value: s.key, label: t(`services.${s.key}.title`) })),
  { value: 'info', label: t('contact.form.service_info') },
  { value: 'other', label: t('contact.form.service_other') },
];

/**
 * Get navigation links with translated labels
 */
export const getNavLinks = (t: (key: string) => string) =>
  NAV_LINKS.map(link => ({
    ...link,
    label: t(`common.${link.key}`),
  }));

/**
 * Get service links for dropdown navigation
 */
export const getServiceLinks = (t: (key: string) => string) =>
  APP_SERVICES.map(s => ({
    key: s.key,
    label: t(`services.${s.key}.title`),
    path: `/services#${s.key}`,
  }));