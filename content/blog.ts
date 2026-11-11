import postsData from "./generated/posts.json";

/** Blog posts migrated from Hostinger (same slugs, titles, descriptions, dates). */
export type BlogPost = {
  slug: string;
  title: string;
  name: string;
  description: string;
  date: string;
  minutesToRead: string;
  categories: string[];
  cover: string;
  bodyImage: string | null;
  bodyImagePositionY: number | null;
  html: string;
};

const COVER_ALT: Record<string, string> = {
  "how-to-generate-high-quality-leads-online": "Laptop on a home-office desk showing a marketing analytics dashboard",
  "why-website-speed-matters-for-business-growth": "Code editor open on a monitor with purple lighting",
  "google-business-profile-optimization-guide": "Smartphone showing a Google Business Profile listing",
};

const BODY_IMAGE_ALT: Record<string, string> = {
  "how-to-generate-high-quality-leads-online": "Laptop showing a digital marketing overview with traffic, conversions and keyword rankings",
  "google-business-profile-optimization-guide": "Tablet displaying marketing analytics charts next to a keyboard",
};

export const POSTS: BlogPost[] = (postsData as BlogPost[]).slice().sort((a, b) => b.date.localeCompare(a.date));

export function getPost(slug: string) {
  return POSTS.find((p) => p.slug === slug);
}

export const coverAlt = (slug: string) => COVER_ALT[slug] ?? "";
export const bodyImageAlt = (slug: string) => BODY_IMAGE_ALT[slug] ?? "";

/** Formats an ISO date as M/D/YYYY (as on the original site), timezone-independent. */
export function formatPostDate(iso: string) {
  const d = new Date(iso);
  return `${d.getUTCMonth() + 1}/${d.getUTCDate()}/${d.getUTCFullYear()}`;
}

export const BLOG_PAGE = {
  eyebrow: "Insights & Resources",
  title: "Digital Marketing Insights That Drive Business Growth",
  intro:
    "Stay ahead with expert insights from Srinika Marketing Agency. Explore practical guides on SEO, Website Development, Google Business Profile Optimization, Google Ads, Meta Ads, Social Media Marketing, and the latest digital marketing trends to help your business grow online.",
  featured: {
    label: "Featured Article",
    title: "How SEO & Digital Marketing Help Your Business Grow",
    text: "Learn how SEO, high-performance websites, Google Business Profile optimization, and digital marketing strategies work together to improve search rankings, attract qualified leads, and increase business growth. Discover actionable tips that deliver long-term results.",
    button: "Read Article",
    // The original button pointed at a non-existent page (/portfolio#portfolio); it now opens the article list.
    href: "#latest-articles",
    image: "/images/blog-featured-analytics-monitor.jpg",
    imageAlt: "A clean analytics dashboard interface showing a steep positive growth curve with deep indigo and purple accents, tech-editorial style.",
  },
  latest: {
    eyebrow: "Latest Articles",
    title: "Expert Digital Marketing Guides & Insights",
    intro:
      "Stay informed with practical articles on SEO, Website Development, Google Business Profile Optimization, Google Ads, Meta Ads, Social Media Marketing, AI Marketing, and lead generation strategies designed to help your business grow online.",
  },
  newsletter: {
    eyebrow: "Stay Updated",
    intro:
      "Subscribe to receive expert tips, SEO strategies, website development guides, Google Business Profile updates, Google Ads insights, Meta Ads best practices, AI marketing trends, and actionable digital marketing resources to help your business grow online.",
    successMessage: "Thank you! Your E-mail has been sent Now. We will Get back to You shortly.",
  },
};
