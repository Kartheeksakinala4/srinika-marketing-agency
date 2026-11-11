import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { LeadForm } from "@/components/forms/LeadForm";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { LocationContact } from "@/components/sections/LocationContact";
import { JsonLd } from "@/components/seo/JsonLd";
import { CONTACT_FAQ, CONTACT_FORM, CONTACT_HERO } from "@/content/contact";
import { PAGE_SEO } from "@/content/seo";
import { SITE, whatsappLink } from "@/content/site";
import { absoluteUrl, breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata(PAGE_SEO.contact);

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: CONTACT_FAQ.items.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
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
      {/* Hero — vertical gradient #f8f9fd → #c0a3f5 */}
      <section id="hero" className="bg-[linear-gradient(180deg,#f8f9fd,#c0a3f5)]">
        <Container className="pt-[54px] pb-10 desk:min-h-[805px] desk:pt-[50px] desk:pb-[51px]">
          <div className="text-center desk:px-[84px] desk:text-left">
            <p className="font-bold text-primary desk:pl-[9px]">{CONTACT_HERO.eyebrow}</p>
            <h1 className="mt-6 text-ink desk:mt-4">{CONTACT_HERO.title}</h1>
            <p className="mt-6 desk:mt-[26px] desk:pl-[9px]">{CONTACT_HERO.text}</p>
          </div>

          <ol className="mx-auto mt-4 grid max-w-[1100px] gap-6 px-5 py-[30px] md:grid-cols-3">
            {CONTACT_HERO.offers.map((o) => (
              <li key={o.number} className="rounded-[14px] border border-line bg-white p-[26px]">
                <div className="mb-4 flex items-center gap-[10px]">
                  <span className="font-heading text-[22px] font-bold text-violet">{o.number}</span>
                  <span className="rounded-md bg-[#f7f6fc] px-[10px] py-1 text-[11.5px] font-semibold tracking-[0.5px] text-[#8a889f] uppercase">{o.tag}</span>
                </div>
                <h2 className="mb-[10px] font-heading text-[18px] leading-[1.3] font-semibold text-navy">{o.title}</h2>
                <p className="text-[15px] leading-[1.7] text-muted">{o.text}</p>
              </li>
            ))}
          </ol>

          <div className="mt-2 text-center desk:mt-[19px]">
            <Button href={whatsappLink()} external className="w-full max-w-[359px] text-[16px] desk:min-h-[50px]">
              {CONTACT_HERO.button}
            </Button>
          </div>
        </Container>
      </section>

      {/* Form + "Claim your growth strategy" */}
      <section id="audit" className="bg-page">
        <Container className="pt-10 pb-10 desk:pt-[34px] desk:pb-[57px]">
          <div className="grid gap-10 desk:grid-cols-[586px_433px] desk:justify-between desk:pr-[87px]">
            <LeadForm
              subject="New enquiry from the Contact page — Srinika Marketing Agency"
              fields={CONTACT_FORM.fields}
              submitLabel={CONTACT_FORM.submitLabel}
              successMessage={CONTACT_FORM.successMessage}
              className="order-2 desk:order-1"
              buttonClassName="min-h-[44px] px-5"
            />
            <div className="order-1 text-center desk:order-2 desk:pt-11 desk:text-left">
              <p className="font-bold text-primary">{CONTACT_FORM.eyebrow}</p>
              <h2 className="mt-4 text-ink desk:mt-[30px]">{CONTACT_FORM.title}</h2>
              <p className="mt-6 desk:mt-10">{CONTACT_FORM.text}</p>
            </div>
          </div>

          <figure className="mt-12 text-center desk:mt-[63px]">
            <blockquote className="font-heading text-[16px] leading-[1.3] font-medium desk:text-[18px]">{CONTACT_FORM.testimonial.quote}</blockquote>
            <figcaption className="text-body-small mt-6">{CONTACT_FORM.testimonial.author}</figcaption>
          </figure>
        </Container>
      </section>

      <LocationContact />

      {/* FAQ */}
      <section className="bg-indigo">
        <div className="py-4 pb-10 desk:pt-[38px] desk:pb-[76px]">
          <p className="text-center font-bold text-eyebrow">{CONTACT_FAQ.eyebrow}</p>
          <h2 className="mt-4 mb-8 px-4 text-center font-heading text-[16px] leading-[1.3] font-medium text-page desk:mt-[13px] desk:mb-[42px] desk:text-[18px]">
            {CONTACT_FAQ.title}
          </h2>
          <FaqAccordion items={CONTACT_FAQ.items} />
        </div>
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
