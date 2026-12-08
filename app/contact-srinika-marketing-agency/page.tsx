import type { Metadata } from "next";
import { Quote } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SlotImage } from "@/components/ui/SlotImage";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { LeadForm } from "@/components/forms/LeadForm";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { LocationContact } from "@/components/sections/LocationContact";
import { PageHero } from "@/components/sections/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { CONTACT_FAQ, CONTACT_FORM, CONTACT_HERO } from "@/content/contact";
import { IMAGES } from "@/content/images";
import { PAGE_SEO } from "@/content/seo";
import { SITE, whatsappLink } from "@/content/site";
import { absoluteUrl, breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata(PAGE_SEO.contact);

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: CONTACT_FAQ.items.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
};

const contactPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: PAGE_SEO.contact.title,
  description: PAGE_SEO.contact.description,
  url: absoluteUrl(PAGE_SEO.contact.path),
  about: { "@id": `${SITE.url}/#organization` },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        breadcrumb="Contact Us"
        eyebrow={CONTACT_HERO.eyebrow}
        title={CONTACT_HERO.title}
        text={CONTACT_HERO.text}
        image={IMAGES.contactHero}
        actions={
          <Button href={whatsappLink()} external>
            <WhatsAppIcon className="h-5 w-5" /> {CONTACT_HERO.button}
          </Button>
        }
      />

      {/* What you get — offer cards */}
      <section className="bg-white">
        <Container className="py-20 desk:py-28">
          <ol className="grid gap-7 md:grid-cols-3">
            {CONTACT_HERO.offers.map((o) => (
              <li key={o.number} className="group relative rounded-[10px] border border-line bg-white p-8 shadow-card transition-all hover:-translate-y-1 hover:shadow-card-hover">
                <span aria-hidden className="text-outline-violet absolute top-6 right-6 text-[56px] leading-none font-bold">
                  {o.number}
                </span>
                <span className="inline-block rounded-full bg-lavender px-3 py-1 text-[12px] font-semibold tracking-wide text-base uppercase">{o.tag}</span>
                <h2 className="mt-6 text-[22px] leading-[1.35] font-bold uppercase">{o.title}</h2>
                <p className="mt-3">{o.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Form — reference-style dark contact section */}
      <section id="audit" className="relative overflow-hidden bg-navy">
        <div aria-hidden className="pointer-events-none absolute -top-32 -right-24 h-96 w-96 rounded-full border-[50px] border-white/5" />
        <Container className="relative grid gap-12 py-20 desk:grid-cols-[0.85fr_1.15fr] desk:py-28">
          <div>
            <SectionHeading eyebrow={CONTACT_FORM.eyebrow} title={CONTACT_FORM.title} intro={CONTACT_FORM.text} align="left" dark />
            <figure className="mt-10 rounded-[14px] border border-white/10 bg-white/5 p-6">
              <Quote aria-hidden className="h-7 w-7 fill-hero-label text-hero-label" />
              <blockquote className="mt-3 text-[17px] leading-[1.6] font-medium text-white">{CONTACT_FORM.testimonial.quote}</blockquote>
              <figcaption className="mt-4 text-[14px] text-white/70">{CONTACT_FORM.testimonial.author}</figcaption>
            </figure>
          </div>
          <LeadForm
            theme="dark"
            subject="New enquiry from the Contact page — Srinika Marketing Agency"
            fields={CONTACT_FORM.fields}
            submitLabel={CONTACT_FORM.submitLabel}
            successMessage={CONTACT_FORM.successMessage}
            className="rounded-[14px] border border-white/10 bg-white/5 p-6 desk:p-10"
          />
        </Container>
      </section>

      <LocationContact />

      {/* FAQ — image + accordion */}
      <section className="bg-lines bg-soft">
        <Container className="grid items-center gap-12 py-20 desk:grid-cols-[0.9fr_1.1fr] desk:gap-16 desk:py-28">
          <SlotImage
            slot={IMAGES.contactFaq}
            sizes="(min-width: 920px) 480px, 90vw"
            width={1254}
            height={1254}
            className="mx-auto aspect-square w-full max-w-[480px] rounded-full shadow-image"
          />
          <div>
            <SectionHeading eyebrow={CONTACT_FAQ.eyebrow} title={CONTACT_FAQ.title} align="left" />
            <div className="mt-10">
              <FaqAccordion items={CONTACT_FAQ.items} />
            </div>
          </div>
        </Container>
      </section>

      <JsonLd
        data={[
          contactPageJsonLd,
          faqJsonLd,
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Contact Us", path: PAGE_SEO.contact.path },
          ]),
        ]}
      />
    </>
  );
}
