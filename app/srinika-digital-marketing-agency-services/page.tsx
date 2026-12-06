import type { Metadata } from "next";
import { Compass, Target } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow, SectionHeading } from "@/components/ui/SectionHeading";
import { CtaBand } from "@/components/sections/CtaBand";
import { IconTileGrid } from "@/components/sections/IconTileGrid";
import { PageHero } from "@/components/sections/PageHero";
import { ServiceAccordionCard } from "@/components/sections/ServiceAccordion";
import { JsonLd } from "@/components/seo/JsonLd";
import { IMAGES } from "@/content/images";
import { PAGE_SEO } from "@/content/seo";
import { SERVICES_CTA, SERVICES_HERO, SERVICES_LIST, SERVICES_METRICS } from "@/content/services";
import { SITE, whatsappLink } from "@/content/site";
import { absoluteUrl, breadcrumbJsonLd, buildMetadata, webPageJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildMetadata(PAGE_SEO.services);

const servicesJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: SERVICES_LIST.title,
  itemListElement: SERVICES_LIST.groups
    .flatMap((g) => g.cards)
    .map((card, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Service",
        name: card.title,
        description: card.description,
        provider: { "@type": "ProfessionalService", name: SITE.name, url: SITE.url },
        url: absoluteUrl(PAGE_SEO.services.path) + "#ourservices",
      },
    })),
};

const STAT_ICONS = [Target, Compass];

export default function ServicesPage() {
  const [stat1, stat2] = SERVICES_HERO.stats;
  let cardIndex = 0;
  return (
    <>
      <PageHero
        breadcrumb="Services"
        eyebrow={SERVICES_HERO.eyebrow}
        title={SERVICES_HERO.title}
        text={SERVICES_HERO.text}
        image={IMAGES.servicesHero}
        badge={{ value: stat2.value, label: "Complete Solutions" }}
        actions={<Button href={SERVICES_HERO.button.href}>{SERVICES_HERO.button.label}</Button>}
      />

      {/* Original stats block */}
      <section className="bg-white">
        <Container className="pt-20 desk:pt-24">
          <Eyebrow>{stat1.label}</Eyebrow>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {[stat1, stat2].map((s, i) => {
              const Icon = STAT_ICONS[i];
              return (
                <div key={s.value} className="flex items-center gap-6 rounded-[14px] border border-line bg-white p-7 shadow-card">
                  <span aria-hidden className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-base text-white shadow-button">
                    <Icon size={34} strokeWidth={1.6} />
                  </span>
                  <div>
                    <p className="text-[48px] leading-none font-bold text-ink">{s.value}</p>
                    <p className="mt-2">{s.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      <section id="ourservices" className="scroll-mt-28 bg-white">
        <Container className="py-20 desk:py-28">
          <SectionHeading eyebrow={SERVICES_LIST.eyebrow} title={SERVICES_LIST.title} intro={SERVICES_LIST.intro} />
          {SERVICES_LIST.groups.map((group) => (
            <div key={group.title} className="mt-16">
              <h3 className="flex items-center gap-4 text-[24px] font-bold uppercase desk:text-[28px]">
                <span aria-hidden className="h-[3px] w-12 rounded bg-base" />
                {group.title}
              </h3>
              <div className="mt-8 grid items-start gap-7 md:grid-cols-2 desk:grid-cols-3">
                {group.cards.map((card) => (
                  <ServiceAccordionCard key={card.title} service={card} index={cardIndex++} />
                ))}
              </div>
            </div>
          ))}
        </Container>
      </section>

      <section className="bg-navy">
        <Container className="py-20 desk:py-28">
          <SectionHeading eyebrow={SERVICES_METRICS.eyebrow} title={SERVICES_METRICS.title} intro={SERVICES_METRICS.intro} dark />
          <div className="mt-12">
            <IconTileGrid items={SERVICES_METRICS.items} dark />
          </div>
        </Container>
      </section>

      <CtaBand title={SERVICES_CTA.title} text={SERVICES_CTA.text} button={{ label: SERVICES_CTA.button, href: whatsappLink(), external: true }} />

      <JsonLd
        data={[
          webPageJsonLd(PAGE_SEO.services),
          servicesJsonLd,
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Services", path: PAGE_SEO.services.path },
          ]),
        ]}
      />
    </>
  );
}
