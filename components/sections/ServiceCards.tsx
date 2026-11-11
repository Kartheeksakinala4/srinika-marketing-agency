import Link from "next/link";
import { Button } from "@/components/ui/Button";

export type ServiceCard = { icon: string; title: string; description: string; href: string };

/** Grey service cards with emoji icon tiles (original "Top Services" embed). */
export function ServiceCards({ cards, viewMore }: { cards: ServiceCard[]; viewMore?: { label: string; href: string } }) {
  return (
    <div className="mx-auto max-w-[978px] px-5 pt-10 desk:px-0 pb-6 text-center desk:pt-[50px] desk:pb-[50px]">
      <div className="grid gap-5 text-left md:grid-cols-2 desk:grid-cols-3">
        {cards.map((card) => (
          <div
            key={card.title}
            className="flex flex-col rounded-xl border border-line bg-card p-[26px] transition-[box-shadow,border-color] duration-150 hover:border-violet hover:shadow-[0_4px_14px_rgba(124,92,255,0.12)]"
          >
            <div
              aria-hidden
              className="mb-4 flex h-11 w-11 items-center justify-center rounded-[10px] bg-lavender text-[21px] text-violet"
            >
              {card.icon}
            </div>
            <h3 className="mb-2 font-heading text-[17px] leading-[1.3] font-semibold text-navy">{card.title}</h3>
            <p className="mb-[18px] grow text-[14px] leading-[1.55] text-ink">{card.description}</p>
            <Link
              href={card.href}
              className="inline-flex items-center gap-1 text-[13px] font-semibold text-violet hover:underline"
              aria-label={`Learn more about ${card.title}`}
            >
              Learn more →
            </Link>
          </div>
        ))}
      </div>
      {viewMore && (
        <Button href={viewMore.href} variant="violet" className="mt-9">
          {viewMore.label}
        </Button>
      )}
    </div>
  );
}
