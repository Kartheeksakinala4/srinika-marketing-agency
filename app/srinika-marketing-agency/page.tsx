import Image from "next/image";
import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { ExpertiseSection } from "@/components/sections/ExpertiseSection";
import { FounderSection } from "@/components/sections/FounderSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { ABOUT_CTA, ABOUT_HERO, PHILOSOPHY, WHAT_WE_DO } from "@/content/about";
import { PAGE_SEO } from "@/content/seo";
import { mailLink, whatsappLink } from "@/content/site";
import { breadcrumbJsonLd, buildMetadata, webPageJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildMetadata(PAGE_SEO.about);

export default function AboutPage() {
  return (
    <>
      {/* Hero: text left, image right */}
      <section id="hero" className="bg-page">
        <Container className="grid gap-6 pt-[80px] pb-6 desk:min-h-[688px] desk:grid-cols-2 desk:items-start desk:pt-14 desk:pb-[22px]">
          <div className="text-center desk:pl-20 desk:text-left">
            <Eyebrow>{ABOUT_HERO.eyebrow}</Eyebrow>
            <h1 className="mt-3 text-ink desk:mt-4 desk:max-w-[440px] desk:text-[62px] desk:leading-[1.3]">{ABOUT_HERO.title}</h1>
            <p className="mt-3 desk:mt-6">{ABOUT_HERO.text}</p>
            <Button href={mailLink} variant="dark" className="mt-3 desk:mt-[39px] desk:min-h-[53px]">
              {ABOUT_HERO.button}
            </Button>
          </div>
          <div className="group mx-auto w-full max-w-[612px] overflow-hidden rounded-lg desk:mt-[50px]">
            <Image
              src={ABOUT_HERO.image.src}
              alt={ABOUT_HERO.image.alt}
              width={1536}
              height={1024}
              priority
              sizes="(min-width: 920px) 612px, 100vw"
              className="h-[437px] w-full object-cover transition-transform duration-500 group-hover:scale-105 desk:h-[600px]"
            />
          </div>
        </Container>
      </section>

      <FounderSection />
      <ExpertiseSection />

      {/* What we do */}
      <section className="bg-page">
        <div className="mx-auto max-w-[780px] px-5 py-[30px] text-center desk:pt-[41px] desk:pb-5">
          <p className="mb-[10px] text-[16px] font-semibold tracking-[0.5px] text-eyebrow">{WHAT_WE_DO.eyebrow}</p>
          <h2 className="mx-auto mb-[18px] font-body text-[30px] leading-[1.35] font-semibold text-[#1a1a2e]">{WHAT_WE_DO.title}</h2>
          <p className="mx-auto mb-[30px] leading-[1.8] text-muted">{WHAT_WE_DO.text}</p>
          <Button href={WHAT_WE_DO.button.href} variant="violet" className="px-[34px] font-body">
            {WHAT_WE_DO.button.label}
          </Button>
        </div>
      </section>

      {/* Philosophy */}
      <section id="philosophy" className="bg-page">
        <Container className="pt-[76px] pb-12 text-center desk:pt-[70px] desk:pb-[63px]">
          <Eyebrow>{PHILOSOPHY.eyebrow}</Eyebrow>
          <h2 className="mx-auto mt-3 max-w-[700px] text-ink desk:mt-6">{PHILOSOPHY.title}</h2>
          <p className="mx-auto mt-3 max-w-[700px] text-[13px] leading-[1.4] desk:mt-[34px] desk:text-[16px] desk:leading-[1.3]">{PHILOSOPHY.text}</p>
        </Container>
      </section>

      {/* Split CTA band */}
      <section id="cta" className="bg-indigo">
        <Container className="flex min-h-[290px] flex-col items-center justify-center gap-6 py-9 text-center desk:min-h-[272px] desk:flex-row desk:justify-between desk:px-20 desk:text-left">
          <div className="max-w-[732px]">
            <h3 className="text-page">{ABOUT_CTA.title}</h3>
            <p className="mt-6 text-[13px] leading-[1.4] text-page desk:text-[16px] desk:leading-[1.3]">{ABOUT_CTA.text}</p>
          </div>
          <Button href={whatsappLink()} external className="shrink-0 bg-primary-hover hover:bg-primary hover:text-white desk:mr-[78px]">
            {ABOUT_CTA.button}
          </Button>
        </Container>
      </section>

      <JsonLd
        data={[
          webPageJsonLd(PAGE_SEO.about),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "About Us", path: PAGE_SEO.about.path },
          ]),
        ]}
      />
    </>
  );
}
