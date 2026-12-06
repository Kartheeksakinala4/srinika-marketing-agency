import { Clock, Mail, Phone } from "lucide-react";
import { SITE, mailLink, telLink, whatsappLink } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(SITE.address.mapQuery)}&t=m&z=13&ie=UTF8&output=embed`;

const options = [
  { key: "wa", Icon: WhatsAppIcon, label: "WhatsApp", value: SITE.whatsapp.display, href: whatsappLink(), external: true },
  { key: "call", Icon: Phone, label: "Call", value: SITE.phone.display, href: telLink },
  { key: "mail", Icon: Mail, label: "Email", value: SITE.email, href: mailLink },
  { key: "hrs", Icon: Clock, label: "Hours", value: SITE.hours.short },
] as const;

/** "Our Location" map + "Direct contact options" (Contact page and /landingpage). */
export function LocationContact() {
  return (
    <section id="contact-form" className="bg-white">
      <Container className="grid gap-10 py-20 desk:grid-cols-[1.2fr_0.8fr] desk:py-28">
        <div className="min-w-0">
          <SectionHeading eyebrow="Our Location" title={SITE.address.display} align="left" />
          <iframe
            title={`Map: ${SITE.address.mapQuery}`}
            src={mapSrc}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="mt-8 h-[320px] w-full rounded-[14px] border-0 bg-soft shadow-card desk:h-[400px]"
          />
        </div>
        <div className="min-w-0 desk:pt-[86px]">
          <p className="text-[18px] font-bold text-ink uppercase">Direct contact options</p>
          <ul className="mt-5 space-y-4">
            {options.map((o) => {
              const inner = (
                <>
                  <span aria-hidden className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-base text-white shadow-button">
                    <o.Icon className="h-6 w-6" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[12px] font-semibold tracking-[0.08em] text-gray uppercase">{o.label}</span>
                    <span className="block text-[16px] font-semibold break-all text-ink">{o.value}</span>
                  </span>
                </>
              );
              const cls = "flex items-center gap-4 rounded-[10px] bg-soft p-4 transition-colors";
              return (
                <li key={o.key}>
                  {"href" in o ? (
                    <a href={o.href} className={`${cls} hover:bg-lavender`} {...("external" in o ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                      {inner}
                    </a>
                  ) : (
                    <div className={cls}>{inner}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </Container>
    </section>
  );
}
