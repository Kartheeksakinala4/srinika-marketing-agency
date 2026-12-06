import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow, SectionHeading } from "@/components/ui/SectionHeading";
import { SlotImage } from "@/components/ui/SlotImage";
import { PostCard } from "@/components/blog/PostCard";
import { LeadForm } from "@/components/forms/LeadForm";
import { PageHero } from "@/components/sections/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { BLOG_PAGE, POSTS } from "@/content/blog";
import { IMAGES } from "@/content/images";
import { PAGE_SEO } from "@/content/seo";
import { SITE } from "@/content/site";
import { absoluteUrl, breadcrumbJsonLd, buildMetadata, webPageJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildMetadata(PAGE_SEO.blog);

const blogJsonLd = {
  "@context": "https://schema.org",
  "@type": "Blog",
  name: PAGE_SEO.blog.title,
  url: absoluteUrl(PAGE_SEO.blog.path),
  publisher: { "@type": "Organization", name: SITE.name },
  blogPost: POSTS.map((p) => ({ "@type": "BlogPosting", headline: p.title, url: absoluteUrl(`/${p.slug}`), datePublished: p.date })),
};

export default function BlogPage() {
  const f = BLOG_PAGE.featured;
  return (
    <>
      <PageHero breadcrumb="Blog" eyebrow={BLOG_PAGE.eyebrow} title={BLOG_PAGE.title} text={BLOG_PAGE.intro} image={IMAGES.blogHero} />

      {/* Featured article */}
      <section className="bg-white">
        <Container className="grid items-center gap-10 py-20 desk:grid-cols-[1.1fr_0.9fr] desk:gap-14 desk:py-28">
          <div className="relative">
            <SlotImage
              slot={{ ...IMAGES.blogFeatured, alt: f.imageAlt }}
              sizes="(min-width: 920px) 620px, 100vw"
              className="aspect-[4/3] w-full rounded-[14px] shadow-image"
            />
            <span aria-hidden className="absolute -right-4 -bottom-4 -z-10 h-full w-full rounded-[14px] border-2 border-dashed border-base/40" />
          </div>
          <div>
            <Eyebrow>{f.label}</Eyebrow>
            <h2 className="mt-5 uppercase">{f.title}</h2>
            <p className="mt-5">{f.text}</p>
            <Button href={f.href} className="mt-8">
              {f.button} <ArrowRight aria-hidden size={18} />
            </Button>
          </div>
        </Container>
      </section>

      <section id="latest-articles" className="bg-lines scroll-mt-28 bg-soft">
        <Container className="py-20 desk:py-28">
          <SectionHeading eyebrow={BLOG_PAGE.latest.eyebrow} title={BLOG_PAGE.latest.title} intro={BLOG_PAGE.latest.intro} />
          <div className="mt-14 grid gap-7 md:grid-cols-3">
            {POSTS.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        </Container>
      </section>

      {/* Newsletter (reference "contact us" dark section) */}
      <section className="relative overflow-hidden bg-navy">
        <div aria-hidden className="pointer-events-none absolute -right-24 -bottom-32 h-80 w-80 rounded-full border-[46px] border-white/10" />
        <Container className="relative grid gap-10 py-20 desk:grid-cols-2 desk:items-center desk:py-28">
          <SectionHeading
            eyebrow={BLOG_PAGE.newsletter.eyebrow}
            title={
              <>
                Get the Latest <span className="text-hero-label">Digital Marketing</span> Insights
              </>
            }
            intro={BLOG_PAGE.newsletter.intro}
            align="left"
            dark
          />
          <LeadForm
            theme="dark"
            subject="New newsletter sign-up — Srinika Marketing Agency blog"
            submitLabel="Send Now"
            successMessage={BLOG_PAGE.newsletter.successMessage}
            fields={[{ name: "email", label: "Your Email", placeholder: "Enter your business email", type: "email", required: true, autoComplete: "email" }]}
          />
        </Container>
      </section>

      <JsonLd
        data={[
          webPageJsonLd(PAGE_SEO.blog),
          blogJsonLd,
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Blog", path: PAGE_SEO.blog.path },
          ]),
        ]}
      />
    </>
  );
}
