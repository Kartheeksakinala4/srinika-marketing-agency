import type { MetadataRoute } from "next";
import { POSTS } from "@/content/blog";
import { PAGE_SEO } from "@/content/seo";
import { absoluteUrl } from "@/lib/seo";

/**
 * sitemap.xml — every indexable URL from the original Hostinger sitemap.
 * /landingpage is intentionally excluded (noindex campaign page).
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages: { path: string; priority: number; changeFrequency: "weekly" | "monthly" }[] = [
    { path: PAGE_SEO.home.path, priority: 1, changeFrequency: "weekly" },
    { path: PAGE_SEO.services.path, priority: 0.9, changeFrequency: "monthly" },
    { path: PAGE_SEO.seoServices.path, priority: 0.8, changeFrequency: "monthly" },
    { path: PAGE_SEO.websiteDevelopment.path, priority: 0.8, changeFrequency: "monthly" },
    { path: PAGE_SEO.about.path, priority: 0.7, changeFrequency: "monthly" },
    { path: PAGE_SEO.portfolio.path, priority: 0.7, changeFrequency: "monthly" },
    { path: PAGE_SEO.contact.path, priority: 0.7, changeFrequency: "monthly" },
    { path: PAGE_SEO.blog.path, priority: 0.6, changeFrequency: "weekly" },
  ];

  return [
    ...pages.map((p) => ({ url: absoluteUrl(p.path), lastModified: now, changeFrequency: p.changeFrequency, priority: p.priority })),
    ...POSTS.map((post) => ({
      url: absoluteUrl(`/${post.slug}`),
      lastModified: new Date(post.date),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
