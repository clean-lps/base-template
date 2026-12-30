/**
 * Reusable constants and environmental variables access layer.
 * This is a reusable template for bilingual service landing pages.
 *
 * CENTRALIZED CONFIGURATION: Edit this file to update business info,
 * contact details, services, and SEO metadata across the entire site.
 *
 * ⚠️ CRITICAL: All "TODO" values below MUST be updated before deployment.
 * Use information.md for reference data.
 */

const TEMPLATE_PLACEHOLDER_IMAGE = "/assets/images/template-mock.svg";
const TEMPLATE_PLACEHOLDER_NAME = "Your Business Name";
const TEMPLATE_PLACEHOLDER_TAGLINE = "Service Landing Template";
const TEMPLATE_PLACEHOLDER_DESCRIPTION =
  "Editable landing page template for service businesses. Replace the copy, contact data, imagery, and service details before publishing.";
const TEMPLATE_PLACEHOLDER_URL = "https://example.com";
const TEMPLATE_PLACEHOLDER_PHONE = "(000) 000-0000";
const TEMPLATE_PLACEHOLDER_EMAIL = "hello@example.com";
const TEMPLATE_PLACEHOLDER_LOCATION =
  "Replace with your business address or service area";
const TEMPLATE_PLACEHOLDER_HOURS = "Replace with your business hours";

type TranslateFn = (key: string) => string;

const resolveLocalizedTemplateValue = (
  value: string,
  placeholder: string,
  t: TranslateFn,
  fallbackKey: string,
) => (value === placeholder ? t(fallbackKey) : value);

// ============================================
// BUSINESS INFORMATION
// ============================================
export const BUSINESS_INFO = {
  /** TODO: Update with actual business name from information.md */
  NAME: TEMPLATE_PLACEHOLDER_NAME,

  /** TODO: Update with actual tagline */
  TAGLINE: TEMPLATE_PLACEHOLDER_TAGLINE,

  /** TODO: Update with actual business description from information.md */
  DESCRIPTION: TEMPLATE_PLACEHOLDER_DESCRIPTION,

  /** TODO: Replace with actual logo - place image in src/assets/images/ */
  LOGO: TEMPLATE_PLACEHOLDER_IMAGE,

  /** TODO: Replace with actual hero image - place image in src/assets/images/ */
  HERO_IMAGE: TEMPLATE_PLACEHOLDER_IMAGE,

  /** TODO: Update with production domain (no trailing slash) - affects canonical URLs! */
  URL: TEMPLATE_PLACEHOLDER_URL,

  /** Copyright year (auto-updates) */
  get COPYRIGHT_YEAR() {
    return new Date().getFullYear();
  },
} as const;

// ============================================
// SEO DEFAULTS
// ============================================
export const SEO_DEFAULTS = {
  /** Default page title template: `{page} | {site}` */
  TITLE_TEMPLATE: (pageTitle: string) => `${pageTitle} | ${BUSINESS_INFO.NAME}`,

  /** Default meta description (overridden per page via SEOHead) */
  DESCRIPTION: BUSINESS_INFO.DESCRIPTION,

  /** Default OG/Twitter image */
  IMAGE: BUSINESS_INFO.HERO_IMAGE,

  /** TODO: Update with business-specific keywords */
  KEYWORDS:
    "service business template, bilingual landing page template, editable website starter",

  /** Author meta tag */
  AUTHOR: BUSINESS_INFO.NAME,
} as const;

// ============================================
// CONTACT INFORMATION
// ============================================
/** TODO: Update with actual phone number (without +1 prefix for WhatsApp) */
const phoneRaw = TEMPLATE_PLACEHOLDER_PHONE;

/** TODO: Update with actual WhatsApp number (digits only) */
const whatsappRaw = "";

const phoneLink = phoneRaw.replace(/[^\d+]/g, "");
const whatsappDigits = whatsappRaw.replace(/[^\d]/g, "");

export const CONTACT_INFO = {
  /** TODO: Update with actual business email */
  EMAIL: import.meta.env.VITE_CONTACT_EMAIL || TEMPLATE_PLACEHOLDER_EMAIL,

  // Phone
  PHONE_DISPLAY: phoneRaw,
  PHONE_CALL: phoneLink ? `tel:${phoneLink}` : "",

  // WhatsApp
  WHATSAPP_DISPLAY: whatsappRaw,
  WHATSAPP_URL: whatsappDigits ? `https://wa.me/${whatsappDigits}` : "",

  // Social Media URLs
  /** TODO: Update with actual social media handles/URLs */
  SOCIAL: {
    INSTAGRAM: "",
    FACEBOOK: "",
    GOOGLE: "",
  },

  /** TODO: Update with actual business address */
  LOCATION: TEMPLATE_PLACEHOLDER_LOCATION,

  /** TODO: Update with actual business hours */
  HOURS: TEMPLATE_PLACEHOLDER_HOURS,

  // Supported Languages
  LANGUAGES: ["English", "Spanish"] as const,

  // Marketing Agency
  AGENCY_URL: "https://crescendodigitalmarketingagency.com/en/",
  AGENCY_NAME: "CDM Marketing",
} as const;

// ============================================
// CONTACT FORM DELIVERY
// ============================================
/**
 * Mail backend that delivers contact form submissions by email.
 * Plain (non-encrypted) JSON mode: POST { to, subject, text, replyTo, fromName }.
 * API docs: https://mail.crescendodigiatlmarketingagency.com
 */
