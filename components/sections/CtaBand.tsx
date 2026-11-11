import type { ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

type Props = {
  title: ReactNode;
  text?: ReactNode;
  button: { label: string; href: string; external?: boolean };
  /** Heading level used by the original page (most pages use h2, About uses h3). */
  as?: "h2" | "h3";
  id?: string;
  /** Override the 700px heading width used by most CTA bands. */
  titleClassName?: string;
  /** Shorter band (Portfolio page). */
  compact?: boolean;
  /** Background override (default #1e105a). */
  bgClassName?: string;
};

/** Deep indigo (#1e105a) call-to-action band used at the end of most pages. */
export function CtaBand({ title, text, button, as: Tag = "h2", id = "cta", titleClassName = "max-w-[700px]", compact = false, bgClassName = "bg-indigo" }: Props) {
  return (
    <section id={id} className={bgClassName}>
      <Container
        className={`flex flex-col items-center justify-center text-center ${
          compact ? "min-h-[368px] py-8 desk:min-h-[359px] desk:py-11" : "min-h-[493px] py-[76px] desk:min-h-[490px] desk:py-[84px]"
        }`}
      >
        <Tag className={`${titleClassName} text-[34px] leading-[1.15] text-page desk:text-[52px]`}>{title}</Tag>
        {text && <p className="mt-6 max-w-[700px] text-page">{text}</p>}
        <Button href={button.href} external={button.external} className="mt-8 desk:mt-11">
          {button.label}
        </Button>
      </Container>
    </section>
  );
}
