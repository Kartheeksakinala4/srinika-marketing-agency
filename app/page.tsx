import type { Metadata } from "next";
import { ArrowRight, Headset, Smile, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SlotImage } from "@/components/ui/SlotImage";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { CaseStudyCards } from "@/components/sections/CaseStudyCards";
import { CtaBand } from "@/components/sections/CtaBand";
import { Marquee } from "@/components/sections/Marquee";
import { PageHero } from "@/components/sections/PageHero";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { ServiceCards } from "@/components/sections/ServiceCards";
import { TestimonialCards } from "@/components/sections/TestimonialCards";
import { JsonLd } from "@/components/seo/JsonLd";
import { HOME_CASE_STUDIES, HOME_CTA, HOME_HERO, HOME_PROCESS, HOME_RESULTS, HOME_SERVICES, HOME_TESTIMONIALS } from "@/content/home";
import { IMAGES } from "@/content/images";
import { PAGE_SEO } from "@/content/seo";
import { ROUTES, telLink, whatsappLink } from "@/content/site";
import { buildMetadata, webPageJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildMetadata(PAGE_SEO.home);

const STAT_ICONS = [TrendingUp, Smile, Headset];

export default function HomePage() {
  return (
    <>
      <PageHero
        eyebrow={HOME_HERO.eyebrow}
        title={
          <>
            Grow Your Business with Digital Marketing <span className="text-base">That Delivers Results</span>
          </>
        }
        text={HOME_HERO.text}
        image={IMAGES.homeHero}
        badge={{ value: HOME_RESULTS.stats[0].value, label: "Businesses Helped" }}
        actions={
          <>
            <Button href={telLink}>{HOME_HERO.button}</Button>
            <Button href={whatsappLink()} external variant="dark">
              <WhatsAppIcon className="h-5 w-5" /> Live Chat
            </Button>
          </>
        }
      />

      {/* About / results */}
      <section id="about" className="bg-white">
        <Container className="grid items-center gap-14 py-20 desk:grid-cols-2 desk:gap-16 desk:py-28">
          <div className="bg-dots relative pb-24 pl-2 desk:pb-28">
            <div className="relative mr-10 desk:mr-16">
              <SlotImage slot={IMAGES.homeAboutMain} sizes="(min-width: 920px) 480px, 90vw" className="aspect-square w-full rounded-[10px] shadow-image" />
              <span aria-hidden className="absolute top-0 -right-5 h-[70%] w-3 rounded bg-base" />
            </div>
            <div className="absolute right-0 bottom-0 w-[52%] rounded-[10px] border-[8px] border-white shadow-image">
              <SlotImage slot={IMAGES.homeAboutSecondary} sizes="260px" className="aspect-square w-full rounded-[4px]" />
            </div>
            <div className="absolute bottom-6 left-0 hidden items-center gap-3 rounded-full sm:flex border-2 border-base bg-white px-5 py-3 shadow-card">
              <Headset aria-hidden className="h-8 w-8 text-base" strokeWidth={1.6} />
              <div>
                <p className="text-[26px] leading-none font-bold text-ink">{HOME_RESULTS.stats[2].value}</p>
                <p className="text-[11px] font-semibold tracking-wide uppercase">{HOME_RESULTS.stats[2].label}</p>
              </div>
            </div>
          </div>

          <div>
            <SectionHeading eyebrow={HOME_RESULTS.eyebrow} title={HOME_RESULTS.title} align="left" />
            <p className="mt-6">{HOME_RESULTS.text}</p>
            <ul className="mt-8 divide-y divide-line">
              {HOME_RESULTS.stats.map((s, i) => {
                const Icon = STAT_ICONS[i];
                return (
                  <li key={s.value} className="flex items-center gap-5 py-5">
                    <span aria-hidden className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-lavender text-base">
                      <Icon size={26} strokeWidth={1.7} />
                    </span>
                    <p className="flex flex-col">
                      <strong className="text-[28px] leading-tight font-bold text-ink">{s.value}</strong>
                      <span className="text-[15px]">{s.label}</span>
                    </p>
                  </li>
                );
              })}
            </ul>
            <Button href={ROUTES.contact} className="mt-8">
              Get In Touch <ArrowRight aria-hidden size={18} />
            </Button>
          </div>
        </Container>
      </section>

      <Marquee words={["Digital Marketing", "SEO", "Google Ads", "Meta Ads", "Website Development"]} />

      {/* Services */}
      <section id="services" className="bg-lines relative bg-soft">
        <Container className="py-20 desk:py-28">
          <SectionHeading eyebrow={HOME_SERVICES.eyebrow} title={HOME_SERVICES.title} />
          <div className="mt-14">
            <ServiceCards cards={HOME_SERVICES.cards} images={[IMAGES.homeService1, IMAGES.homeService2, IMAGES.homeService3]} viewMore={HOME_SERVICES.viewMore} />
          </div>
        </Container>
      </section>

      {/* Case studies */}
      <section id="case-studies" className="bg-white">
        <Container className="py-20 desk:py-28">
          <div className="flex flex-col gap-6 desk:flex-row desk:items-end desk:justify-between">
            <SectionHeading eyebrow={HOME_CASE_STUDIES.eyebrow} title={HOME_CASE_STUDIES.title} intro={HOME_CASE_STUDIES.intro} align="left" className="max-w-[760px]" />
            <Button href={ROUTES.portfolio} className="shrink-0">
              View Portfolio
            </Button>
          </div>
          <div className="mt-12">
            <CaseStudyCards items={HOME_CASE_STUDIES.items} images={[IMAGES.homeCase1, IMAGES.homeCase2]} />
          </div>
        </Container>
      </section>

      {/* Process */}
      <section id="process" className="bg-white">
        <Container className="pb-20 desk:pb-28">
          <SectionHeading eyebrow={HOME_PROCESS.eyebrow} title={HOME_PROCESS.title} className="mb-12" />
          <ProcessSteps steps={HOME_PROCESS.steps} />
        </Container>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="relative bg-white">
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-soft" />
        <Container className="relative pb-20 desk:pb-28">
          <SectionHeading eyebrow={HOME_TESTIMONIALS.eyebrow} title={HOME_TESTIMONIALS.title} intro={HOME_TESTIMONIALS.intro} />
          <div className="mt-12">
            <TestimonialCards items={HOME_TESTIMONIALS.items} />
          </div>
        </Container>
      </section>

      <CtaBand title={HOME_CTA.title} text={HOME_CTA.text} button={{ label: HOME_CTA.button, href: whatsappLink(HOME_CTA.whatsappMessage), external: true }} />

      <JsonLd data={webPageJsonLd(PAGE_SEO.home)} />
    </>
  );
}
