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
};

const slot = (label: string, size: string, src: string | null = null, alt = ""): ImageSlot => ({ src, alt, label, size });

export const IMAGES = {
  // Home
  homeHero: slot("Hero photo — team / office (circular crop)", "900×900"),
  homeAboutMain: slot(
    "About — main photo",
    "700×700",
    "/images/digital-marketing-results-dashboard.jpg",
    "Laptop showing a digital marketing overview dashboard with users, leads, conversions, revenue and top channels",
  ),
  homeAboutSecondary: slot("About — secondary photo", "500×500"),
  homeService1: slot("Service — Website Design & Development", "800×520"),
  homeService2: slot("Service — SEO", "800×520"),
  homeService3: slot("Service — Google Ads", "800×520"),
  homeCase1: slot("Case study — JSK Enterprises", "800×600"),
  homeCase2: slot("Case study — Dr. Vindhya Clinic", "800×600"),

  // About
  aboutHero: slot("About hero photo (circular crop)", "900×900"),
  aboutWhyChoose: slot("Why businesses choose us — photo", "800×800"),
  founder: slot(
    "Founder — Navya Vaddem",
    "700×700",
    "/images/founder-navya-vaddem.jpg",
    "Navya Vaddem, Founder & Digital Marketing Strategist at Srinika Marketing Agency",
  ),
  team: slot(
    "Team photo",
    "1200×800",
    "/images/srinika-marketing-agency-team.jpg",
    "The Srinika Marketing Agency team working at their desks in the office",
  ),

  // Services / Portfolio / Blog / Contact heroes
  servicesHero: slot("Services hero photo (circular crop)", "900×900"),
  portfolioHero: slot("Portfolio hero photo (circular crop)", "900×900"),
  blogHero: slot("Blog hero photo (circular crop)", "900×900"),
  contactHero: slot("Contact hero photo (circular crop)", "900×900"),
  contactFaq: slot("FAQ section photo", "700×900"),

  // Hidden service pages / landing page
  seoHero: slot("SEO Services hero photo (circular crop)", "900×900"),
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
