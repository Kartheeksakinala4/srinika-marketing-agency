import type { Metadata } from "next";
import { Award, Briefcase, Smile } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SlotImage } from "@/components/ui/SlotImage";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { PORTFOLIO_PROJECTS_HEADING, PortfolioProjects } from "@/components/sections/PortfolioProjects";
import { StatsBand } from "@/components/sections/StatsBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { IMAGES } from "@/content/images";
import { PORTFOLIO_ACHIEVEMENTS, PORTFOLIO_CASE_STUDIES, PORTFOLIO_CTA, PORTFOLIO_HERO } from "@/content/portfolio";
import { PAGE_SEO } from "@/content/seo";
import { ROUTES, mailLink } from "@/content/site";
import { breadcrumbJsonLd, buildMetadata, webPageJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildMetadata(PAGE_SEO.portfolio);

const ACHIEVEMENT_ICONS = [Briefcase, Smile, Award];

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        breadcrumb="Portfolio & Case Studies"
        eyebrow={PORTFOLIO_HERO.eyebrow}
        title={PORTFOLIO_HERO.title}
        text={PORTFOLIO_HERO.text}
        actions={<Button href={PORTFOLIO_HERO.button.href}>{PORTFOLIO_HERO.button.label}</Button>}
      />

      {/* "Our Work / Portfolio" overview graphic, shown large so its text stays readable. */}
      <section className="bg-white">
        <Container className="pt-16 pb-10 desk:pt-24 desk:pb-16">
          <a href={IMAGES.portfolioHero.src ?? "#"} target="_blank" rel="noopener noreferrer" className="group relative block">
            <span aria-hidden className="absolute -right-3 -bottom-3 h-full w-full rounded-[18px] bg-base" />
            <SlotImage
              slot={IMAGES.portfolioHero}
              width={1600}
              height={900}
              sizes="(min-width: 1232px) 1200px, 100vw"
              className="relative aspect-video w-full rounded-[18px] border-[6px] border-white shadow-image"
            />
            <span className="sr-only">Open the portfolio overview at full size</span>
          </a>
        </Container>
      </section>

      <section id="portfolio" className="bg-lines bg-soft">
        <Container className="py-20 desk:py-28">
          <SectionHeading eyebrow={PORTFOLIO_PROJECTS_HEADING.eyebrow} title={PORTFOLIO_PROJECTS_HEADING.title} />
          <div className="mt-14">
            <PortfolioProjects />
          </div>
        </Container>
      </section>

      <section id="casestudy" className="scroll-mt-28 bg-white">
        <Container className="py-20 desk:py-28">
          <div className="flex flex-col gap-6 desk:flex-row desk:items-end desk:justify-between">
            <SectionHeading eyebrow={PORTFOLIO_CASE_STUDIES.eyebrow} title={PORTFOLIO_CASE_STUDIES.title} intro={PORTFOLIO_CASE_STUDIES.intro} align="left" className="max-w-[760px]" />
            <Button href={ROUTES.contact} className="shrink-0">
              Get In Touch
            </Button>
          </div>
          <div className="mt-12 space-y-6">
            {PORTFOLIO_CASE_STUDIES.items.map((cs, i) => (
              <article key={cs.headline} className="grid gap-6 rounded-[14px] border border-line bg-white p-6 shadow-card transition-shadow hover:shadow-card-hover md:grid-cols-[120px_1fr] desk:p-8">
                <span aria-hidden className="text-outline-violet text-[64px] leading-none font-bold">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="rounded-full bg-base px-4 py-1 text-[13px] font-bold text-white uppercase">{cs.industry}</span>
                    <span className="text-[14px]">{cs.services}</span>
                  </div>
                  <h3 className="mt-4 text-[22px] leading-[1.35] font-bold uppercase">{cs.headline}</h3>
                  <p className="mt-3">{cs.story}</p>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <div id="proof">
        <StatsBand
          eyebrow={PORTFOLIO_ACHIEVEMENTS.eyebrow}
          title={PORTFOLIO_ACHIEVEMENTS.title}
          stats={PORTFOLIO_ACHIEVEMENTS.items.map((a, i) => ({ value: a.value, label: a.label, text: a.text, icon: ACHIEVEMENT_ICONS[i] }))}
        />
      </div>

      <CtaBand title={PORTFOLIO_CTA.title} text={PORTFOLIO_CTA.text} button={{ label: PORTFOLIO_CTA.button, href: mailLink }} />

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
