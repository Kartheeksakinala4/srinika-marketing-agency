import Image from "next/image";
import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { FeatureIcon } from "@/components/ui/FeatureIcon";
import { JsonLd } from "@/components/seo/JsonLd";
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
      <section id="hero" className="bg-[linear-gradient(135deg,#0d0b26,#1e105a)]">
        <Container className="flex min-h-[658px] flex-col items-center py-[92px] text-center desk:min-h-[692px] desk:pt-[120px] desk:pb-[104px]">
          <p className="text-hero-label">{hero.eyebrow}</p>
          <h1 className="mt-3 max-w-[878px] text-page desk:mt-[38px]">
            {hero.titleStart}
            <span className="text-primary">{hero.titleAccent}</span>
            {hero.titleEnd}
          </h1>
          <p className="mt-3 max-w-[878px] text-page desk:mt-8">{hero.text}</p>
          <Button href={telLink} className="mt-3 w-full max-w-[324px] desk:mt-[43px]">
            {hero.button}
          </Button>
        </Container>
      </section>

      <section id="capabilities" className="bg-card">
        <Container className="py-[52px] desk:pt-[54px] desk:pb-[101px]">
          <div className="text-center desk:text-left">
            <p className="desk:pl-[53px]">{capabilities.eyebrow}</p>
            <h2 className="mt-4 text-ink desk:mt-4 desk:max-w-[1159px] desk:pl-[103px]">{capabilities.title}</h2>
            <p className="mt-6 desk:mt-[27px] desk:pl-[126px]">{capabilities.text}</p>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2 desk:mt-[31px] desk:grid-cols-3 desk:gap-x-[22px] desk:gap-y-[99px] desk:px-[70px]">
            {capabilities.cards.map((card) => (
              <article key={card.title} className="flex flex-col rounded-2xl bg-page p-6 text-center shadow-card-xl desk:min-h-[509px] desk:text-left">
                <div className="mx-auto desk:mx-0">
                  <FeatureIcon name={card.icon} />
                </div>
                {"label" in card && card.label && <p className="text-body-small mt-4 text-indigo">{card.label}</p>}
                <h3 className={`mt-6 text-ink ${"titleClass" in card ? card.titleClass : ""}`}>{card.title}</h3>
                <p className="mt-6 desk:mt-auto">{card.text}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section id="process" className="bg-page">
        <Container className="py-[52px] desk:pt-[88px] desk:pb-[126px]">
          <div className="text-center desk:px-20 desk:text-left">
            <p>{process.eyebrow}</p>
            <h2 className="mt-6 text-ink desk:mt-[38px]">{process.title}</h2>
            <p className="mt-6 desk:mt-8">{process.text}</p>
          </div>
          <div className="mt-8 grid gap-8 desk:mt-[76px] desk:grid-cols-2 desk:items-center desk:gap-6">
            <div className="text-center desk:pl-20 desk:text-left">
              <h3 className="text-ink">{process.step1.title}</h3>
              <p className="mt-4">{process.step1.text}</p>
              <h3 className="mt-9 text-[24px] leading-[1.3] text-ink">{process.step2.title}</h3>
              <hr aria-hidden className="mt-1 border-0 border-t-2 border-dashed border-[#5f5e71]" />
              <p className="mt-4">{process.step2.text}</p>
            </div>
            <div className="group mx-auto w-full max-w-[612px] overflow-hidden rounded-lg shadow-image">
              <Image
                src={process.image.src}
                alt={process.image.alt}
                width={1536}
                height={1024}
                sizes="(min-width: 920px) 612px, 100vw"
                className="h-[246px] w-full object-cover transition-transform duration-500 group-hover:scale-105 desk:h-[507px]"
              />
            </div>
          </div>
        </Container>
      </section>

      <section id="pricing" className="bg-indigo">
        <Container className="pt-6 pb-12 text-center desk:pt-[150px] desk:pb-[110px]">
          <p className="text-hero-label">{packages.eyebrow}</p>
          <h2 className="mx-auto mt-3 max-w-[1056px] text-page desk:mt-6">{packages.title}</h2>
          <p className="mx-auto mt-4 max-w-[1056px] text-page desk:mt-0">{packages.text}</p>

          <div className="mx-auto mt-8 grid max-w-[1056px] gap-14 text-left md:grid-cols-2 desk:mt-8 desk:gap-3">
            {packages.items.map((pkg) => (
              <article key={pkg.title} className="flex flex-col rounded-2xl bg-page px-6 py-6 shadow-card-xl desk:min-h-[611px] desk:px-9 desk:pt-8 desk:pb-10">
                <h3 className="text-ink">{pkg.title}</h3>
                <p className="mt-9">
                  {pkg.intro}
                  <br />
                  <br />
                  Includes:
                </p>
                <ul className="mt-4">
                  {pkg.includes.map((i) => (
                    <li key={i}>✔ {i}</li>
                  ))}
                </ul>
                <div className="mt-8 desk:mt-auto">
                  <Button href={whatsappLink()} external className="w-full max-w-[323px] text-[16px] desk:min-h-[76px] desk:text-[20px]">
                    {packages.button}
                  </Button>
                  <hr aria-hidden className="mt-6 border-0 border-t-4 border-[#5f5e71]" />
                </div>
              </article>
            ))}
          </div>

          <h2 className="mx-auto mt-16 max-w-[1056px] text-page desk:mt-20">{packages.custom.title}</h2>
          <p className="mx-auto mt-6 max-w-[1056px] text-page desk:mt-5 desk:text-[24px] desk:leading-[1.3]">{packages.custom.text}</p>
          <Button href={telLink} className="mt-6 w-full max-w-[324px] desk:mt-8">
            {packages.custom.button}
          </Button>
        </Container>
      </section>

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
