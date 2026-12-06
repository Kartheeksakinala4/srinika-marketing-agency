import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { FeatureIcon } from "@/components/ui/FeatureIcon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { JsonLd } from "@/components/seo/JsonLd";
import { IMAGES } from "@/content/images";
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
      <PageHero
        breadcrumb="Website Development"
        eyebrow={hero.eyebrow}
        title={hero.title}
        text={hero.text}
        image={IMAGES.webdevHero}
        actions={
          <>
            <Button href={whatsappLink()} external>
              {hero.primary}
            </Button>
            <Button href={ROUTES.portfolio} variant="dark">
              {hero.secondary}
            </Button>
          </>
        }
      />

      <section id="features" className="bg-white">
        <Container className="py-20 desk:py-28">
          <SectionHeading eyebrow={features.eyebrow} title={features.title} />
          <div className="mt-14 grid gap-7 md:grid-cols-3">
            {features.cards.map((card, i) => (
              <article key={card.title} className="relative rounded-[10px] border border-line bg-white p-8 shadow-card transition-all hover:-translate-y-1 hover:shadow-card-hover">
                <span aria-hidden className="text-outline-navy absolute top-6 right-6 text-[56px] leading-none font-bold">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <FeatureIcon name={card.icon} />
                <h3 className="mt-6 text-[22px] leading-[1.35] font-bold uppercase">{card.title}</h3>
                <p className="mt-3">{card.text}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section id="process" className="bg-white">
        <Container className="pb-20 desk:pb-28">
          <SectionHeading eyebrow={process.eyebrow} title={process.title} intro={process.text} className="mb-12" />
          <ProcessSteps steps={process.steps.map((s) => ({ number: s.number, title: s.title, description: s.text }))} />
        </Container>
      </section>

      <CtaBand title={cta.title} text={cta.text} button={{ label: cta.button, href: telLink }} />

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
