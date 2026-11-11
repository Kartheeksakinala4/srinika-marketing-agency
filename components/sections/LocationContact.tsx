import { SITE, mailLink, telLink, whatsappLink } from "@/content/site";
import { Container } from "@/components/ui/Container";

const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(SITE.address.mapQuery)}&t=m&z=13&ie=UTF8&output=embed`;

const options = [
  { key: "wa", icon: "💬", bg: "bg-[#e6f9f0]", label: "WhatsApp", value: SITE.whatsapp.display, href: whatsappLink(), external: true },
  { key: "call", icon: "📞", bg: "bg-lavender", label: "Call", value: SITE.phone.display, href: telLink },
  { key: "mail", icon: "✉️", bg: "bg-[#fdeeee]", label: "Email", value: SITE.email, href: mailLink },
  { key: "hrs", icon: "🕒", bg: "bg-[#fff7ed]", label: "Hours", value: SITE.hours.short },
] as const;

/** "Our Location" map + "Direct contact options" cards (Contact page and /landingpage). */
export function LocationContact() {
  return (
    <section id="contact-form" className="bg-page">
      <Container className="py-10 desk:pt-[38px] desk:pb-[90px]">
        <div className="grid gap-8 desk:grid-cols-[612px_400px] desk:justify-between desk:gap-6">
          <div className="order-2 desk:order-1">
            <p className="font-bold text-primary">Our Location</p>
            <iframe
              title={`Map: ${SITE.address.mapQuery}`}
              src={mapSrc}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="mt-4 h-[200px] w-full border-0 bg-card desk:h-[307px]"
            />
          </div>

          <div className="order-1 max-w-[360px] desk:order-2 desk:mt-[2px]">
            <p className="mb-[14px] text-[14px] font-semibold text-ink">Direct contact options</p>
            <ul className="flex flex-col gap-3">
              {options.map((o) => {
                const inner = (
                  <>
                    <span aria-hidden className={`flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full text-[18px] ${o.bg}`}>
                      {o.icon}
                    </span>
                    <span className="min-w-0">
                      <span className="mb-0.5 block text-[11px] tracking-[0.5px] text-[#8a889f] uppercase">{o.label}</span>
                      <span className="block text-[14px] font-semibold break-words text-navy">{o.value}</span>
                    </span>
                  </>
                );
                const cls = "flex items-center gap-3 rounded-[10px] border border-line bg-white px-4 py-[14px] transition-colors";
                return (
                  <li key={o.key}>
                    {"href" in o ? (
                      <a
                        href={o.href}
                        className={`${cls} hover:border-violet`}
                        {...("external" in o ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      >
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
        </div>
      </Container>
    </section>
  );
}
