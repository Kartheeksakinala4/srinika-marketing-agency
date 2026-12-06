import type { ReactNode } from "react";

/** Uppercase indigo tagline with a short rule after it (both sides when centred). */
export function Eyebrow({ children, align = "left", dark = false, className = "" }: { children: ReactNode; align?: "left" | "center"; dark?: boolean; className?: string }) {
  const rule = <span aria-hidden className={`h-px w-10 shrink-0 ${dark ? "bg-white" : "bg-base"}`} />;
  return (
    <p
      className={`flex items-center gap-3 font-body text-[14px] leading-none font-semibold tracking-[0.02em] uppercase desk:text-[16px] ${
        dark ? "text-white" : "text-base"
      } ${align === "center" ? "justify-center" : ""} ${className}`}
    >
      {align === "center" && rule}
      <span>{children}</span>
      {rule}
    </p>
  );
}

type Props = {
  eyebrow?: ReactNode;
  title: ReactNode;
  intro?: ReactNode;
  as?: "h1" | "h2" | "h3";
  align?: "center" | "left";
  dark?: boolean;
  className?: string;
  titleClassName?: string;
  introClassName?: string;
};

/** Eyebrow + uppercase title + optional intro — the heading pattern used on every section. */
export function SectionHeading({ eyebrow, title, intro, as: Tag = "h2", align = "center", dark = false, className = "", titleClassName = "", introClassName = "" }: Props) {
  const center = align === "center";
  return (
    <div className={`${center ? "mx-auto text-center" : ""} ${className}`}>
      {eyebrow && <Eyebrow align={align} dark={dark}>{eyebrow}</Eyebrow>}
      <Tag className={`uppercase ${dark ? "text-white" : "text-ink"} ${eyebrow ? "mt-4 desk:mt-5" : ""} ${center ? "mx-auto max-w-[900px]" : ""} ${titleClassName}`}>
        {title}
      </Tag>
      {intro && <p className={`mt-4 ${dark ? "text-white/80" : ""} ${center ? "mx-auto max-w-[760px]" : ""} ${introClassName}`}>{intro}</p>}
    </div>
  );
}
