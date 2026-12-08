/**
 * IMAGE SLOTS — every image position in the design.
 *
 * To add a real image:
 *   1. Put the file in /public/images/ (JPG/WebP, ideally at least the suggested size).
 *   2. Set `src` below to "/images/your-file.jpg" and write a short `alt` description.
 * Slots with `src: null` render a labelled placeholder until then.
 */
export type ImageSlot = {
  /** Path under /public, or null to show a placeholder. */
  src: string | null;
  alt: string;
  /** Shown on the placeholder so you know what to supply. */
  label: string;
  /** Suggested pixel size for the final image. */
  size: string;
  /** Wide banner with text built in: heroes show it uncropped (16:9) instead of in the circle. */
  wide?: boolean;
  /** Image is already a finished circle (own frame): heroes show it as-is, without the indigo ring. */
  round?: boolean;
};

const slot = (label: string, size: string, src: string | null = null, alt = "", wide = false): ImageSlot => ({ src, alt, label, size, wide });

export const IMAGES = {
  // Home
  homeHero: {
    ...slot(
      "Hero photo (circular crop)",
      "900×900",
      "/images/founder-navya-vaddem-portrait.jpg",
      "Navya Vaddem, founder of Srinika Marketing Agency, presenting with a microphone",
    ),
    round: true,
  },
  homeAboutMain: slot(
    "About — main photo",
    "700×700",
    "/images/digital-marketing-results-dashboard.jpg",
    "Laptop showing a digital marketing overview dashboard with users, leads, conversions, revenue and top channels",
  ),
  homeAboutSecondary: slot(
    "About — secondary photo",
    "500×500",
    "/images/marketing-dashboards-laptop.jpg",
    "Laptop showing the Srinika Marketing Agency website alongside Search Console, Google Ads, Meta Business Suite and Google Business Profile dashboards",
  ),
  homeService1: slot(
    "Service — Website Design & Development",
    "800×520",
    "/images/marketing-tools-website-development-laptop.jpg",
    "Laptop showing website development and digital marketing tools",
  ),
  homeService2: slot(
    "Service — SEO",
    "800×520",
    "/images/srinika-search-console-growth.jpg",
    "Google Search Console performance report showing growing clicks and impressions",
  ),
  homeService3: slot(
    "Service — Google Ads",
    "800×520",
    "/images/srinika-google-ads-overview.jpg",
    "Google Ads account overview with clicks, impressions, average CPC and cost",
  ),
  homeCase1: slot(
    "Case study — JSK Enterprises",
    "800×600",
    "/images/jsk-upvc-search-console-growth.jpg",
    "Google Search Console report for jskupvc.com showing rising clicks and impressions over three months",
  ),
  homeCase2: slot(
    "Case study — Dr. Vindhya Clinic",
    "800×600",
    "/images/dr-vindhya-google-business-profile.jpg",
    "Google search result showing the Dr. Vindhya Gemaraju clinic Business Profile",
  ),

  // About
  aboutHero: slot(
    "About hero banner",
    "1600×900",
    "/images/about-we-build-brands-banner.jpg",
    "Srinika Marketing Agency banner: We Build Brands That Grow Online, with SEO, website development, Google Business Profile, Google Ads, Meta Ads and social media marketing",
    true,
  ),
  aboutWhyChoose: slot(
    "Why businesses choose us — photo",
    "800×800",
    "/images/jsk-upvc-search-console-growth.jpg",
    "Search Console report showing a client's search traffic growing steadily",
  ),
  founder: slot(
    "Founder — Navya Vaddem",
    "700×700",
    "/images/founder-navya-vaddem-portrait.jpg",
    "Navya Vaddem, Founder & Digital Marketing Strategist at Srinika Marketing Agency",
  ),
  team: slot(
    "Team photo",
    "1200×800",
    "/images/srinika-marketing-agency-team.jpg",
    "The Srinika Marketing Agency team working at their desks in the office",
  ),

  // Services / Portfolio / Blog / Contact heroes
  servicesHero: slot(
    "Services hero photo",
    "900×900",
    "/images/marketing-tools-website-development-laptop.jpg",
    "Laptop showing Search Console, Google Ads, Meta Business Suite, Google Business Profile and website development screens",
    true,
  ),
  portfolioHero: slot(
    "Portfolio overview",
    "1600×900",
    "/images/portfolio-clients-overview.jpg",
    "Our Work / Portfolio: client projects for JSK Enterprises, The Soul Doctor, Healing Praana, Dr. Vindhya Gemaraju, Harika Constructions, Sadhana Educational Academy, GS Plumbers and NHN Tree Cutting Services",
    true,
  ),
  blogHero: slot(
    "Blog hero photo",
    "900×900",
    "/images/marketing-dashboards-laptop.jpg",
    "Laptop showing digital marketing dashboards",
    true,
  ),
  contactHero: slot(
    "Contact hero banner",
    "1600×900",
    "/images/cta-free-consultation-banner.jpg",
    "Ready to Grow Your Business Online? Increase visibility, generate quality leads, drive business growth — get a free consultation today",
    true,
  ),
  contactFaq: slot(
    "FAQ section photo",
    "700×700",
    "/images/founder-navya-vaddem-portrait.jpg",
    "Navya Vaddem, founder of Srinika Marketing Agency, presenting with a microphone",
  ),

  // Hidden service pages / landing page
  seoHero: slot(
    "SEO Services hero photo",
    "900×900",
    "/images/srinika-search-console-growth.jpg",
    "Google Search Console performance report for srinikamarketingagency.com",
    true,
  ),
  seoProcess: slot(
    "SEO process photo",
    "1200×900",
    "/images/digital-marketing-analytics-workspace.jpg",
    "Laptop on a desk showing a digital marketing overview with traffic, top channels and campaign performance",
  ),
  webdevHero: slot(
    "Website development hero photo",
    "1200×900",
    "/images/business-website-desktop-mockup.jpg",
    "Desktop monitor showing a modern business website on a wooden desk",
  ),
  landingHero: slot("Landing page hero photo (circular crop)", "900×900"),

  // Blog featured article
  blogFeatured: slot(
    "Featured article image",
    "1200×800",
    "/images/blog-featured-analytics-monitor.jpg",
    "A clean analytics dashboard interface showing a steep positive growth curve with deep indigo and purple accents, tech-editorial style.",
  ),
} satisfies Record<string, ImageSlot>;
