import type { MetadataRoute } from "next";
import { SITE } from "@/content/site";

/** robots.txt — same policy as the Hostinger site (allow everything) plus the sitemap location. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${SITE.url}/sitemap.xml`,
    host: SITE.url,
  };
}
