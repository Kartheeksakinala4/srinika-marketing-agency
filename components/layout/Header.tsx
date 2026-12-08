"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Clock, Mail, Menu, Phone, X } from "lucide-react";
import { MAIN_NAV, ROUTES, SITE, mailLink, telLink } from "@/content/site";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

/**
 * Top contact bar + sticky white header (reference style): logo left, uppercase nav,
 * indigo pill CTA on the right, full-screen menu on mobile.
 */
export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname?.startsWith(href));

  return (
    <>
      {/* Top contact bar */}
      <div className="hidden bg-base text-white md:block">
        <div className="mx-auto flex h-10 max-w-[1352px] items-center justify-between px-4 text-[13px]">
          <span className="flex items-center gap-2">
            <Clock aria-hidden size={14} /> {SITE.hours.display}
          </span>
          <div className="flex items-center gap-6">
            <a href={mailLink} className="flex items-center gap-2 hover:underline">
              <Mail aria-hidden size={14} /> {SITE.email}
            </a>
            <a href={telLink} className="flex items-center gap-2 font-semibold tracking-wide hover:underline">
              <Phone aria-hidden size={14} /> CALL US: {SITE.phone.display}
            </a>
          </div>
        </div>
      </div>

      <header className={`sticky top-0 z-40 bg-white transition-shadow ${scrolled ? "shadow-[0_6px_24px_rgba(30,41,59,0.08)]" : ""}`}>
        <div className="mx-auto flex h-[76px] max-w-[1352px] items-center justify-between px-4 desk:h-[100px]">
          <Link href="/" aria-label={`${SITE.name} — Home`} className="flex shrink-0 items-center gap-2 sm:gap-3">
            {/* Trimmed logo (no white margin) so the SMA mark reads large. */}
            <Image
              src="/images/srinika-marketing-agency-logo-trimmed.png"
              alt={`${SITE.name} logo`}
              width={506}
              height={252}
              priority
              className="h-9 w-auto min-[380px]:h-11 sm:h-12 desk:h-[60px]"
            />
            {/* Full name on one line; hidden on mid-size laptops (920–1279px) where the menu needs the room. */}
            <span className="hidden font-heading text-[13px] leading-none font-extrabold min-[340px]:block min-[380px]:text-[15px] tracking-[0.02em] whitespace-nowrap text-ink uppercase sm:text-[18px] desk:hidden xl:block xl:text-[19px]">
              {SITE.name}
            </span>
          </Link>

          <nav aria-label="Main" className="hidden desk:block">
            <ul className="flex items-center gap-6 xl:gap-7 2xl:gap-9">
              {MAIN_NAV.map((item) => {
                const active = isActive(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`relative py-2 text-[14px] font-medium tracking-[0.02em] uppercase transition-colors after:absolute after:bottom-0 after:left-0 after:h-0.5 after:bg-base after:transition-all ${
                        active ? "text-base after:w-full" : "text-ink after:w-0 hover:text-base hover:after:w-full"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href={ROUTES.contact}
              className="hidden h-[52px] items-center rounded-full bg-base px-7 text-[16px] font-semibold text-white shadow-button transition-colors hover:bg-navy sm:inline-flex"
            >
              Get A Quote
            </Link>
            <button
              type="button"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-soft text-ink desk:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <div
          id="mobile-menu"
          hidden={!open}
          className="fixed inset-x-0 top-[76px] bottom-0 z-40 overflow-y-auto bg-navy px-6 pt-6 pb-10 text-white desk:hidden"
        >
          <nav aria-label="Mobile">
            <ul className="divide-y divide-white/10">
              {MAIN_NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={`block py-4 text-[15px] font-medium tracking-[0.02em] uppercase ${isActive(item.href) ? "text-hero-label" : ""}`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-8 space-y-3 text-[14px] text-white/80">
            <a href={telLink} className="flex items-center gap-3">
              <Phone aria-hidden size={16} /> {SITE.phone.display}
            </a>
            <a href={mailLink} className="flex items-center gap-3 break-all">
              <Mail aria-hidden size={16} /> {SITE.email}
            </a>
            <p className="flex items-center gap-3">
              <WhatsAppIcon className="h-4 w-4" /> {SITE.whatsapp.display}
            </p>
          </div>
          <Link href={ROUTES.contact} className="mt-8 inline-flex h-[52px] items-center rounded-full bg-base px-7 font-semibold text-white">
            Get A Quote
          </Link>
        </div>
      </header>
    </>
  );
}
