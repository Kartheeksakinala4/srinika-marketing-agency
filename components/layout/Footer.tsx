import Link from "next/link";
import { FOOTER_NAV, SITE, telLink } from "@/content/site";
import { Container } from "@/components/ui/Container";

/**
 * Footer recreated from the Hostinger footer block (#0d0b26 background):
 * purple accent bar, brand + description, SITEMAP links, GET IN TOUCH details,
 * divider and copyright. The overlapping tagline/divider and "- -" from the
 * original were tidied up (approved fix).
 */
export function Footer() {
  const year = 2026;
  return (
    <footer className="bg-ink text-page">
      <Container className="py-10 desk:pt-12 desk:pb-5">
        <div className="desk:px-20">
          <div className="grid gap-8 text-center desk:grid-cols-[360px_354px_1fr] desk:gap-0 desk:text-left">
            <div>
              <span aria-hidden className="mx-auto block h-[3px] w-full bg-primary desk:mx-0 desk:w-12" />
              <h2 className="mt-4 text-[26px] leading-[1.2] text-page desk:mt-[17px] desk:text-[34px]">{SITE.name}</h2>
              <p className="mx-auto mt-[10px] max-w-[345px] desk:mx-0">{SITE.description}</p>
            </div>

            <nav aria-label="Footer sitemap" className="desk:pt-[17px] desk:pl-[60px]">
              <p className="text-body-small tracking-[0.16em] text-primary uppercase">Sitemap</p>
              <ul className="mt-[18px] space-y-[6px]">
                {FOOTER_NAV.map((item) => (
                  <li key={item.href} className="text-body-small">
                    <Link href={item.href} className=" tracking-[0.12em] text-page underline hover:text-primary-hover">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="desk:pt-[29px] desk:pl-[60px]">
              <p className="text-body-small mb-[10px] tracking-[0.16em] text-primary uppercase">Get in touch</p>
              <ul className="space-y-1">
                <li>
                  <Link href="/" className="hover:text-primary-hover">
                    {SITE.displayUrl}
                  </Link>
                </li>
                <li>
                  <a href={telLink} className="hover:text-primary-hover">
                    {SITE.phone.display}
                  </a>
                </li>
                <li>{SITE.address.display}</li>
                <li>{SITE.hours.display}</li>
              </ul>
            </div>
          </div>

          <p className="mt-10 text-center text-[16px] leading-[1.3] text-white desk:mt-6 desk:text-right desk:text-[18px]">
            Copyright-
            <br />© {year} {SITE.name}. All Rights Reserved.
          </p>

          <hr className="mt-5 border-0 border-t border-page/90" />

          <p className="text-body-small mt-3 text-center desk:text-left">
            © {year} {SITE.name} <span className="text-primary">-</span> {SITE.tagline}
          </p>
        </div>
      </Container>
    </footer>
  );
}
