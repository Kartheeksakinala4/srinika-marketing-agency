import { ROUTES } from "./site";

/**
 * Per-page SEO copied from the live Hostinger site.
 * Only change: the "Marekting" typo in the Services description (approved).
 */
export type PageSeo = {
  path: string;
  title: string;
  description: string;
  keywords: string[];
  /** Optional absolute-from-public image path for Open Graph. */
  image?: string;
};

export const PAGE_SEO = {
  home: {
    path: ROUTES.home,
    title: "Srinika Digital Marketing | SEO, Websites & Google Ads",
    description:
      "Srinika Digital Marketing helps businesses grow with SEO, website development, Google Business Profile optimization, Google Ads, Meta Ads, social media marketing, and lead generation services.",
    keywords: ["Srinika Digital Marketing"],
  },
  about: {
    path: ROUTES.about,
    title: "About Srinika Marketing Agency | Digital Marketing Experts",
    description:
      "Learn about Srinika Marketing Agency and our mission to help businesses grow through SEO, website development, Google Ads, Meta Ads, Google Business Profile optimization, and digital marketing solutions.",
    keywords: ["Srinika Marketing Agency"],
  },
  services: {
    path: ROUTES.services,
    title: "Srinika Digital Marketing Agency",
    description:
      "Srinika Digital Marketing Agency  - Explore Srinika Digital  Marketing Agency's  digital marketing services including SEO, website development, Google Business Profile optimization, Google Ads, Meta Ads, social media marketing, content marketing, YouTube SEO, and lead generation solutions.",
    keywords: ["Srinika Digital Marketing Agency"],
  },
  portfolio: {
    path: ROUTES.portfolio,
    title: "Digital Marketing Portfolio | Srinika Marketing Agency",
    description:
      "Digital Marketing Portfolio - Explore Srinika Marketing Agency's portfolio and case studies showcasing successful SEO, website development, Google Ads, Meta Ads, and digital marketing projects that delivered measurable business growth.",
    keywords: ["Digital Marketing Portfolio"],
  },
  blog: {
    path: ROUTES.blog,
    title: "Digital Marketing Blog | Srinika Marketing Agency",
    description:
      "Digital Marketing Blog - Explore expert articles from Srinika Marketing Agency covering SEO, website development, Google Ads, Meta Ads, local SEO, content marketing, and digital marketing strategies to help your business grow online.",
    keywords: ["Digital Marketing Blog"],
  },
  contact: {
    path: ROUTES.contact,
    title: "Contact Srinika Marketing Agency | Free Consultation",
    description:
      "Contact Srinika Marketing Agency for expert SEO, website development, Google Ads, Meta Ads, and digital marketing services. Request your free consultation today.",
    keywords: ["Srinika Marketing Agency"],
  },
  seoServices: {
    path: ROUTES.seoServices,
    title: "SEO Services | Srinika Marketing Agency",
    description:
      "Improve your Google rankings with SEO Services from Srinika Marketing Agency. We provide on-page SEO, technical SEO, local SEO, keyword research, content optimization, link building, and SEO audits to help your business grow.",
    keywords: ["SEO Services"],
  },
  websiteDevelopment: {
    path: ROUTES.websiteDevelopment,
    title: "Professional Website Development Services | Srinika Marketing Agency",
    description:
      "Website Development - Build fast, secure, and SEO-friendly websites with Srinika Marketing Agency. We create responsive WordPress and business websites that generate leads and help your business grow online.",
    keywords: ["Website Development"],
  },
} satisfies Record<string, PageSeo>;
