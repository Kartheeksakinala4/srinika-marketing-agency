import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { SlotImage } from "@/components/ui/SlotImage";
import type { ImageSlot } from "@/content/images";

type Props = {
  eyebrow?: ReactNode;
  title: ReactNode;
  text?: ReactNode;
  actions?: ReactNode;
  image?: ImageSlot;
  /** Floating badge over the image (e.g. a stat). */
  badge?: { value: string; label: string };
  /** Breadcrumb trail for inner pages (Home is added automatically). */
  breadcrumb?: string;
  /** Extra content under the main row (e.g. stats). */
  children?: ReactNode;
};

/**
 * Light hero in the reference style: eyebrow, large uppercase H1, intro, pill buttons,
 * and a circular image with an indigo ring and floating badge.
 */
export function PageHero({ eyebrow, title, text, actions, image, badge, breadcrumb, children }: Props) {
  return (
    <section id="hero" className="bg-lines relative overflow-hidden bg-soft">
      {image && (
        <div aria-hidden className="pointer-events-none absolute top-0 right-0 hidden h-full w-[34%] bg-navy [clip-path:polygon(35%_0,100%_0,100%_100%,75%_100%)] desk:block" />
      )}
      <Container className={`relative grid items-center gap-12 py-14 desk:min-h-[560px] desk:py-16 ${image ? "desk:grid-cols-[1.1fr_0.9fr]" : ""}`}>
        <div className={image ? "" : "mx-auto max-w-[900px] text-center"}>
          {breadcrumb && (
            <nav aria-label="Breadcrumb" className={`mb-6 flex items-center gap-1.5 text-[14px] ${image ? "" : "justify-center"}`}>
              <Link href="/" className="hover:text-base">
                Home
              </Link>
              <ChevronRight aria-hidden size={14} />
              <span aria-current="page" className="font-medium text-base">
                {breadcrumb}
              </span>
            </nav>
          )}
          {eyebrow && <Eyebrow align={image ? "left" : "center"}>{eyebrow}</Eyebrow>}
          <h1 className="mt-5 text-[34px] leading-[1.15] font-bold text-ink uppercase desk:text-[58px]">{title}</h1>
          {text && <p className={`mt-6 text-[16px] desk:text-[17px] ${image ? "max-w-[620px]" : "mx-auto max-w-[760px]"}`}>{text}</p>}
          {actions && <div className={`mt-9 flex flex-wrap gap-3 ${image ? "" : "justify-center"}`}>{actions}</div>}
        </div>

        {image && image.wide && (
          // Wide banner with built-in text: shown uncropped in a framed 16:9 card.
          <div className="relative mx-auto w-full max-w-[640px]">
            <span aria-hidden className="absolute -right-3 -bottom-3 h-full w-full rounded-[18px] bg-base" />
            <SlotImage
              slot={image}
              priority
              width={1600}
              height={900}
              sizes="(min-width: 920px) 560px, 95vw"
              className="relative aspect-video w-full rounded-[18px] border-[6px] border-white shadow-image"
            />
          </div>
        )}

        {image && !image.wide && (
          <div className="relative mx-auto w-full max-w-[320px] sm:max-w-[460px]">
            <div className={`aspect-square rounded-full ${image.round ? "shadow-image" : "border-[10px] border-base bg-white shadow-image"}`}>
              <SlotImage slot={image} priority sizes="(min-width: 920px) 460px, 90vw" className="h-full w-full rounded-full" />
            </div>
            {badge && (
              <div className="absolute -bottom-4 -left-2 rounded-2xl border-4 border-base bg-white px-6 py-4 shadow-card desk:-left-8">
                <p className="text-[34px] leading-none font-bold text-base">{badge.value}</p>
                <p className="mt-1 text-[13px] font-semibold tracking-wide text-ink uppercase">{badge.label}</p>
              </div>
            )}
          </div>
        )}
      </Container>
      {children}
    </section>
  );
}
