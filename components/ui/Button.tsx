import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "violet" | "dark";

const base =
  "inline-flex items-center justify-center text-center font-body font-medium leading-[1.2] transition-all duration-200 ease-in-out";

/**
 * primary: Hostinger "GridButton" (purple #7c3aed, 8px radius, hover #9661f0 with dark text).
 * violet:  embed buttons (#7c5cff, Sora 600, 8px radius).
 * dark:    navy button used on the blog featured card.
 */
const variants: Record<Variant, string> = {
  primary:
    "min-h-12 rounded-lg bg-primary px-[18px] text-[14px] text-white shadow-button hover:bg-primary-hover hover:text-black hover:shadow-button-hover desk:min-h-[53px]",
  violet:
    "rounded-lg bg-violet px-8 py-[13px] font-heading text-[14px] font-semibold text-white hover:bg-violet-hover",
  dark: "min-h-12 rounded-lg bg-indigo px-[18px] text-[14px] text-white shadow-button hover:bg-primary hover:shadow-button-hover",
};

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  /** Opens in a new tab with rel="noopener noreferrer" (WhatsApp, external). */
  external?: boolean;
  ariaLabel?: string;
};

export function Button({ href, children, variant = "primary", className = "", external, ariaLabel }: Props) {
  const cls = `${base} ${variants[variant]} ${className}`;
  const isPlainAnchor = external || /^(https?:|tel:|mailto:)/.test(href);
  if (isPlainAnchor) {
    return (
      <a
        href={href}
        className={cls}
        aria-label={ariaLabel}
        {...(external ? { target: "_blank", rel: "noopener noreferrer nofollow" } : {})}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} aria-label={ariaLabel}>
      {children}
    </Link>
  );
}
