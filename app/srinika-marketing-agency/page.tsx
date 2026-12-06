import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SlotImage } from "@/components/ui/SlotImage";
import { CtaBand } from "@/components/sections/CtaBand";
import { ExpertiseSection } from "@/components/sections/ExpertiseSection";
import { FounderSection } from "@/components/sections/FounderSection";
import { Marquee } from "@/components/sections/Marquee";
import { PageHero } from "@/components/sections/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { ABOUT_CTA, ABOUT_HERO, PHILOSOPHY, WHAT_WE_DO } from "@/content/about";
import { IMAGES } from "@/content/images";
import { PAGE_SEO } from "@/content/seo";
import { mailLink, whatsappLink } from "@/content/site";
import { breadcrumbJsonLd, buildMetadata, webPageJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildMetadata(PAGE_SEO.about);

export default function AboutPage() {
  return (
    <>
      <PageHero
        breadcrumb="About Us"
        eyebrow={ABOUT_HERO.eyebrow}
        title={ABOUT_HERO.title}
        text={ABOUT_HERO.text}
        image={IMAGES.aboutHero}
        actions={<Button href={mailLink}>{ABOUT_HERO.button}</Button>}
      />

      <FounderSection />
      <ExpertiseSection />

      {/* What we do */}
      <section className="bg-white">
        <Container className="py-20 text-center desk:py-28">
          <SectionHeading eyebrow={WHAT_WE_DO.eyebrow} title={WHAT_WE_DO.title} intro={WHAT_WE_DO.text} />
          <Button href={WHAT_WE_DO.button.href} className="mt-9">
            {WHAT_WE_DO.button.label} <ArrowRight aria-hidden size={18} />
          </Button>
        </Container>
      </section>

      <Marquee words={["Strategy", "SEO", "Web Development", "Performance Marketing", "Branding"]} />

      {/* Why businesses choose us */}
      <section id="philosophy" className="bg-lines bg-soft">
        <Container className="grid items-center gap-12 py-20 desk:grid-cols-2 desk:gap-16 desk:py-28">
          <div>
            <SectionHeading eyebrow={PHILOSOPHY.eyebrow} title={PHILOSOPHY.title} align="left" />
            <p className="mt-6 text-[17px] leading-[1.8]">{PHILOSOPHY.text}</p>
          </div>
          <div className="relative">
            <SlotImage slot={IMAGES.aboutWhyChoose} sizes="(min-width: 920px) 560px, 90vw" className="aspect-square w-full rounded-[24px] rounded-br-[90px] shadow-image" />
          </div>
        </Container>
      </section>

      <CtaBand title={ABOUT_CTA.title} text={ABOUT_CTA.text} button={{ label: ABOUT_CTA.button, href: whatsappLink(), external: true }} />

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
