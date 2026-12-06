import { SlotImage } from "@/components/ui/SlotImage";
import type { ImageSlot } from "@/content/images";

export type CaseStudy = { stat: string; statLabel: string; industry: string; title: string; story: string };

/** Project cards (reference "successful project" style): tall image, stat badge, content panel. */
export function CaseStudyCards({ items, images }: { items: CaseStudy[]; images?: ImageSlot[] }) {
  return (
    <div className="grid gap-7 md:grid-cols-2">
      {items.map((item, i) => (
        <article key={item.title} className="group overflow-hidden rounded-[14px] bg-white shadow-card transition-shadow hover:shadow-card-hover">
          <div className="relative">
            {images?.[i] && <SlotImage slot={images[i]} sizes="(min-width: 768px) 580px, 100vw" className="aspect-[4/3] w-full" />}
            <div className="absolute bottom-4 left-4 rounded-xl bg-base px-5 py-3 text-white shadow-button">
              <p className="text-[30px] leading-none font-bold">{item.stat}</p>
              <p className="mt-1 text-[12px] tracking-wide uppercase">{item.statLabel}</p>
            </div>
          </div>
          <div className="p-6 desk:p-8">
            <p className="text-[13px] font-bold tracking-[0.06em] text-base uppercase">{item.industry}</p>
            <h3 className="mt-2 text-[20px] leading-[1.35] font-bold uppercase">{item.title}</h3>
            <p className="mt-3 text-[15px]">{item.story}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
