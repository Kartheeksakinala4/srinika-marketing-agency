import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow, SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { LeadForm } from "@/components/forms/LeadForm";
import { CtaBand } from "@/components/sections/CtaBand";
import { ExpertiseSection } from "@/components/sections/ExpertiseSection";
import { FounderSection } from "@/components/sections/FounderSection";
import { LocationContact } from "@/components/sections/LocationContact";
import { PORTFOLIO_PROJECTS_HEADING, PortfolioProjects } from "@/components/sections/PortfolioProjects";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { ServiceCards } from "@/components/sections/ServiceCards";
import { TestimonialCards } from "@/components/sections/TestimonialCards";
import { HOME_CTA, HOME_PROCESS, HOME_SERVICES, HOME_TESTIMONIALS } from "@/content/home";
import { IMAGES } from "@/content/images";
import { LANDING_HERO, LANDING_PROCESS, LANDING_SEO, LANDING_TESTIMONIALS_ROLE_OVERRIDE, LANDING_WHY } from "@/content/landing";
import { telLink, whatsappLink } from "@/content/site";
import { buildMetadata } from "@/lib/seo";

// Campaign landing page: kept at its original URL, excluded from search results and the sitemap.
export const metadata: Metadata = buildMetadata(LANDING_SEO, { noindex: true });

export default function LandingPage() {
  const testimonials = HOME_TESTIMONIALS.items.map((t) => ({ ...t, role: LANDING_TESTIMONIALS_ROLE_OVERRIDE[t.name] ?? t.role }));
  return (
    <>
      {/* Hero with enquiry form */}
      <section className="bg-lines relative overflow-hidden bg-soft">
        <div aria-hidden className="pointer-events-none absolute top-0 right-0 hidden h-full w-[38%] bg-navy [clip-path:polygon(30%_0,100%_0,100%_100%,70%_100%)] desk:block" />
        <Container className="relative grid items-center gap-12 py-14 desk:min-h-[620px] desk:grid-cols-[1.15fr_0.85fr] desk:py-16">
          <div>
            <Eyebrow>{LANDING_HERO.badge}</Eyebrow>
            <h1 className="mt-5 text-[34px] leading-[1.15] font-bold uppercase desk:text-[54px]">{LANDING_HERO.title}</h1>
            <p className="mt-6 max-w-[600px] text-[17px]">{LANDING_HERO.text}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button href={telLink}>{LANDING_HERO.button}</Button>
              <Button href={whatsappLink()} external variant="dark">
                <WhatsAppIcon className="h-5 w-5" /> Live Chat
              </Button>
            </div>
            <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
              {LANDING_HERO.trust.map((t) => (
                <li key={t} className="flex items-center gap-2 text-[15px] font-semibold text-ink">
                  <CheckCircle2 aria-hidden size={18} className="text-base" /> {t}
                </li>
              ))}
            </ul>
          </div>
          <LeadForm
            subject="New enquiry from /landingpage — Srinika Marketing Agency"
            fields={LANDING_HERO.form.fields}
            submitLabel={LANDING_HERO.form.submitLabel}
            successMessage={LANDING_HERO.form.successMessage}
            className="rounded-[14px] border border-line bg-white p-6 shadow-card-hover desk:p-8"
            buttonClassName="w-full"
          />
        </Container>
      </section>

      <section className="bg-white">
        <Container className="py-20 desk:py-28">
          <SectionHeading eyebrow={HOME_SERVICES.eyebrow} title={HOME_SERVICES.title} />
          <div className="mt-14">
            <ServiceCards cards={HOME_SERVICES.cards} images={[IMAGES.homeService1, IMAGES.homeService2, IMAGES.homeService3]} viewMore={HOME_SERVICES.viewMore} />
          </div>
        </Container>
      </section>

      <section className="bg-white">
        <Container className="pb-20 desk:pb-28">
          <SectionHeading eyebrow={LANDING_PROCESS.eyebrow} title={LANDING_PROCESS.title} className="mb-12" />
          <ProcessSteps steps={HOME_PROCESS.steps} />
        </Container>
      </section>

      <section className="bg-lines bg-soft">
        <Container className="py-20 desk:py-28">
          <SectionHeading eyebrow={PORTFOLIO_PROJECTS_HEADING.eyebrow} title={PORTFOLIO_PROJECTS_HEADING.title} />
          <div className="mt-14">
            <PortfolioProjects />
          </div>
        </Container>
      </section>

      <section className="bg-white">
        <Container className="py-20 desk:py-28">
          <SectionHeading eyebrow={HOME_TESTIMONIALS.eyebrow} title={HOME_TESTIMONIALS.title} intro={HOME_TESTIMONIALS.intro} />
          <div className="mt-12">
            <TestimonialCards items={testimonials} />
          </div>
        </Container>
      </section>

      <FounderSection />
      <ExpertiseSection />

      <section className="bg-white">
        <Container className="py-20 desk:py-28">
          <SectionHeading eyebrow={LANDING_WHY.eyebrow} title={LANDING_WHY.title} />
          <ul className="mt-14 grid gap-7 md:grid-cols-3">
            {LANDING_WHY.items.map((w) => (
              <li key={w.title} className="rounded-[10px] border border-line bg-white p-8 text-center shadow-card transition-all hover:-translate-y-1 hover:shadow-card-hover">
                <span aria-hidden className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border-[6px] border-lavender bg-base text-[30px] text-white shadow-button">
                  {w.icon}
                </span>
                <h3 className="mt-6 text-[20px] font-bold uppercase">{w.title}</h3>
                <p className="mt-2">{w.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <LocationContact />

      <CtaBand title={HOME_CTA.title} text={HOME_CTA.text} button={{ label: HOME_CTA.button, href: whatsappLink(HOME_CTA.whatsappMessage), external: true }} />
    </>
  );
}