export const CONTACT_FORM = {
  ENDPOINT: "https://mail.crescendodigiatlmarketingagency.com/api/send",

  /**
   * Inbox that receives the submissions: always the client's own email.
   * Set it once in CONTACT_INFO.EMAIL; never hardcode a developer address.
   */
  RECIPIENT: CONTACT_INFO.EMAIL,

  /** False while CONTACT_INFO.EMAIL is still the template placeholder. */
  IS_CONFIGURED: CONTACT_INFO.EMAIL !== TEMPLATE_PLACEHOLDER_EMAIL,
} as const;

const normalizedBusinessUrl = BUSINESS_INFO.URL.replace(/\/+$/, "");

const hasTemplatePlaceholders = [
  BUSINESS_INFO.NAME === TEMPLATE_PLACEHOLDER_NAME,
  BUSINESS_INFO.TAGLINE === TEMPLATE_PLACEHOLDER_TAGLINE,
  BUSINESS_INFO.DESCRIPTION === TEMPLATE_PLACEHOLDER_DESCRIPTION,
  normalizedBusinessUrl === TEMPLATE_PLACEHOLDER_URL,
  CONTACT_INFO.EMAIL === TEMPLATE_PLACEHOLDER_EMAIL,
  CONTACT_INFO.PHONE_DISPLAY === TEMPLATE_PLACEHOLDER_PHONE,
  CONTACT_INFO.LOCATION === TEMPLATE_PLACEHOLDER_LOCATION,
  CONTACT_INFO.HOURS === TEMPLATE_PLACEHOLDER_HOURS,
].some(Boolean);

export const TEMPLATE_STATUS = {
  hasTemplatePlaceholders,
  shouldIndex: !hasTemplatePlaceholders,
} as const;

export const getResolvedSiteUrl = () => {
  if (normalizedBusinessUrl !== TEMPLATE_PLACEHOLDER_URL) {
    return normalizedBusinessUrl;
  }

  if (typeof window !== "undefined") {
    return window.location.origin.replace(/\/+$/, "");
  }

  return "";
};

export const getLocalizedBusinessName = (t: TranslateFn) =>
  resolveLocalizedTemplateValue(
    BUSINESS_INFO.NAME,
    TEMPLATE_PLACEHOLDER_NAME,
    t,
    "template.placeholders.business_name",
  );

export const getLocalizedBusinessTagline = (t: TranslateFn) =>
  resolveLocalizedTemplateValue(
    BUSINESS_INFO.TAGLINE,
    TEMPLATE_PLACEHOLDER_TAGLINE,
    t,
    "template.placeholders.tagline",
  );

export const getLocalizedBusinessDescription = (t: TranslateFn) =>
  resolveLocalizedTemplateValue(
    BUSINESS_INFO.DESCRIPTION,
    TEMPLATE_PLACEHOLDER_DESCRIPTION,
    t,
    "template.placeholders.description",
  );

export const getLocalizedContactLocation = (t: TranslateFn) =>
  resolveLocalizedTemplateValue(
    CONTACT_INFO.LOCATION,
    TEMPLATE_PLACEHOLDER_LOCATION,
    t,
    "contact.info.location",
  );

export const getLocalizedContactHours = (t: TranslateFn) =>
  resolveLocalizedTemplateValue(
    CONTACT_INFO.HOURS,
    TEMPLATE_PLACEHOLDER_HOURS,
    t,
    "contact.info.hours",
  );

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
  { key: "service1", image: TEMPLATE_PLACEHOLDER_IMAGE },
  { key: "service2", image: TEMPLATE_PLACEHOLDER_IMAGE },
  { key: "service3", image: TEMPLATE_PLACEHOLDER_IMAGE },
] as const;

export const getServicePath = (serviceKey: string) => `/services/${serviceKey}`;

export const getPrimaryServicePath = () =>
  APP_SERVICES.length > 0 ? getServicePath(APP_SERVICES[0].key) : "/";

// ============================================
// NAVIGATION CONFIGURATION
// ============================================
export const NAV_LINKS = [
  { key: "home", path: "/" },
  { key: "services", path: "/services" },
  { key: "about", path: "/about" },
  { key: "faq", path: "/faq" },
  { key: "contact", path: "/contact" },
] as const;

// ============================================
// UTILITY FUNCTIONS
// ============================================

/**
 * Get service options for contact form select
 * Includes all services + "General Contact" + "Other"
 */
export const getServiceOptions = (t: (key: string) => string) => [
  ...APP_SERVICES.map((s) => ({
    value: s.key,
    label: t(`services.${s.key}.title`),
  })),
  { value: "info", label: t("contact.form.service_info") },
  { value: "other", label: t("contact.form.service_other") },
];

/**
 * Get navigation links with translated labels
 */
export const getNavLinks = (t: (key: string) => string) =>
  NAV_LINKS.map((link) => ({
    ...link,
    path: link.key === "services" ? getPrimaryServicePath() : link.path,
    label: t(`common.${link.key}`),
  }));

export const getServiceLinks = (t: (key: string) => string) =>
  APP_SERVICES.map((service) => ({
    key: service.key,
    label: t(`services.${service.key}.title`),
    path: getServicePath(service.key),
  }));

export { TEMPLATE_PLACEHOLDER_IMAGE };
