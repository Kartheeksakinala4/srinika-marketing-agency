import type { LeadField } from "@/components/forms/LeadForm";

/** /landingpage copy, verbatim from the live site (unique sections only; shared sections reuse other content files). */

export const LANDING_SEO = {
  path: "/landingpage",
  // The original had no SEO title ("landingpage") or description; these are built from the page's own copy.
  title: "Free Digital Marketing Strategy Call | Srinika Marketing Agency",
  description:
    "Websites, SEO, ads, and social media — built and managed by one focused team, so you never have to juggle multiple vendors. Book a free strategy call with Srinika Marketing Agency.",
  keywords: ["Srinika Marketing Agency"],
};

export const LANDING_HERO = {
  badge: "Hyderabad-Based Digital Marketing Agency",
  title: "Grow Your Business With Digital Marketing That Delivers Results",
  text: "Websites, SEO, ads, and social media — built and managed by one focused team, so you never have to juggle multiple vendors.",
  button: "Book a Free Strategy Call",
  trust: ["Free Strategy Consultation", "11 Services Under One Roof", "Direct Access to Your Team"],
  form: {
    submitLabel: "Get Free Consultation",
    successMessage: "Thank You!",
    fields: [
      { name: "name", label: "Name", placeholder: "Your name", autoComplete: "name" },
      { name: "email", label: "Your email", placeholder: "Your email address", type: "email", required: true, autoComplete: "email" },
      { name: "message", label: "Message", placeholder: "Enter your message", type: "textarea", required: true },
    ] satisfies LeadField[],
  },
};

export const LANDING_PROCESS = {
  eyebrow: "Our Process",
  title: "How We Take Your Business From Where You Are to Where You Want to Be",
};

export const LANDING_TESTIMONIALS_ROLE_OVERRIDE: Record<string, string> = {
  // The landing page's own testimonial embed spelled this role differently from the homepage.
  "Dr. Vindhya": "Vindhya Gemaraju Gynaecologist Hospital Owner",
};

export const LANDING_WHY = {
  eyebrow: "Why Choose Us",
  title: "A Team That Works Like a Partner, Not a Vendor",
  items: [
    { icon: "💬", title: "Direct Access", text: "You work with the person doing the work, not an account manager." },
    { icon: "⏱️", title: "Responsive", text: "Small enough to move fast and reply the same day." },
    { icon: "📊", title: "Transparent Reporting", text: "Clear, honest updates on what is and isn't working." },
  ],
};
