import { CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SlotImage } from "@/components/ui/SlotImage";
import { FOUNDER } from "@/content/about";
import { IMAGES } from "@/content/images";

/** "Meet the Founder" (About page and /landingpage), reference-style split layout. */
export function FounderSection() {
  return (
    <section id="founder" className="bg-white">
      <Container className="py-20 desk:py-28">
        <SectionHeading eyebrow={FOUNDER.eyebrow} title={FOUNDER.title} />
        <div className="mt-14 grid items-center gap-12 desk:grid-cols-[0.9fr_1.1fr] desk:gap-16">
          <div className="bg-dots relative mx-auto w-full max-w-[480px] rounded-full p-4">
            {/* The founder portrait already has its own circular frame. */}
            <SlotImage slot={IMAGES.founder} sizes="(min-width: 920px) 480px, 90vw" width={1254} height={1254} className="aspect-square w-full rounded-full shadow-image" />
          </div>
          <div>
            <h3 className="text-[26px] font-bold uppercase">{FOUNDER.name}</h3>
            <p className="mt-1 font-medium text-base">{FOUNDER.role}</p>
            {FOUNDER.bio.map((para) => (
              <p key={para.slice(0, 20)} className="mt-5">
                {para}
              </p>
            ))}
            <h4 className="mt-8 text-[18px] font-bold uppercase">{FOUNDER.specializationsTitle}</h4>
            <ul className="mt-4 grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {FOUNDER.specializations.map((s) => (
                <li key={s} className="flex items-center gap-3 text-[15px] text-ink">
                  <CheckCircle2 aria-hidden size={18} className="shrink-0 text-base" /> {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
