"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { MAIN_NAV, SITE } from "@/content/site";

/**
 * Sticky header recreated from the Hostinger "desktop-1 / mobile-1" navigation block:
 * 135px tall on desktop (75px logo, 30px padding), 93px on mobile (45px logo),
 * #f8f9fd background, 14px IBM Plex Sans links with 40px spacing, active link underlined.
 */
export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Close the mobile menu on navigation and lock scrolling while it is open.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname?.startsWith(href));

  return (
    <header className="sticky top-0 z-40 bg-page">
      <div className="mx-auto flex h-[93px] max-w-[1240px] items-center justify-between px-4 desk:h-[135px]">
        <Link href="/" aria-label={`${SITE.name} — Home`} className="shrink-0">
          <Image
            src={SITE.logo}
            alt={`${SITE.name} logo`}
            width={75}
            height={75}
            priority
            className="h-[45px] w-[45px] desk:h-[75px] desk:w-[75px]"
          />
        </Link>

        <nav aria-label="Main" className="hidden desk:block">
          <ul className="flex items-center gap-10">
            {MAIN_NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`font-body text-[14px] leading-[1.4] text-black underline-offset-[6px] hover:underline ${
                    isActive(item.href) ? "underline decoration-1" : ""
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="-mr-2 p-2 text-black desk:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={26} strokeWidth={1.75} /> : <Menu size={26} strokeWidth={1.75} />}
        </button>
      </div>

      {/* Full-screen mobile dropdown (Hostinger isMobileMenuDropdownFullScreen). */}
      <div
        id="mobile-menu"
        className={`fixed inset-x-0 top-[93px] bottom-0 z-40 bg-page transition-opacity duration-200 desk:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        hidden={!open}
      >
        <nav aria-label="Mobile">
          <ul className="flex flex-col items-end gap-8 px-6 pt-8">
            {MAIN_NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`font-body text-[14px] leading-[1.4] text-black underline-offset-[6px] ${
                    isActive(item.href) ? "underline" : ""
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
