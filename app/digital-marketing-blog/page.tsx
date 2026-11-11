import Image from "next/image";
import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PostCard } from "@/components/blog/PostCard";
import { LeadForm } from "@/components/forms/LeadForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { BLOG_PAGE, POSTS } from "@/content/blog";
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
  blogPost: POSTS.map((p) => ({
    "@type": "BlogPosting",
    headline: p.title,
    url: absoluteUrl(`/${p.slug}`),
    datePublished: p.date,
  })),
};

export default function BlogPage() {
  const f = BLOG_PAGE.featured;
  return (
    <>
      <section className="bg-page">
        <Container className="pt-10 pb-10 text-center desk:pt-[80px] desk:pb-[46px]">
          <p className="font-bold text-primary">{BLOG_PAGE.eyebrow}</p>
          <h1 className="mt-4 text-ink desk:mt-8">{BLOG_PAGE.title}</h1>
          <p className="mx-auto mt-4 max-w-[1056px] desk:mt-10">{BLOG_PAGE.intro}</p>

          {/* Featured article */}
          <div className="mt-8 grid items-start gap-6 text-center desk:mt-[51px] desk:grid-cols-[611px_433px] desk:justify-between desk:px-20 desk:text-left">
            <div className="group overflow-hidden shadow-image desk:mt-4">
              <Image
                src={f.image}
                alt={f.imageAlt}
                width={1200}
                height={896}
                priority
                sizes="(min-width: 920px) 611px, 100vw"
                className="h-[246px] w-full object-cover transition-transform duration-500 group-hover:scale-105 desk:h-[458px]"
              />
            </div>
            <div className="rounded-[28px] bg-card px-6 py-6 shadow-card-xl desk:min-h-[501px] desk:px-9 desk:pt-14 desk:pb-8">
              <p>{f.label}</p>
              <h2 className="mt-2 text-ink desk:mt-[14px] desk:text-[36px] desk:leading-[1.3]">{f.title}</h2>
              <p className="text-body-small mt-5 desk:mt-[26px]">{f.text}</p>
              <Button href={f.href} variant="dark" className="mt-7 desk:mt-10 desk:ml-[99px] desk:min-h-[53px]">
                {f.button}
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <section id="latest-articles" className="scroll-mt-28 bg-page">
        <Container className="pt-4 pb-16 desk:pt-[14px] desk:pb-24">
          <div className="text-center">
            <p className="font-bold text-primary">{BLOG_PAGE.latest.eyebrow}</p>
            <h2 className="mt-4 text-ink desk:mt-[23px]">{BLOG_PAGE.latest.title}</h2>
            <p className="mt-4 text-[#1d1e20] desk:mt-[37px]">{BLOG_PAGE.latest.intro}</p>
          </div>
          <div className="mt-10 grid gap-10 md:grid-cols-3 md:gap-6 desk:mt-12 desk:gap-[30px]">
            {POSTS.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        </Container>
      </section>

      {/* Newsletter */}
      <section className="bg-[linear-gradient(150deg,#0d0b26,#1e105a)]">
        <Container className="py-[64px] text-center desk:min-h-[557px] desk:py-[70px]">
          <p className="text-hero-label">{BLOG_PAGE.newsletter.eyebrow}</p>
          <h2 className="mx-auto mt-10 max-w-[1056px] text-primary desk:mt-6">
            <span className="text-white">Get the Latest </span>Digital Marketing <span className="text-white">Insights</span>
          </h2>
          <p className="mx-auto mt-6 max-w-[1056px] text-page">{BLOG_PAGE.newsletter.intro}</p>
          <LeadForm
            theme="dark"
            subject="New newsletter sign-up — Srinika Marketing Agency blog"
            submitLabel="Send Now"
            successMessage={BLOG_PAGE.newsletter.successMessage}
            fields={[{ name: "email", label: "Your Email", placeholder: "Enter your business email", type: "email", required: true, autoComplete: "email" }]}
            className="mx-auto mt-6 max-w-[1056px] text-left"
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
