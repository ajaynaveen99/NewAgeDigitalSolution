/**
 * Single source of truth for company identity, contact details and navigation.
 * Update this file to rebrand the site — every page reads from it.
 */

export const siteConfig = {
  name: "New Age Digital Solutions",
  legalName: "New Age Digital Solutions Private Limited",
  shortName: "New Age Digital",
  tagline: "Built on Experience. Driven by Innovation.",
  /** Supporting line that goes with the tagline. */
  taglineSub: "Over two decades of financial domain expertise, powering the next generation of technology.",
  description:
    "Software for NBFCs, microfinance institutions, co-operative societies and banks, built on two decades of financial domain expertise. Ready-to-use products for lending, gold loans, co-operative banking, field collections and HR, plus custom software, apps and digital marketing.",
  // Change this to the production domain before deploying. On Vercel, set
  // NEXT_PUBLIC_SITE_URL in the project's environment variables.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.newagedigitalsolutions.com",
  /** Year New Age Digital Solutions Pvt Ltd was set up. */
  founded: "2019",
  /** Year our team started working in NBFC, microfinance and banking. */
  domainSince: "2006",
  contact: {
    email: "hello@newagedigitalsolutions.com",
    careersEmail: "careers@newagedigitalsolutions.com",
    phone: "+91 00000 00000",
    phoneHref: "tel:+910000000000",
    // WhatsApp number in international format, digits only (no + or spaces).
    whatsapp: "910000000000",
    whatsappMessage: "Hi New Age Digital Solutions, I'd like to know more about your products and services.",
    address: {
      line1: "Level 4, Tech Park Avenue",
      line2: "Outer Ring Road",
      city: "Bengaluru",
      state: "Karnataka",
      postalCode: "560103",
      country: "India",
      countryCode: "IN",
    },
    hours: "Monday – Friday, 9:30 AM – 6:30 PM IST",
  },
  social: {
    linkedin: "https://www.linkedin.com/company/new-age-digital-solutions",
    instagram: "https://www.instagram.com/newagedigitalsolutions",
    facebook: "https://www.facebook.com/newagedigitalsolutions",
    youtube: "https://www.youtube.com/@newagedigitalsolutions",
  },
} as const;

export const mainNav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
] as const;

export const footerNav = {
  legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms and Conditions", href: "/terms-and-conditions" },
  ],
} as const;

/** Whole years since our team started in financial software (e.g. 20 in 2026). */
export const domainYears = () => new Date().getFullYear() - Number(siteConfig.domainSince);
