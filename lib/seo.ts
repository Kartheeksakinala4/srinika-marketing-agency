import type { Metadata } from "next";
import { SITE } from "@/content/site";
import type { PageSeo } from "@/content/seo";

const DEFAULT_OG_IMAGE = "/og-image.jpg";

export function absoluteUrl(path: string): string {
  if (path === "/") return SITE.url + "/";
  return SITE.url + path;
}

/** Build Next.js metadata (title, description, canonical, OG, Twitter) for a page. */
export function buildMetadata(seo: PageSeo, opts?: { type?: "website" | "article"; noindex?: boolean }): Metadata {
  const url = absoluteUrl(seo.path);
  const image = seo.image ?? DEFAULT_OG_IMAGE;
  return {
    title: { absolute: seo.title },
    description: seo.description,
    keywords: seo.keywords,
    alternates: { canonical: url },
    openGraph: {
      type: opts?.type ?? "website",
      url,
      siteName: SITE.name,
      title: seo.title,
      description: seo.description,
      locale: "en_IN",
      images: [{ url: image, width: 1200, height: 630, alt: seo.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: seo.title,
      description: seo.description,
      images: [image],
    },
    robots: opts?.noindex ? { index: false, follow: true } : undefined,
  };
}

/** WebSite JSON-LD, matching what Hostinger emitted on each page. */
export function webPageJsonLd(seo: PageSeo) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: seo.title,
    url: absoluteUrl(seo.path),
    description: seo.description,
    inLanguage: "en",
    keywords: seo.keywords,
  };
}

/** Site-wide business details, built only from information already on the site. */
export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${SITE.url}/#organization`,
    name: SITE.name,
    url: SITE.url,
    logo: absoluteUrl(SITE.logo),
    image: absoluteUrl(SITE.logo),
    description: SITE.description,
    telephone: SITE.phone.e164,
    email: SITE.email,
    founder: { "@type": "Person", name: SITE.founder },
    address: {
      "@type": "PostalAddress",
      addressLocality: SITE.address.locality,
      addressRegion: SITE.address.region,
      addressCountry: SITE.address.countryCode,
    },
    areaServed: "IN",
    openingHours: SITE.hours.schema,
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
