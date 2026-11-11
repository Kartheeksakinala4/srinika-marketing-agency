/**
 * Copy for the two service pages that were hidden from the Hostinger menu but indexed by Google:
 * /seo-services and /website-development. Verbatim from the live site.
 */

export const SEO_PAGE = {
  hero: {
    eyebrow: "Your Digital Growth Partner",
    titleStart: "Grow Your Business with Results - ",
    titleAccent: "Driven Digital Marketing",
    titleEnd: ".",
    text: "We help businesses increase their online visibility, attract qualified leads, and boost sales through SEO, Website Development, Google Business Profile Optimization, Google Ads, Meta Ads, and Social Media Marketing.",
    button: "Get Your Free Consultation",
  },
  capabilities: {
    eyebrow: "Our Core Services",
    title: "Complete Digital Marketing Solutions for Business Growth",
    text: "We offer end-to-end digital marketing services that help businesses build a strong online presence, attract qualified customers, and generate consistent leads through customized, data-driven strategies.",
    cards: [
      {
        icon: "map-pin",
        label: "Local Search",
        title: "Search Engine Optimization (SEO)",
        text: "Improve your website's visibility on Google with strategic On-Page, Off-Page, Technical, and Local SEO that drives long-term organic traffic and quality leads.",
      },
      {
        icon: "code",
        label: "Technical SEO",
        title: "Website Design & Development",
        text: "Build fast, responsive, and SEO-friendly WordPress websites designed to deliver an exceptional user experience and convert visitors into customers.",
        titleClass: "desk:text-[40px] desk:leading-[1.3]",
      },
      {
        icon: "target",
        label: "Lead Generation",
        title: "Lead Generation",
        text: "Stop paying for empty traffic. We target specific commercial keywords that drive direct phone calls, form completions, and qualified inquiries to your business.",
        titleClass: "desk:text-[48px] desk:leading-[1.3]",
      },
      {
        icon: "map-pin",
        title: "Google Business Profile (GBP) Optimization",
        text: "Increase your local presence on Google Search and Maps with a fully optimized Google Business Profile, review management, and local SEO strategies.",
      },
      {
        icon: "map-pin",
        title: "Google Ads (PPC) & Social Media Marketing (SMM)",
        text: "Reach customers instantly with high-performing Google Ads campaigns that maximize clicks, conversions, and return on investment.",
      },
      {
        icon: "map-pin",
        title: "Meta Ads (Facebook & Instagram) & Content Marketing",
        text: "Generate quality leads and boost sales through targeted Facebook and Instagram advertising campaigns tailored to your business goals.",
      },
    ],
  },
  process: {
    eyebrow: "Our Process",
    title: "Our Proven Digital Marketing Strategy",
    text: "We follow a structured, data-driven approach to help businesses increase online visibility, generate quality leads, and achieve sustainable digital growth through customized marketing solutions.",
    step1: {
      title: "Strategic Planning & Execution",
      text: "Every successful campaign begins with understanding your business goals, target audience, and competition. We create a customized digital marketing strategy that includes SEO, Website Development, Google Business Profile Optimization, Google Ads, Meta Ads, and Social Media Marketing to maximize your online success.",
    },
    step2: {
      title: "Results That Matter",
      text: "Once your campaigns go live, we continuously monitor performance, optimize strategies, analyze key metrics, and refine campaigns to improve rankings, increase traffic, generate qualified leads, and deliver measurable business growth.",
    },
    image: {
      src: "/images/digital-marketing-analytics-workspace.jpg",
      alt: "Laptop on a desk showing a digital marketing overview with traffic, top channels and campaign performance",
    },
  },
  packages: {
    eyebrow: "Clear Solutions",
    title: "Digital Marketing Packages for Every Business",
    text: "Whether you're a startup, local business, or growing brand, we offer customized digital marketing solutions designed to increase visibility, generate quality leads, and accelerate business growth.",
    items: [
      {
        title: "🚀 Starter Growth Package",
        intro: "Perfect for startups and local businesses looking to establish a strong online presence.",
        includes: ["Search Engine Optimization (SEO)", "Google Business Profile Optimization", "Social Media Management", "Monthly Performance Reports"],
      },
      {
        title: "📈 Business Growth Package",
        intro: "Ideal for businesses ready to scale their online presence and generate consistent leads.",
        includes: [
          "Website Design & Development",
          "Advanced SEO",
          "Google Ads (PPC)",
          "Meta Ads (Facebook & Instagram)",
          "Lead Generation Campaigns",
          "Monthly Analytics & Optimization",
        ],
      },
    ],
    button: "Get Free Consultation",
    custom: {
      title: "Need a customized digital marketing solution?",
      text: "Contact our team for a free consultation and we'll create a strategy tailored to your business goals.",
      button: "Request Free SEO Consultation",
    },
  },
};

export const WEBDEV_PAGE = {
  hero: {
    eyebrow: "Professional Website Development",
    title: "Websites Designed to Grow Your Business",
    text: "At Srinika Marketing Agency, we create fast, responsive, and SEO-friendly websites that not only look great but also convert visitors into customers. Every website is built for speed, performance, mobile responsiveness, and long-term business growth..",
    primary: "Start Your Project",
    secondary: "View Our Portfolio",
    image: {
      src: "/images/business-website-desktop-mockup.jpg",
      alt: "Desktop monitor showing a modern business website on a wooden desk",
    },
  },
  features: {
    eyebrow: "Website Development Standards",
    title: "Websites Built for Speed, Performance & Conversions",
    cards: [
      {
        icon: "zap",
        title: "Lightning-Fast Performance",
        text: "We develop high-speed websites optimized for Core Web Vitals, ensuring faster loading times, better user experience, and improved search engine rankings.",
      },
      {
        icon: "target",
        title: "Conversion-Driven Design",
        text: "Every website is strategically designed with intuitive navigation, compelling calls-to-action, and mobile-first layouts that convert visitors into customers.",
      },
      {
        icon: "search",
        title: "SEO-Optimized Development",
        text: "Our websites are built with clean code, technical SEO best practices, schema markup, and search-friendly architecture to maximize online visibility from day one.",
      },
    ],
  },
  process: {
    eyebrow: "Our Website Development Process",
    title: "Our Proven Website Development Process",
    text: "We follow a structured development process to create fast, responsive, SEO-friendly websites that strengthen your brand, enhance user experience, and generate more business inquiries.",
    steps: [
      {
        number: "01",
        title: "Discovery & Planning",
        text: "We understand your business goals, target audience, and requirements to create a strategic website plan, sitemap, and user-focused wireframes.",
      },
      {
        number: "02",
        title: "Design & Development",
        text: "Our team designs visually engaging, mobile-responsive, and high-performance websites using clean code, WordPress, and modern web technologies.",
      },
      {
        number: "03",
        title: "Testing & Launch",
        text: "Before launch, we thoroughly test your website for speed, responsiveness, SEO, security, and performance to ensure a flawless user experience across all devices.",
      },
    ],
  },
  cta: {
    title: "Ready to Build a Website That Grows Your Business?",
    text: "Whether you're launching a new business or upgrading your existing website, we create fast, responsive, SEO-friendly websites that attract visitors, generate leads, and help your business grow online.",
    button: "Get Your Free Website Consultation",
  },
};
