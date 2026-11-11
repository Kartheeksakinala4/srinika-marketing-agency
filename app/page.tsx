import Image from "next/image";
import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow, SectionHeading } from "@/components/ui/SectionHeading";
import { CaseStudyCards } from "@/components/sections/CaseStudyCards";
import { CtaBand } from "@/components/sections/CtaBand";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { ServiceCards } from "@/components/sections/ServiceCards";
import { TestimonialCards } from "@/components/sections/TestimonialCards";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  HOME_CASE_STUDIES,
  HOME_CTA,
  HOME_HERO,
  HOME_PROCESS,
  HOME_RESULTS,
  HOME_SERVICES,
  HOME_TESTIMONIALS,
} from "@/content/home";
import { PAGE_SEO } from "@/content/seo";
import { telLink, whatsappLink } from "@/content/site";
import { buildMetadata, webPageJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildMetadata(PAGE_SEO.home);

// Mobile order of the stats on the original site: 250+, 24/7, 95%.
const mobileOrder = ["order-1", "order-3 desk:order-2", "order-2 desk:order-3"];

export default function HomePage() {
  return (
    <>
      {/* Hero — 135° gradient #1e105a → #7c3aed */}
      <section id="hero" className="bg-[linear-gradient(135deg,#1e105a,#7c3aed)]">
        <Container className="flex min-h-[631px] flex-col items-center py-[76px] text-center desk:min-h-[588px] desk:pt-[84px] desk:pb-[82px]">
          <p className="text-hero-label">{HOME_HERO.eyebrow}</p>
          <h1 className="mt-3 text-page desk:mt-10 desk:text-[62px] desk:leading-[1.3]">{HOME_HERO.title}</h1>
          <p className="mt-3 max-w-[878px] text-page desk:mt-[42px]">{HOME_HERO.text}</p>
          <Button href={telLink} className="mt-3 desk:mt-[43px]">
            {HOME_HERO.button}
          </Button>
        </Container>
      </section>

      {/* Results that matter */}
      <section id="proof" className="bg-page">
        <Container className="pt-[52px] pb-6 desk:pt-[54px] desk:pb-[60px]">
          <Eyebrow className="text-center">{HOME_RESULTS.eyebrow}</Eyebrow>
          <h2 className="mt-3 text-center text-ink desk:mt-11 desk:pl-[84px] desk:text-left">{HOME_RESULTS.title}</h2>

          <div className="mt-3 grid gap-6 desk:mt-10 desk:grid-cols-2 desk:items-start">
            <div className="text-center desk:pl-20 desk:text-left">
              <p className="desk:pl-[9px]">{HOME_RESULTS.text}</p>
              <dl className="mt-6 flex flex-col gap-6 desk:mt-[68px] desk:gap-[50px]">
                {HOME_RESULTS.stats.map((stat, i) => (
                  <div key={stat.value} className={`flex flex-col-reverse ${mobileOrder[i]}`}>
                    <dt className="text-body-small mt-3 text-indigo desk:mt-6">{stat.label}</dt>
                    <dd className={`font-heading text-[34px] leading-[1.15] font-medium desk:text-[52px] ${i === 0 ? "text-ink" : "text-indigo"}`}>
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="group mx-auto mb-6 w-full max-w-[612px] overflow-hidden rounded-lg shadow-image desk:mb-0 desk:h-[600px]">
              <Image
                src={HOME_RESULTS.image.src}
                alt={HOME_RESULTS.image.alt}
                width={1536}
                height={1024}
                sizes="(min-width: 920px) 612px, 100vw"
                className="h-[437px] w-full object-cover transition-transform duration-500 group-hover:scale-105 desk:h-full"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* Services preview */}
      <section id="services" className="bg-page">
        <Container className="pt-[52px] desk:pt-[88px]">
          <SectionHeading
            eyebrow={HOME_SERVICES.eyebrow}
            title={HOME_SERVICES.title}
            titleClassName="mx-auto max-w-[1092px] desk:mt-[22px]"
          />
          <ServiceCards cards={HOME_SERVICES.cards} viewMore={HOME_SERVICES.viewMore} />
        </Container>
      </section>

      {/* Process */}
      <section id="process" className="bg-page">
        <Container className="pt-[52px] desk:pt-14">
          <SectionHeading eyebrow={HOME_PROCESS.eyebrow} title={HOME_PROCESS.title} />
          <ProcessSteps steps={HOME_PROCESS.steps} />
        </Container>
      </section>

      {/* Case studies */}
      <section id="case-studies" className="bg-page">
        <Container className="pt-6 pb-4 desk:pt-[70px] desk:pb-0">
          <SectionHeading
            eyebrow={HOME_CASE_STUDIES.eyebrow}
            title={HOME_CASE_STUDIES.title}
            intro={HOME_CASE_STUDIES.intro}
            titleClassName="desk:mt-6"
            introClassName="text-ink desk:mt-9"
          />
          <CaseStudyCards items={HOME_CASE_STUDIES.items} />
        </Container>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="bg-page">
        <Container className="pt-6 pb-10 desk:pt-[52px] desk:pb-[77px]">
          <SectionHeading
            eyebrow={HOME_TESTIMONIALS.eyebrow}
            title={HOME_TESTIMONIALS.title}
            intro={HOME_TESTIMONIALS.intro}
            titleClassName="desk:-mt-1"
            introClassName="mx-auto max-w-[1018px] desk:mt-4"
          />
          <div className="mt-6 desk:mt-11">
            <TestimonialCards items={HOME_TESTIMONIALS.items} />
          </div>
        </Container>
      </section>

      <CtaBand
        title={HOME_CTA.title}
        text={HOME_CTA.text}
        button={{ label: HOME_CTA.button, href: whatsappLink(HOME_CTA.whatsappMessage), external: true }}
      />

      <JsonLd data={webPageJsonLd(PAGE_SEO.home)} />
    </>
  );
}
