import { Sparkle } from "lucide-react";

/** Scrolling outlined text band (decorative, reference style). Words come from the agency's own service names. */
export function Marquee({ words }: { words: string[] }) {
  const row = (
    <div className="flex shrink-0 items-center gap-10 pr-10">
      {words.map((w) => (
        <span key={w} className="flex items-center gap-10">
          <span className="text-outline-navy text-[56px] leading-none font-bold whitespace-nowrap uppercase desk:text-[96px]">{w}</span>
          <Sparkle aria-hidden className="h-10 w-10 shrink-0 text-base desk:h-14 desk:w-14" strokeWidth={1.5} />
        </span>
      ))}
    </div>
  );
  return (
    <div aria-hidden className="overflow-hidden bg-white py-10 desk:py-16">
      <div className="animate-marquee flex w-max">
        {row}
        {row}
      </div>
    </div>
  );
}
