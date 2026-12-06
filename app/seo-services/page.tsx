import type { Metadata } from "next";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { FeatureIcon } from "@/components/ui/FeatureIcon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SlotImage } from "@/components/ui/SlotImage";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { IMAGES } from "@/content/images";
import { PAGE_SEO } from "@/content/seo";
import { SEO_PAGE } from "@/content/service-pages";
import { SITE, telLink, whatsappLink } from "@/content/site";
import { absoluteUrl, breadcrumbJsonLd, buildMetadata, webPageJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildMetadata(PAGE_SEO.seoServices);

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "SEO Services",
  serviceType: "Search Engine Optimization",
  description: PAGE_SEO.seoServices.description,
  url: absoluteUrl(PAGE_SEO.seoServices.path),
  provider: { "@id": `${SITE.url}/#organization` },
  areaServed: "IN",
};

export default function SeoServicesPage() {
  const { hero, capabilities, process, packages } = SEO_PAGE;
  return (
    <>
      <PageHero
        breadcrumb="SEO Services"
        eyebrow={hero.eyebrow}
        title={
          <>
            {hero.titleStart}
            <span className="text-base">{hero.titleAccent}</span>
            {hero.titleEnd}
          </>
        }
        text={hero.text}
        image={IMAGES.seoHero}
        actions={<Button href={telLink}>{hero.button}</Button>}
      />

      <section id="capabilities" className="bg-white">
        <Container className="py-20 desk:py-28">
          <SectionHeading eyebrow={capabilities.eyebrow} title={capabilities.title} intro={capabilities.text} />
          <div className="mt-14 grid gap-7 md:grid-cols-2 desk:grid-cols-3">
            {capabilities.cards.map((card, i) => (
              <article key={card.title} className="group relative rounded-[10px] border border-line bg-white p-8 shadow-card transition-all hover:-translate-y-1 hover:shadow-card-hover">
                <span aria-hidden className="text-outline-navy absolute top-6 right-6 text-[56px] leading-none font-bold">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <FeatureIcon name={card.icon} />
                {"label" in card && card.label && <p className="mt-5 text-[13px] font-semibold tracking-wide text-base uppercase">{card.label}</p>}
                <h3 className="mt-3 text-[22px] leading-[1.35] font-bold uppercase">{card.title}</h3>
                <p className="mt-3">{card.text}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section id="process" className="bg-lines bg-soft">
        <Container className="grid items-center gap-12 py-20 desk:grid-cols-2 desk:gap-16 desk:py-28">
          <div>
            <SectionHeading eyebrow={process.eyebrow} title={process.title} intro={process.text} align="left" />
            <div className="mt-10 space-y-5">
              {[process.step1, process.step2].map((step, i) => (
                <div key={step.title} className="flex gap-5 rounded-[10px] bg-white p-6 shadow-card">
                  <span aria-hidden className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-base text-[18px] font-bold text-white shadow-button">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-[20px] font-bold uppercase">{step.title}</h3>
                    <p className="mt-2 text-[15px]">{step.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <SlotImage slot={IMAGES.seoProcess} sizes="(min-width: 920px) 560px, 90vw" className="aspect-[4/3] w-full rounded-[24px] rounded-tl-[90px] shadow-image" />
        </Container>
      </section>

      <section id="pricing" className="relative bg-white">
        <div aria-hidden className="absolute inset-x-0 top-0 h-[55%] bg-navy" />
        <Container className="relative py-20 desk:py-28">
          <SectionHeading eyebrow={packages.eyebrow} title={packages.title} intro={packages.text} dark />
          <div className="mx-auto mt-14 grid max-w-[1000px] gap-7 md:grid-cols-2">
            {packages.items.map((pkg, i) => (
              <article key={pkg.title} className={`flex flex-col rounded-[14px] p-8 shadow-card-hover desk:p-10 ${i === 1 ? "border-2 border-base bg-white" : "bg-white"}`}>
                <h3 className="text-[24px] font-bold uppercase">{pkg.title}</h3>
                <p className="mt-4">{pkg.intro}</p>
                <p className="mt-6 text-[14px] font-bold tracking-wide text-ink uppercase">Includes:</p>
                <ul className="mt-4 space-y-3">
                  {pkg.includes.map((item) => (
                    <li key={item} className="flex items-center gap-3 text-ink">
                      <span aria-hidden className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-lavender text-base">
                        <Check size={14} strokeWidth={3} />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-8">
                  <Button href={whatsappLink()} external className="w-full">
                    <WhatsAppIcon className="h-5 w-5" /> {packages.button}
                  </Button>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand title={packages.custom.title} text={packages.custom.text} button={{ label: packages.custom.button, href: telLink }} />

      <JsonLd
        data={[
          webPageJsonLd(PAGE_SEO.seoServices),
          serviceJsonLd,
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "SEO Services", path: PAGE_SEO.seoServices.path },
          ]),
        ]}
      />
    </>
  );
}
