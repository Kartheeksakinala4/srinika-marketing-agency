import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "violet" | "dark" | "light" | "outline";

const base =
  "inline-flex items-center justify-center gap-2 text-center font-body font-semibold leading-none rounded-full transition-all duration-300 ease-out";

/**
 * Pill buttons in the reference style.
 * primary/violet: indigo → navy on hover. dark: navy → indigo. light: soft grey pill (card links).
 * outline: white border (on dark backgrounds).
 */
const variants: Record<Variant, string> = {
  primary: "min-h-[52px] bg-base px-8 text-[16px] text-white shadow-button hover:bg-navy hover:shadow-button-hover desk:min-h-[58px] desk:px-[35px] desk:text-[17px]",
  violet: "min-h-[52px] bg-base px-8 text-[16px] text-white shadow-button hover:bg-navy hover:shadow-button-hover desk:min-h-[58px] desk:px-[35px] desk:text-[17px]",
  dark: "min-h-[52px] bg-navy px-8 text-[16px] text-white hover:bg-base desk:min-h-[58px] desk:px-[35px] desk:text-[17px]",
  light: "min-h-[40px] bg-soft px-5 text-[14px] text-ink hover:bg-base hover:text-white",
  outline: "min-h-[52px] border border-white/40 px-8 text-[16px] text-white hover:border-white hover:bg-white hover:text-navy desk:min-h-[58px]",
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
  if (external || /^(https?:|tel:|mailto:)/.test(href)) {
    return (
      <a href={href} className={cls} aria-label={ariaLabel} {...(external ? { target: "_blank", rel: "noopener noreferrer nofollow" } : {})}>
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
