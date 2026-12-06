import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { FOOTER_NAV, ROUTES, SITE, mailLink, telLink, whatsappLink } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

// Service names as they appear on the Services page.
const FOOTER_SERVICES = [
  { label: "SEO", href: ROUTES.seoServices },
  { label: "Website Design & Development", href: ROUTES.websiteDevelopment },
  { label: "Google Business Profile", href: `${ROUTES.services}#ourservices` },
  { label: "Google Ads", href: `${ROUTES.services}#ourservices` },
  { label: "Meta Ads", href: `${ROUTES.services}#ourservices` },
  { label: "Social media management", href: `${ROUTES.services}#ourservices` },
  { label: "Lead generation", href: `${ROUTES.services}#ourservices` },
];

/** Navy multi-column footer (reference style) with the original footer content. */
export function Footer() {
  const year = 2026;
  return (
    <footer className="bg-navy text-white/75">
      <Container className="grid gap-10 py-16 md:grid-cols-2 desk:grid-cols-[1.3fr_0.8fr_1fr_1.1fr] desk:gap-12 desk:py-20">
        <div>
          <Link href="/" className="flex items-center gap-3">
            <Image src={SITE.logo} alt={`${SITE.name} logo`} width={56} height={56} className="h-14 w-14 rounded-lg bg-white p-1" />
            <span className="font-heading text-[20px] leading-tight font-bold text-white">{SITE.name}</span>
          </Link>
          <p className="mt-6 text-[15px] leading-[1.75]">{SITE.description}</p>
        </div>

        <nav aria-label="Footer sitemap">
          <h2 className="text-[20px] font-semibold tracking-normal text-white uppercase">Sitemap</h2>
          <ul className="mt-6 space-y-3 text-[15px]">
            {FOOTER_NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="flex items-center gap-2 transition-colors hover:text-white">
                  <ChevronRight aria-hidden size={14} /> {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Footer services">
          <h2 className="text-[20px] font-semibold tracking-normal text-white uppercase">Our Services</h2>
          <ul className="mt-6 space-y-3 text-[15px]">
            {FOOTER_SERVICES.map((s) => (
              <li key={s.label}>
                <Link href={s.href} className="flex items-center gap-2 transition-colors hover:text-white">
                  <ChevronRight aria-hidden size={14} /> {s.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-[20px] font-semibold tracking-normal text-white uppercase">Get In Touch</h2>
          <ul className="mt-6 space-y-4 text-[15px]">
            <li className="flex gap-3">
              <MapPin aria-hidden size={18} className="mt-1 shrink-0 text-hero-label" /> {SITE.address.display}
            </li>
            <li>
              <a href={telLink} className="flex gap-3 hover:text-white">
                <Phone aria-hidden size={18} className="mt-1 shrink-0 text-hero-label" /> {SITE.phone.display}
              </a>
            </li>
            <li>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="flex gap-3 hover:text-white">
                <WhatsAppIcon className="mt-1 h-[18px] w-[18px] shrink-0 text-hero-label" /> {SITE.whatsapp.display}
              </a>
            </li>
            <li>
              <a href={mailLink} className="flex gap-3 break-all hover:text-white">
                <Mail aria-hidden size={18} className="mt-1 shrink-0 text-hero-label" /> {SITE.email}
              </a>
            </li>
            <li className="flex gap-3">
              <Clock aria-hidden size={18} className="mt-1 shrink-0 text-hero-label" /> {SITE.hours.display}
            </li>
            <li>
              <Link href="/" className="flex gap-3 hover:text-white">
                <span aria-hidden className="w-[18px]" /> {SITE.displayUrl}
              </Link>
            </li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-2 py-6 text-[14px] md:flex-row md:items-center md:justify-between">
          <p>
            Copyright © {year} <span className="font-semibold text-white">{SITE.name}</span>. All Rights Reserved.
          </p>
          <p>{SITE.tagline}</p>
        </Container>
      </div>
    </footer>
  );
}
