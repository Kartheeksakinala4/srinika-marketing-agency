/**
 * Single source of truth for business details, navigation and links.
 * Change contact details here only — every page reads from this file.
 */

export const SITE = {
  name: "Srinika Marketing Agency",
  url: "https://srinikamarketingagency.com",
  displayUrl: "www.srinikamarketingagency.com",
  tagline: "Growing Businesses Through Smart Digital Marketing.",
  description:
    "Helping businesses grow with result-driven digital marketing solutions. From SEO and website development to Google Ads, Meta Ads, Google Business Profile optimization, and social media marketing, we help brands increase visibility, generate quality leads, and achieve sustainable growth.",
  /** Phone number for calls (tel: links, footer). */
  phone: {
    e164: "+919515260584",
    display: "+91 9515 260584",
  },
  /** WhatsApp number (floating button and WhatsApp CTAs). */
  whatsapp: {
    number: "919515260584",
    display: "+91 9515 260584",
  },
  email: "info.srinikamarketingagency@gmail.com",
  address: {
    locality: "Hyderabad",
    region: "Telangana",
    country: "India",
    countryCode: "IN",
    display: "Hyderabad, India",
    mapQuery: "SNR Apartments, Saraswathi Nagar, LB Nagar, Hyderabad",
  },
  hours: {
    display: "Mon - Sat: 9:00 AM - 6:00 PM",
    short: "Mon - Sat, 9 AM - 6 PM",
    schema: "Mo-Sa 09:00-18:00",
  },
  founder: "Navya Vaddem",
  logo: "/images/srinika-marketing-agency-logo.png",
} as const;

/** Original Hostinger site-wide WhatsApp greeting (decoded). */
export const WHATSAPP_WELCOME =
  "👋 Welcome to Srinika Marketing Agency!  Thank you for reaching out. We're glad to connect with you.  Please tell us about your business and the digital marketing service you're looking for. Our team will respond as soon as possible.  Let's grow your business together! 🚀";

export function whatsappLink(message: string = WHATSAPP_WELCOME): string {
  return `https://wa.me/${SITE.whatsapp.number}?text=${encodeURIComponent(message)}`;
}

export const telLink = `tel:${SITE.phone.e164}`;
export const mailLink = `mailto:${SITE.email}`;

/** Original URL slugs — never change these (SEO). */
export const ROUTES = {
  home: "/",
  about: "/srinika-marketing-agency",
  services: "/srinika-digital-marketing-agency-services",
  portfolio: "/digital-marketing-portfolio",
  blog: "/digital-marketing-blog",
  contact: "/contact-srinika-marketing-agency",
  seoServices: "/seo-services",
  websiteDevelopment: "/website-development",
  landing: "/landingpage",
} as const;

export const MAIN_NAV = [
  { label: "Home", href: ROUTES.home },
  { label: "About Us", href: ROUTES.about },
  { label: "Services", href: ROUTES.services },
  { label: "Portfolio & Case Studies", href: ROUTES.portfolio },
  { label: "Blog", href: ROUTES.blog },
  { label: "Contact Us", href: ROUTES.contact },
] as const;

export const FOOTER_NAV = [
  { label: "Home", href: ROUTES.home },
  { label: "About", href: ROUTES.about },
  { label: "Services", href: ROUTES.services },
  { label: "Portfolio", href: ROUTES.portfolio },
  { label: "Blog", href: ROUTES.blog },
  { label: "Contact", href: ROUTES.contact },
] as const;
