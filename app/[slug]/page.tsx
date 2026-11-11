import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { JsonLd } from "@/components/seo/JsonLd";
import { POSTS, bodyImageAlt, coverAlt, formatPostDate, getPost } from "@/content/blog";
import { ROUTES, SITE } from "@/content/site";
import { absoluteUrl, breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

// Blog posts keep their original root-level URLs. Only these slugs exist; anything else 404s.
export const dynamicParams = false;

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  const meta = buildMetadata(
    { path: `/${post.slug}`, title: post.title, description: post.description, keywords: post.categories, image: post.cover },
    { type: "article" },
  );
  return {
    ...meta,
    openGraph: { ...meta.openGraph, type: "article", publishedTime: post.date, images: [{ url: post.cover, alt: coverAlt(post.slug) }] },
    twitter: { ...meta.twitter, images: [post.cover] },
  };
}

export default async function BlogPostPage({ params }: Params) {
  const post = getPost((await params).slug);
  if (!post) notFound();

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    url: absoluteUrl(`/${post.slug}`),
    image: absoluteUrl(post.cover),
    inLanguage: "en",
    datePublished: post.date,
    dateModified: post.date,
    timeRequired: `PT${post.minutesToRead}M`,
    articleSection: post.categories[0],
    author: { "@type": "Organization", name: SITE.name, url: SITE.url },
    publisher: { "@type": "Organization", name: SITE.name, logo: { "@type": "ImageObject", url: absoluteUrl(SITE.logo) } },
    mainEntityOfPage: absoluteUrl(`/${post.slug}`),
  };

  return (
    <article className="bg-white">
      <Container className="pt-8 pb-16 desk:pt-[37px] desk:pb-24">
        <header className="mx-auto max-w-[720px] text-center">
          <h1 className="font-heading text-[26px] leading-[1.3] font-semibold text-[#1d1e20] desk:text-[32px]">{post.title}</h1>
          <p className="mt-3 text-[15px] leading-[1.4] text-[#36344d]">{post.description}</p>
          <p className="mt-3 text-[15px] uppercase">
            <Link href={ROUTES.blog} className="hover:text-primary">
              {post.categories[0]}
            </Link>
          </p>
          <p className="mt-3 text-[15px] text-[#36344d]">
            <time dateTime={post.date}>{formatPostDate(post.date)}</time> · {post.minutesToRead} min read
          </p>
        </header>

        {post.bodyImage && (
          <Image
            src={post.bodyImage}
            alt={bodyImageAlt(post.slug)}
            width={1536}
            height={1024}
            priority
            sizes="(min-width: 920px) 812px, 100vw"
            className="mx-auto mt-10 h-[320px] w-full max-w-[812px] object-cover desk:mt-[84px] desk:h-[344px]"
            style={{ objectPosition: `50% ${post.bodyImagePositionY ?? 50}%` }}
          />
        )}

        {/* Article body: original HTML from the Hostinger post (trusted, first-party content). */}
        <div className="post-body mt-8 desk:mt-[58px]" dangerouslySetInnerHTML={{ __html: post.html }} />
      </Container>

      <JsonLd
        data={[
          articleJsonLd,
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Blog", path: ROUTES.blog },
            { name: post.title, path: `/${post.slug}` },
          ]),
        ]}
      />
    </article>
  );
}
