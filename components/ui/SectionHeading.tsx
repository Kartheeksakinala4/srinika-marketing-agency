import type { ReactNode } from "react";

/** Purple bold label above section headings (Hostinger "body" text, #9661f0, bold). */
export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`font-body text-[16px] font-bold leading-[1.65] text-eyebrow ${className}`}>{children}</p>;
}

type Props = {
  eyebrow?: ReactNode;
  title: ReactNode;
  intro?: ReactNode;
  /** Heading level; defaults to h2. */
  as?: "h1" | "h2" | "h3";
  align?: "center" | "left";
  className?: string;
  titleClassName?: string;
  introClassName?: string;
};

/** Eyebrow + heading + optional intro paragraph, the pattern used by every section. */
export function SectionHeading({
  eyebrow,
  title,
  intro,
  as: Tag = "h2",
  align = "center",
  className = "",
  titleClassName = "",
  introClassName = "",
}: Props) {
  const alignCls = align === "center" ? "text-center" : "text-center desk:text-left";
  return (
    <div className={`${alignCls} ${className}`}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <Tag className={`text-ink ${eyebrow ? "mt-3 desk:mt-6" : ""} ${titleClassName}`}>{title}</Tag>
      {intro && <p className={`mt-6 desk:mt-9 ${introClassName}`}>{intro}</p>}
    </div>
  );
}
