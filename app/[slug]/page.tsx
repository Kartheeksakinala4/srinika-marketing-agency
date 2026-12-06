import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarDays, ChevronRight, Clock } from "lucide-react";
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
      <header className="bg-lines bg-soft">
        <Container className="py-14 text-center desk:py-20">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center justify-center gap-1.5 text-[14px]">
            <Link href="/" className="hover:text-base">
              Home
            </Link>
            <ChevronRight aria-hidden size={14} />
            <Link href={ROUTES.blog} className="hover:text-base">
              Blog
            </Link>
            <ChevronRight aria-hidden size={14} />
            <span aria-current="page" className="font-medium text-base">
              {post.name}
            </span>
          </nav>
          <Link href={ROUTES.blog} className="mt-6 inline-block rounded-full bg-base px-4 py-1 text-[13px] font-semibold tracking-wide text-white uppercase">
            {post.categories[0]}
          </Link>
          <h1 className="mx-auto mt-5 max-w-[900px] text-[32px] leading-[1.2] font-bold uppercase desk:text-[50px]">{post.title}</h1>
          <p className="mx-auto mt-5 max-w-[760px] text-[17px]">{post.description}</p>
          <p className="mt-5 flex items-center justify-center gap-5 text-[14px]">
            <span className="flex items-center gap-1.5">
              <CalendarDays aria-hidden size={15} className="text-base" /> <time dateTime={post.date}>{formatPostDate(post.date)}</time>
            </span>
            <span className="flex items-center gap-1.5">
              <Clock aria-hidden size={15} className="text-base" /> {post.minutesToRead} min read
            </span>
          </p>
        </Container>
      </header>

      <Container className="py-14 desk:py-20">
        <div className="mx-auto max-w-[860px]">
          {post.bodyImage && (
            <Image
              src={post.bodyImage}
              alt={bodyImageAlt(post.slug)}
              width={1536}
              height={1024}
              priority
              sizes="(min-width: 920px) 860px, 100vw"
              className="mb-12 aspect-[16/8] w-full rounded-[14px] object-cover shadow-image"
              style={{ objectPosition: `50% ${post.bodyImagePositionY ?? 50}%` }}
            />
          )}
          {/* Article body: original HTML from the migrated post (trusted, first-party content). */}
          <div className="post-body" dangerouslySetInnerHTML={{ __html: post.html }} />
          <div className="mt-14 flex flex-col items-start gap-4 rounded-[14px] bg-navy p-8 text-white sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[20px] font-bold uppercase">{SITE.name}</p>
            <Link href={ROUTES.contact} className="inline-flex min-h-[52px] items-center rounded-full bg-base px-8 font-semibold text-white transition-colors hover:bg-white hover:text-navy">
              Get In Touch
            </Link>
          </div>
        </div>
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
