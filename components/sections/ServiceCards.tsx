import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SlotImage } from "@/components/ui/SlotImage";
import type { ImageSlot } from "@/content/images";

export type ServiceCard = { icon: string; title: string; description: string; href: string };

/** Service cards (reference style): image, indigo icon badge, uppercase title, pill link, faded index number. */
export function ServiceCards({ cards, images, viewMore }: { cards: ServiceCard[]; images?: ImageSlot[]; viewMore?: { label: string; href: string } }) {
  return (
    <div>
      <div className="grid gap-7 md:grid-cols-2 desk:grid-cols-3">
        {cards.map((card, i) => (
          <article
            key={card.title}
            className="group relative flex flex-col overflow-hidden rounded-[10px] border border-line bg-white p-3 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover"
          >
            <div className="relative">
              {images?.[i] && <SlotImage slot={images[i]} sizes="(min-width: 920px) 380px, 100vw" className="aspect-[16/10] w-full rounded-[8px]" />}
              <span
                aria-hidden
                className={`flex h-14 w-14 items-center justify-center rounded-[10px] bg-base text-[26px] text-white shadow-button ${
                  images?.[i] ? "absolute right-3 -bottom-7" : "mt-3 ml-3"
                }`}
              >
                {card.icon}
              </span>
            </div>
            <div className="relative flex grow flex-col px-4 pt-9 pb-5">
              <h3 className="text-[20px] leading-[1.35] font-bold uppercase desk:text-[22px]">{card.title}</h3>
              <p className="mt-3 grow text-[15px]">{card.description}</p>
              <Link
                href={card.href}
                className="mt-6 inline-flex w-fit items-center gap-2 rounded-md bg-soft px-4 py-2 text-[14px] font-medium text-ink transition-colors group-hover:bg-base group-hover:text-white"
                aria-label={`Learn more about ${card.title}`}
              >
                Learn more <ArrowRight aria-hidden size={14} />
              </Link>
              <span aria-hidden className="text-outline-navy absolute right-5 bottom-3 text-[64px] leading-none font-bold">
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>
          </article>
        ))}
      </div>
      {viewMore && (
        <div className="mt-12 text-center">
          <Button href={viewMore.href}>{viewMore.label}</Button>
        </div>
      )}
    </div>
  );
}
