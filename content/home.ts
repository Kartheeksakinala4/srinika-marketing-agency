import type { CaseStudy } from "@/components/sections/CaseStudyCards";
import type { ProcessStep } from "@/components/sections/ProcessSteps";
import type { ServiceCard } from "@/components/sections/ServiceCards";
import type { Testimonial } from "@/components/sections/TestimonialCards";
import { ROUTES } from "./site";

/** Homepage copy, verbatim from the live site (approved typo fixes only). */

export const HOME_HERO = {
  eyebrow: "Results-Driven Digital Marketing",
  title: "Grow Your Business with Digital Marketing That Delivers Results",
  text: "From website development and SEO to Google Business Profile optimization, Meta Ads, Google Ads, and social media marketing—we provide complete digital marketing solutions that drive measurable results.",
  button: "Book Free Strategy Call",
};

export const HOME_RESULTS = {
  eyebrow: "Driving Measurable Business Growth",
  title: "Results That Matter for Your Business",
  text: "At Srinika Marketing Agency, we focus on delivering measurable results—not vanity metrics. Through SEO, Google Business Profile Optimization, Website Development, Google Ads, Meta Ads, and Social Media Marketing, we help businesses increase online visibility, generate quality leads, and achieve sustainable growth.",
  // Order follows the desktop layout; mobile shows 250+, 24/7, 95% (handled with CSS order).
  stats: [
    { value: "250+", label: "Businesses Helped Grow Online" },
    { value: "95%", label: "Client Satisfaction Rate" },
    { value: "24/7", label: "Digital Marketing Support" },
  ],
  image: {
    src: "/images/digital-marketing-results-dashboard.jpg",
    alt: "Laptop showing a digital marketing overview dashboard with users, leads, conversions, revenue and top channels",
  },
};

export const HOME_SERVICES = {
  eyebrow: "Our Digital Marketing Services",
  title: "Complete Digital Solutions for Business Growth",
  cards: [
    {
      icon: "💻",
      title: "Website Design & Development",
      description: "Business, e-commerce, and landing pages built fast, mobile-friendly, and SEO-ready.",
      href: ROUTES.websiteDevelopment,
    },
    {
      icon: "🔍",
      title: "SEO",
      description: "On-page, off-page, and technical SEO to help you rank higher and grow organic traffic.",
      href: ROUTES.seoServices,
    },
    {
      icon: "🅶",
      title: "Google Ads",
      description: "Search, display, and Performance Max campaigns built to convert and track ROI.",
      href: `${ROUTES.services}#ourservices`,
    },
  ] satisfies ServiceCard[],
  viewMore: { label: "View More Services", href: ROUTES.services },
};

export const HOME_PROCESS = {
  eyebrow: "Our Process",
  title: "How We Help Your Business Grow Online",
  steps: [
    {
      number: "01",
      title: "Business Analysis & Strategy",
      description:
        "We understand your business, industry, competitors, and target audience to create a customized digital marketing strategy aligned with your goals.",
    },
    {
      number: "02",
      title: "Implementation & Optimization",
      description:
        "We build SEO-friendly websites, optimize your Google Business Profile, execute SEO strategies, launch Google & Meta Ads, and create engaging social media campaigns.",
    },
    {
      number: "03",
      title: "Growth, Tracking & Scaling",
      description:
        "We continuously monitor performance, analyze campaign data, optimize for better results, and scale successful strategies to maximize leads and business growth.",
    },
  ] satisfies ProcessStep[],
};

export const HOME_CASE_STUDIES = {
  eyebrow: "Featured Success Stories",
  title: "Our Digital Marketing Case Studies",
  intro:
    "Explore how Srinika Marketing Agency helps businesses increase online visibility, generate qualified leads, and grow through SEO, Website Development, Google Business Profile Optimization, Google Ads, Meta Ads, and Social Media Marketing.",
  items: [
    {
      stat: "300%",
      statLabel: "visibility increase",
      industry: "Manufacturing",
      title: "JSK Enterprises — 300% Increase in Online Business Visibility",
      story:
        "The client lacked an optimized digital presence. Srinika Marketing Agency redesigned the website, improved SEO, launched targeted advertising campaigns, and optimized local search. Within three months, website traffic and qualified enquiries increased significantly.",
    },
    {
      stat: "↑",
      statLabel: "patient enquiries",
      industry: "Healthcare",
      title: "Dr. Vindhya Clinic — Improved Local Search Visibility & Patient Enquiries",
      story:
        "By implementing Local SEO, optimizing the clinic's Google Business Profile, and developing a user-friendly website, the clinic achieved greater visibility in local search results and experienced an increase in patient enquiries.",
    },
  ] satisfies CaseStudy[],
};

export const HOME_TESTIMONIALS = {
  eyebrow: "Client Testimonials",
  title: "What Our Clients Say",
  intro:
    "Businesses trust Srinika Marketing Agency for measurable results, transparent communication, and digital marketing strategies that drive real business growth.",
  items: [
    {
      quote:
        "Srinika Marketing Agency completely transformed our online presence. Their SEO and website optimization helped us rank higher on Google and generate consistent customer enquiries. The team was professional, responsive, and focused on delivering real results.",
      name: "K. Rama",
      role: "Modular Kitchen Furniture Owner",
    },
    {
      quote:
        "Our new website is fast, modern, and mobile-friendly. Combined with Google Business Profile optimization, we've seen a noticeable increase in phone calls and customer visits. Highly recommended!",
      name: "Dr. Vindhya",
      role: "Vindhya Gemaraju Gynecologist Hospital Owner",
    },
    {
      quote:
        "From Google Ads to social media marketing, Srinika Marketing Agency created a strategy that delivered quality leads while keeping our advertising budget efficient. Their expertise has made a real difference to our business growth.",
      name: "Hari Krishna",
      role: "Balaji Mart Stationery Owner",
    },
  ] satisfies Testimonial[],
};

export const HOME_CTA = {
  title: "Ready to Grow Your Business Online?",
  text: "Partner with Srinika Marketing Agency to increase your online visibility, generate high-quality leads, and grow your business through SEO, Website Development, Google Business Profile Optimization, Google Ads, Meta Ads, and Social Media Marketing.",
  button: "Get Your Free Consultation",
  whatsappMessage: "Get Your Free Consultation",
};
