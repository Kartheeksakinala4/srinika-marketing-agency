import type { ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { ROUTES, whatsappLink } from "@/content/site";

type Props = {
  title: ReactNode;
  text?: ReactNode;
  button: { label: string; href: string; external?: boolean };
  /** Second button (defaults to WhatsApp "Live Chat"); pass null to hide. */
  secondary?: { label: string; href: string; external?: boolean } | null;
  as?: "h2" | "h3";
  id?: string;
};

/** Navy call-to-action band with concentric-circle decoration (reference style). */
export function CtaBand({ title, text, button, secondary, as: Tag = "h2", id = "cta" }: Props) {
  // Default second button: WhatsApp "Live Chat", or Contact when the main button is already WhatsApp.
  const primaryIsWhatsApp = button.href.startsWith("https://wa.me/");
  const fallback = primaryIsWhatsApp ? { label: "Contact Us", href: ROUTES.contact } : { label: "Live Chat", href: whatsappLink(), external: true };
  const second = secondary === undefined ? fallback : secondary;
  return (
    <section id={id} className="relative overflow-hidden bg-navy">
      <div aria-hidden className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full border-[36px] border-white/10 desk:h-[400px] desk:w-[400px] desk:border-[46px]">
        <div className="absolute inset-[28px] rounded-full border-[30px] border-white/10" />
      </div>
      <div aria-hidden className="pointer-events-none absolute -right-24 -bottom-32 h-72 w-72 rounded-full border-[36px] border-white/10 desk:h-[400px] desk:w-[400px] desk:border-[46px]">
        <div className="absolute inset-[28px] rounded-full border-[30px] border-white/10" />
      </div>
      <Container className="relative py-20 text-center desk:py-28">
        <Tag className="mx-auto max-w-[860px] text-[30px] leading-[1.25] font-bold text-white uppercase desk:text-[48px]">{title}</Tag>
        {text && <p className="mx-auto mt-5 max-w-[760px] text-white/80">{text}</p>}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <Button href={button.href} external={button.external}>
            {button.label}
          </Button>
          {second && (
            <Button href={second.href} external={second.external} variant="outline">
              {second.label === "Live Chat" && <WhatsAppIcon className="h-5 w-5" />}
              {second.label}
            </Button>
          )}
        </div>
      </Container>
    </section>
  );
}
