import Image from "next/image";
import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { FeatureIcon } from "@/components/ui/FeatureIcon";
import { CtaBand } from "@/components/sections/CtaBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { PAGE_SEO } from "@/content/seo";
import { WEBDEV_PAGE } from "@/content/service-pages";
import { ROUTES, SITE, telLink, whatsappLink } from "@/content/site";
import { absoluteUrl, breadcrumbJsonLd, buildMetadata, webPageJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildMetadata(PAGE_SEO.websiteDevelopment);

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Website Development",
  serviceType: "Website Design & Development",
  description: PAGE_SEO.websiteDevelopment.description,
  url: absoluteUrl(PAGE_SEO.websiteDevelopment.path),
  provider: { "@id": `${SITE.url}/#organization` },
  areaServed: "IN",
};

export default function WebsiteDevelopmentPage() {
  const { hero, features, process, cta } = WEBDEV_PAGE;
  return (
    <>
      <section id="hero" className="bg-page">
        <Container className="grid gap-6 pt-[80px] pb-10 desk:min-h-[814px] desk:grid-cols-[606px_1fr] desk:items-start desk:gap-[30px] desk:pt-[120px] desk:pb-[72px]">
          <div className="group mx-auto w-full max-w-[606px] overflow-hidden rounded-lg shadow-image desk:mt-[64px]">
            <Image
              src={hero.image.src}
              alt={hero.image.alt}
              width={1536}
              height={1024}
              priority
              sizes="(min-width: 920px) 606px, 100vw"
              className="h-[437px] w-full object-cover transition-transform duration-500 group-hover:scale-105 desk:h-[530px]"
            />
          </div>
          <div className="text-center desk:max-w-[520px] desk:text-left">
            <p>{hero.eyebrow}</p>
            <h1 className="mt-3 text-ink desk:mt-[45px] desk:pl-3">{hero.title}</h1>
            <p className="mt-3 desk:mt-6 desk:pl-6">{hero.text}</p>
            <div className="mt-3 flex flex-col items-center gap-3 sm:flex-row sm:justify-center desk:mt-[65px] desk:justify-start desk:gap-[10px]">
              <Button href={whatsappLink()} external variant="dark" className="w-full max-w-[219px] desk:min-h-[53px]">
                {hero.primary}
              </Button>
              <Button href={ROUTES.portfolio} variant="dark" className="w-full max-w-[210px] desk:min-h-[53px]">
                {hero.secondary}
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <section id="features" className="bg-page">
        <Container className="pt-6 pb-8 desk:pt-[72px] desk:pb-[86px]">
          <div className="text-center desk:px-20 desk:text-left">
            <p>{features.eyebrow}</p>
            <h2 className="mt-6 text-ink desk:mt-[38px]">{features.title}</h2>
          </div>
          <div className="mt-8 grid gap-8 md:grid-cols-3 desk:mt-11 desk:gap-3 desk:px-20">
            {features.cards.map((card) => (
              <article key={card.title} className="rounded-2xl bg-card p-6 text-center shadow-card-xl desk:min-h-[409px] desk:text-left">
                <div className="mx-auto w-fit desk:mx-0">
                  <FeatureIcon name={card.icon} tone="medium" />
                </div>
                <h3 className="mt-4 text-ink">{card.title}</h3>
                <p className="mt-6 desk:mt-12">{card.text}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section id="process" className="bg-page">
        <Container className="pt-[52px] pb-12 desk:pt-6 desk:pb-[67px]">
          <div className="text-center desk:px-20 desk:text-left">
            <p>{process.eyebrow}</p>
            <h2 className="mt-6 text-ink desk:mt-[14px] desk:pl-[23px]">{process.title}</h2>
            <p className="text-body-small mt-6 desk:mt-10 desk:pl-[23px]">{process.text}</p>
          </div>
          <ol className="mt-10 grid gap-10 text-center md:grid-cols-3 desk:mt-[58px] desk:gap-3 desk:px-20 desk:text-left">
            {process.steps.map((s) => (
              <li key={s.number}>
                <span className="text-body-small text-indigo">{s.number}</span>
                <h3 className="mt-8 font-heading text-[16px] leading-[1.3] font-medium text-ink desk:pl-[23px] desk:text-[18px]">{s.title}</h3>
                <p className="text-body-small mt-6 desk:mt-[34px] desk:pl-[23px]">{s.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <CtaBand
        bgClassName="bg-ink"
        title={cta.title}
        text={cta.text}
        button={{ label: cta.button, href: telLink }}
      />

      <JsonLd
        data={[
          webPageJsonLd(PAGE_SEO.websiteDevelopment),
          serviceJsonLd,
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Website Development", path: PAGE_SEO.websiteDevelopment.path },
          ]),
        ]}
      />
    </>
  );
}
