import type { LeadField } from "@/components/forms/LeadForm";
import type { Faq } from "@/components/sections/FaqAccordion";

/** Contact page copy, verbatim from the live site. */

export const CONTACT_HERO = {
  eyebrow: "Let's Connect",
  title: "Let's Grow Your Business Together",
  text: "Whether you need a high-converting website, better Google rankings, more qualified leads, or a complete digital marketing strategy, we're here to help. Contact Srinika Marketing Agency today and let's discuss how we can accelerate your online growth.",
  button: "Request a Free Proposal",
  offers: [
    {
      number: "01",
      tag: "Business Consultation",
      title: "Free Digital Marketing Consultation",
      text: "Discuss your business goals with our experts and receive personalized recommendations for SEO, website development, Google Ads, Meta Ads, Google Business Profile optimization, and lead generation.",
    },
    {
      number: "02",
      tag: "Website & SEO Audit",
      title: "Website Performance Review",
      text: "We analyze your website's speed, SEO health, user experience, and conversion opportunities to identify improvements that help increase traffic, rankings, and customer enquiries.",
    },
    {
      number: "03",
      tag: "Growth Strategy",
      title: "Customized Growth Plan",
      text: "Every business is different. We create tailored digital marketing strategies designed to improve your online visibility, attract the right audience, and generate measurable business growth.",
    },
  ],
};

export const CONTACT_FORM = {
  eyebrow: "Free Audit",
  title: "Claim your growth strategy",
  text: "Our technical team will manually analyze your website's core vitals, search visibility, and conversion flow. You will receive a customized, zero-fluff breakdown of immediate opportunities to capture high-intent local search traffic.",
  submitLabel: "Request Free Audit",
  successMessage:
    "Thank you for contacting Srinika Marketing Agency!\n\nWe've received your request successfully. Our digital marketing team will review your requirements and get back to you within 24 business hours with the best solution for your business.",
  fields: [
    { name: "name", label: "Your Name", placeholder: "Enter your full name", required: true, autoComplete: "name" },
    { name: "email", label: "Business Email", placeholder: "name@company.com", type: "email", required: true, autoComplete: "email" },
    { name: "phone", label: "Phone Number", placeholder: "+91...", type: "tel", autoComplete: "tel" },
    { name: "message", label: "Website URL & Goals", placeholder: "Tell us about your website and target audience", type: "textarea", required: true },
  ] satisfies LeadField[],
  testimonial: {
    quote:
      "Srinika transformed our local search presence. Within three months, our inbound phone inquiries from Google Business Profile increased by 180%.",
    author: "M. Suresh, Director at Landmark Builders",
  },
};

export const CONTACT_FAQ = {
  eyebrow: "Quick FAQ's",
  title: "Common Questions Before You Reach Out",
  items: [
    {
      question: "How soon will I hear back?",
      answer: "We reply to every enquiry within 24 hours, usually much sooner during business hours (Mon–Sat, 9 AM–6 PM).",
    },
    {
      question: "Do you work with businesses outside Hyderabad?",
      answer: "Yes — we work with clients across India remotely, in addition to local Hyderabad businesses.",
    },
    {
      question: "What should I share before the call?",
      answer:
        "Just a brief idea of your business, what you're hoping to achieve, and which service you're interested in — we'll ask the rest during the call.",
    },
    {
      question: "Do you offer one-time projects or only ongoing plans?",
      answer:
        "Both. Some services like website development are typically one-time projects, while SEO, ads, and social media work best as ongoing monthly plans. We'll recommend what fits your goals.",
    },
  ] satisfies Faq[],
};
