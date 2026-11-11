import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow, SectionHeading } from "@/components/ui/SectionHeading";
import { CtaBand } from "@/components/sections/CtaBand";
import { PortfolioProjects, PortfolioProjectsHeading } from "@/components/sections/PortfolioProjects";
import { JsonLd } from "@/components/seo/JsonLd";
import { PORTFOLIO_ACHIEVEMENTS, PORTFOLIO_CASE_STUDIES, PORTFOLIO_CTA, PORTFOLIO_HERO } from "@/content/portfolio";
import { PAGE_SEO } from "@/content/seo";
import { mailLink } from "@/content/site";
import { breadcrumbJsonLd, buildMetadata, webPageJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildMetadata(PAGE_SEO.portfolio);

export default function PortfolioPage() {
  return (
    <>
      <section id="hero" className="bg-page">
        <Container className="pt-[92px] pb-[60px] text-center desk:min-h-[553px] desk:pt-[70px]">
          <Eyebrow>{PORTFOLIO_HERO.eyebrow}</Eyebrow>
          <h1 className="mx-auto mt-3 max-w-[1000px] text-ink desk:mt-6">{PORTFOLIO_HERO.title}</h1>
          <p className="mx-auto mt-3 max-w-[878px] desk:mt-10">{PORTFOLIO_HERO.text}</p>
          <Button href={PORTFOLIO_HERO.button.href} className="mt-3 desk:mt-11 desk:min-w-[332px]">
            {PORTFOLIO_HERO.button.label}
          </Button>
        </Container>
      </section>

      <section id="portfolio" className="bg-page">
        <Container className="pt-[30px] desk:pt-[41px]">
          <PortfolioProjectsHeading />
          <PortfolioProjects />
        </Container>
      </section>

      <section id="casestudy" className="scroll-mt-28 bg-page">
        <Container className="pt-6 desk:pt-[70px]">
          <SectionHeading
            eyebrow={PORTFOLIO_CASE_STUDIES.eyebrow}
            title={PORTFOLIO_CASE_STUDIES.title}
            intro={PORTFOLIO_CASE_STUDIES.intro}
            introClassName="mx-auto max-w-[650px] text-ink desk:text-left"
          />
          <div className="mx-auto flex max-w-[1100px] flex-col gap-[18px] px-5 py-[30px]">
            {PORTFOLIO_CASE_STUDIES.items.map((cs) => (
              <article key={cs.headline} className="rounded-[14px] border-l-[5px] border-violet bg-card px-[30px] py-7">
                <div className="mb-[14px] flex flex-wrap items-center gap-[10px]">
                  <span className="rounded-2xl bg-violet px-[14px] py-[5px] font-heading text-[12px] font-bold text-white">{cs.industry}</span>
                  <span className="text-[13px] text-muted">{cs.services}</span>
                </div>
                <h3 className="mb-3 font-heading text-[21px] leading-[1.35] font-bold text-navy">{cs.headline}</h3>
                <p className="text-[14.5px] leading-[1.75] text-[#4a4864]">{cs.story}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section id="proof" className="bg-page">
        <Container className="pt-[52px] pb-12 desk:pt-[88px] desk:pb-[78px]">
          <SectionHeading eyebrow={PORTFOLIO_ACHIEVEMENTS.eyebrow} title={PORTFOLIO_ACHIEVEMENTS.title} titleClassName="desk:mt-9" />
          <dl className="mx-auto mt-3 grid max-w-[1074px] gap-8 text-center md:grid-cols-3 desk:mt-11 desk:gap-[30px]">
            {PORTFOLIO_ACHIEVEMENTS.items.map((a) => (
              <div key={a.value} className="flex flex-col">
                <dd className="order-1 font-heading text-[34px] leading-[1.15] font-medium desk:text-[52px]">{a.value}</dd>
                <dt className="text-body-small order-2 mt-6 font-bold">{a.label}</dt>
                <dd className="text-body-small order-3 mt-[18px]">{a.text}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <CtaBand compact title={PORTFOLIO_CTA.title} text={PORTFOLIO_CTA.text} button={{ label: PORTFOLIO_CTA.button, href: mailLink }} />

      <JsonLd
        data={[
          webPageJsonLd(PAGE_SEO.portfolio),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Portfolio & Case Studies", path: PAGE_SEO.portfolio.path },
          ]),
        ]}
      />
    </>
  );
}
