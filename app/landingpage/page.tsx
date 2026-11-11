import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { LeadForm } from "@/components/forms/LeadForm";
import { CtaBand } from "@/components/sections/CtaBand";
import { ExpertiseSection } from "@/components/sections/ExpertiseSection";
import { FounderSection } from "@/components/sections/FounderSection";
import { LocationContact } from "@/components/sections/LocationContact";
import { PortfolioProjects, PortfolioProjectsHeading } from "@/components/sections/PortfolioProjects";
import { ServiceCards } from "@/components/sections/ServiceCards";
import { HOME_CTA, HOME_PROCESS, HOME_SERVICES, HOME_TESTIMONIALS } from "@/content/home";
import { LANDING_HERO, LANDING_PROCESS, LANDING_SEO, LANDING_TESTIMONIALS_ROLE_OVERRIDE, LANDING_WHY } from "@/content/landing";
import { telLink, whatsappLink } from "@/content/site";
import { buildMetadata } from "@/lib/seo";

// Ad/campaign landing page: kept at its original URL so existing links keep working,
// but excluded from search results and the sitemap because it repeats other pages.
export const metadata: Metadata = buildMetadata(LANDING_SEO, { noindex: true });

export default function LandingPage() {
  return (
    <>
      {/* Hero with enquiry form */}
      <section className="bg-page">
        <div className="relative overflow-hidden bg-[linear-gradient(180deg,#f3f1fd_0%,#ffffff_100%)]">
          <div aria-hidden className="pointer-events-none absolute -top-[180px] -right-[140px] h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(124,92,255,0.18)_0%,rgba(124,92,255,0)_70%)]" />
          <div aria-hidden className="pointer-events-none absolute -bottom-[160px] -left-[120px] h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,rgba(47,191,143,0.14)_0%,rgba(47,191,143,0)_70%)]" />
          <Container className="relative grid gap-10 pt-12 pb-10 desk:grid-cols-[1fr_400px] desk:gap-12 desk:pt-10 desk:pb-6">
            <div className="desk:pt-[90px]">
              <span className="mb-5 inline-block rounded-[20px] bg-lavender px-4 py-[7px] font-heading text-[12.5px] font-semibold text-violet">
                {LANDING_HERO.badge}
              </span>
              <h1 className="mb-[18px] max-w-[780px] font-heading text-[32px] leading-[1.2] font-bold text-navy desk:text-[46px]">{LANDING_HERO.title}</h1>
              <p className="max-w-[600px] text-[17px] leading-[1.7] text-muted">{LANDING_HERO.text}</p>
              <Button href={telLink} className="mt-8 min-w-[259px] text-[16px] desk:min-h-[50px]">
                {LANDING_HERO.button}
              </Button>
              <ul className="mt-10 flex flex-wrap gap-x-10 gap-y-3">
                {LANDING_HERO.trust.map((t) => (
                  <li key={t} className="flex items-center gap-2 text-[13.5px] font-medium text-muted">
                    <span aria-hidden className="inline-block h-1.5 w-1.5 rounded-full bg-[#2fbf8f]" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <LeadForm
              subject="New enquiry from /landingpage — Srinika Marketing Agency"
              fields={LANDING_HERO.form.fields}
              submitLabel={LANDING_HERO.form.submitLabel}
              successMessage={LANDING_HERO.form.successMessage}
              buttonClassName="desk:ml-auto desk:flex"
            />
          </Container>
        </div>
      </section>

      {/* Services preview (same as homepage) */}
      <section className="bg-page">
        <Container className="pt-[52px] desk:pt-[88px]">
          <SectionHeading eyebrow={HOME_SERVICES.eyebrow} title={HOME_SERVICES.title} titleClassName="mx-auto max-w-[1092px] desk:mt-[22px]" />
          <ServiceCards cards={HOME_SERVICES.cards} viewMore={HOME_SERVICES.viewMore} />
        </Container>
      </section>

      {/* Process (landing-page variant) */}
      <section className="bg-page">
        <Container className="py-4">
          <div className="mx-auto max-w-[1100px] rounded-[28px] bg-[#f7f6fc] px-5 py-[60px]">
            <p className="mb-[10px] text-center text-[15px] font-semibold tracking-[0.5px] text-violet">{LANDING_PROCESS.eyebrow}</p>
            <h2 className="mb-[50px] font-heading text-[24px] leading-[1.3] font-bold text-navy desk:text-[28px]">{LANDING_PROCESS.title}</h2>
            <ol className="grid gap-8 md:grid-cols-3">
              {HOME_PROCESS.steps.map((s, i) => (
                <li key={s.number} className="relative px-1.5">
                  <span className="mb-[18px] flex h-[52px] w-[52px] items-center justify-center rounded-full bg-[linear-gradient(135deg,#7c5cff_0%,#2a2464_100%)] font-heading text-[18px] font-bold text-white shadow-[0_8px_18px_rgba(124,92,255,0.28)]">
                    {s.number}
                  </span>
                  {i < HOME_PROCESS.steps.length - 1 && (
                    <span
                      aria-hidden
                      className="absolute top-[26px] left-full hidden h-0.5 w-8 bg-[repeating-linear-gradient(90deg,#c9c2f5_0_6px,transparent_6px_12px)] md:block"
                    />
                  )}
                  <h3 className="mb-[10px] font-heading text-[18px] leading-[1.3] font-semibold text-navy">{s.title}</h3>
                  <p className="text-[15px] leading-[1.65] text-muted">{s.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      {/* Portfolio */}
      <section className="bg-page">
        <Container className="pt-[30px] pb-6 desk:pt-[41px]">
          <PortfolioProjectsHeading />
          <PortfolioProjects />
        </Container>
      </section>

      {/* Testimonials (landing-page variant) */}
      <section className="bg-page">
        <Container className="py-4">
          <div className="mx-auto max-w-[1100px] rounded-[28px] bg-[#f7f6fc] px-5 py-[60px]">
            <p className="mb-[10px] text-center text-[15px] font-semibold tracking-[0.5px] text-violet">{HOME_TESTIMONIALS.eyebrow}</p>
            <h2 className="mb-[14px] text-center font-heading text-[28px] leading-[1.3] font-bold text-navy">{HOME_TESTIMONIALS.title}</h2>
            <p className="mb-9 text-center text-[15px] leading-[1.7] text-muted">{HOME_TESTIMONIALS.intro}</p>
            <div className="mx-auto grid max-w-[460px] gap-[22px] min-[901px]:max-w-none min-[901px]:grid-cols-3">
              {HOME_TESTIMONIALS.items.map((t) => (
                <figure key={t.name} className="flex flex-col rounded-[14px] border border-line bg-white p-[26px]">
                  <span aria-hidden className="mb-2 font-serif text-[26px] leading-none text-[#c9c2f5]">
                    &quot;
                  </span>
                  <blockquote className="mb-[18px] grow text-[13.5px] leading-[1.7] text-[#4a4864]">{t.quote}</blockquote>
                  <figcaption>
                    <p className="font-heading text-[13px] font-semibold text-navy">{t.name}</p>
                    <p className="mt-0.5 text-[12px] text-violet">{LANDING_TESTIMONIALS_ROLE_OVERRIDE[t.name] ?? t.role}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <FounderSection />
      <ExpertiseSection />

      {/* Why choose us */}
      <section className="bg-white">
        <div className="mx-auto max-w-[1140px] px-5 py-[60px]">
          <p className="mb-[10px] text-[15px] font-semibold tracking-[0.5px] text-violet">{LANDING_WHY.eyebrow}</p>
          <h2 className="mb-[50px] font-heading text-[24px] leading-[1.3] font-bold text-navy desk:text-[28px]">{LANDING_WHY.title}</h2>
          <ul className="grid gap-5 md:grid-cols-3">
            {LANDING_WHY.items.map((w) => (
              <li
                key={w.title}
                className="rounded-xl border border-line bg-white p-6 transition-[box-shadow,transform] duration-150 hover:-translate-y-[3px] hover:shadow-[0_10px_22px_rgba(42,36,100,0.1)]"
              >
                <span aria-hidden className="mb-[14px] flex h-[42px] w-[42px] items-center justify-center rounded-[10px] bg-[linear-gradient(135deg,#eeedfe_0%,#e4e1f4_100%)] text-[19px] text-violet">
                  {w.icon}
                </span>
                <h3 className="mb-1.5 font-heading text-[14.5px] leading-[1.3] font-semibold text-navy">{w.title}</h3>
                <p className="text-[13px] leading-[1.6] text-[#6a6884]">{w.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <LocationContact />

      <CtaBand
        title={HOME_CTA.title}
        text={HOME_CTA.text}
        button={{ label: HOME_CTA.button, href: whatsappLink(HOME_CTA.whatsappMessage), external: true }}
      />
    </>
  );
}
