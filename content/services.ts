import type { ServiceDetail } from "@/components/sections/ServiceAccordion";
import servicesData from "./generated/services.json";

/** Services page copy, verbatim from the live site. Card details are generated from the original embed. */

export const SERVICES_HERO = {
  eyebrow: "Our Digital Marketing Services",
  title: "Complete Digital Marketing Solutions for Business Growth",
  text: "We help businesses grow online with result-driven digital marketing strategies. From SEO and website development to Google Business Profile optimization, Google Ads, Meta Ads, and social media marketing, our solutions are designed to increase visibility, generate quality leads, and maximize your return on investment.",
  button: { label: "Explore Our Services", href: "#ourservices" },
  stats: [
    { label: "Statistics", value: "100%", text: "Customized Marketing Strategies - Every business is unique, and so is our approach." },
    { value: "360°", text: "Complete Digital Marketing Solutions  - Everything your business needs to succeed online." },
  ],
};

export const SERVICES_LIST = servicesData as {
  eyebrow: string;
  title: string;
  intro: string;
  groups: { title: string; cards: ServiceDetail[] }[];
};

export const SERVICES_METRICS = {
  eyebrow: "Results & Success Metrics",
  title: "What We Track to Prove It's Working",
  intro: "Every campaign is measured against the numbers that actually matter to your business, not just vanity metrics.",
  items: [
    { icon: "📈", name: "Organic Traffic Growth" },
    { icon: "🔑", name: "Keyword Rankings" },
    { icon: "🎯", name: "Leads Generated" },
    { icon: "🔄", name: "Conversion Rate" },
    { icon: "💰", name: "Return on Ad Spend (ROAS)" },
    { icon: "⚡", name: "Website Performance" },
    { icon: "🤝", name: "Client Retention" },
    { icon: "📊", name: "Revenue Growth" },
  ],
};

export const SERVICES_CTA = {
  title: "Ready to Grow Your Business with Digital Marketing?",
  text: "Let's turn your online presence into real business growth. Whether you need SEO, Website Development, Google Business Profile Optimization, Google Ads, Meta Ads, or Social Media Marketing, our team is ready to help you generate more leads and achieve measurable results.",
  button: "Get Your Free Consultation",
};
