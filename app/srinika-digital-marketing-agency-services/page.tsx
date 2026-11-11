import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { CtaBand } from "@/components/sections/CtaBand";
import { IconTileGrid } from "@/components/sections/IconTileGrid";
import { ServiceAccordionCard } from "@/components/sections/ServiceAccordion";
import { JsonLd } from "@/components/seo/JsonLd";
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

export default function ServicesPage() {
  const [stat1, stat2] = SERVICES_HERO.stats;
  return (
    <>
      <section id="hero" className="bg-page">
        <Container className="pt-[80px] pb-10 text-center desk:pt-20 desk:pb-[25px]">
          <Eyebrow>{SERVICES_HERO.eyebrow}</Eyebrow>
          <h1 className="mt-3 font-normal text-ink desk:mt-8">{SERVICES_HERO.title}</h1>
          <p className="mx-auto mt-3 max-w-[824px] desk:mt-[25px]">{SERVICES_HERO.text}</p>
          <Button href={SERVICES_HERO.button.href} variant="dark" className="mt-3 desk:mt-10 desk:min-h-[53px]">
            {SERVICES_HERO.button.label}
          </Button>

          {/* Original stats block (copy kept exactly as published). */}
          <div className="mt-6 grid gap-6 text-center desk:mt-[43px] desk:grid-cols-2 desk:gap-3 desk:px-[84px] desk:text-left">
            <div>
              <h2 className="text-ink">
                {stat1.label}
                <br />
                <br />
                {stat1.value}
              </h2>
              <p className="text-body-small mt-4 desk:mt-6">{stat1.text}</p>
            </div>
            <div>
              <h2 className="text-ink">{stat2.value}</h2>
              <p className="text-body-small mt-4 desk:mt-6">{stat2.text}</p>
            </div>
          </div>
        </Container>
      </section>

      <section id="ourservices" className="scroll-mt-28 bg-page">
        <div className="mx-auto max-w-[1100px] px-5 py-10">
          <p className="mb-[10px] text-center text-[16px] font-semibold tracking-[0.5px] text-violet">{SERVICES_LIST.eyebrow}</p>
          <h2 className="mb-4 text-center font-heading text-[30px] leading-[1.3] font-bold text-navy desk:text-[40px]">{SERVICES_LIST.title}</h2>
          <p className="mx-auto mb-11 max-w-[780px] px-[10px] text-center leading-[1.7] text-muted">{SERVICES_LIST.intro}</p>
          {SERVICES_LIST.groups.map((group) => (
            <div key={group.title} className="mb-11">
              <h3 className="mb-5 text-center font-heading text-[22px] leading-[1.3] font-semibold text-navy">{group.title}</h3>
              <div className="grid items-start gap-5 md:grid-cols-2 desk:grid-cols-3">
                {group.cards.map((card) => (
                  <ServiceAccordionCard key={card.title} service={card} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-page">
        <div className="mx-auto max-w-[1018px] px-5 pt-[50px] pb-[50px] desk:pb-[74px]">
          <p className="mb-[10px] text-center text-[16px] font-semibold tracking-[0.5px] text-violet">{SERVICES_METRICS.eyebrow}</p>
          <h2 className="mx-auto mb-[14px] text-center font-heading text-[28px] leading-[1.3] font-bold text-ink">{SERVICES_METRICS.title}</h2>
          <p className="mx-auto mb-9 max-w-[620px] text-center leading-[1.75] text-muted">{SERVICES_METRICS.intro}</p>
          <IconTileGrid items={SERVICES_METRICS.items} />
        </div>
      </section>

      <CtaBand
        title={SERVICES_CTA.title}
        text={SERVICES_CTA.text}
        titleClassName="max-w-[799px]"
        button={{ label: SERVICES_CTA.button, href: whatsappLink(), external: true }}
      />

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
