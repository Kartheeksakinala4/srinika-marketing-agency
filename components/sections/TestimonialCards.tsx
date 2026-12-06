import { Quote } from "lucide-react";

export type Testimonial = { quote: string; name: string; role: string };

const initials = (name: string) =>
  name
    .replace(/^Dr\.\s*/, "")
    .split(/\s+/)
    .map((p) => p.replace(/[^A-Za-z]/g, "")[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();

/** Testimonial cards (reference style): dashed border, initials avatar, name/role, quote marks. */
export function TestimonialCards({ items }: { items: Testimonial[] }) {
  return (
    <div className="grid gap-7 pt-8 md:grid-cols-3">
      {items.map((t) => (
        <figure key={t.name} className="relative rounded-[10px] bg-soft p-2">
          <div className="relative h-full rounded-[8px] border border-dashed border-base/50 bg-white px-6 pt-14 pb-7">
            <span
              aria-hidden
              className="absolute -top-8 left-6 flex h-16 w-16 items-center justify-center rounded-full border-4 border-white bg-base text-[20px] font-bold text-white shadow-button"
            >
              {initials(t.name)}
            </span>
            <figcaption className="absolute top-4 right-6 text-right">
              <p className="text-[17px] font-semibold text-ink uppercase">{t.name}</p>
              <p className="max-w-[200px] text-[13px] leading-snug">{t.role}</p>
            </figcaption>
            <Quote aria-hidden className="mt-6 h-6 w-6 fill-ink text-ink" />
            <blockquote className="mt-3 text-[15px] leading-[1.75]">{t.quote}</blockquote>
          </div>
        </figure>
      ))}
    </div>
  );
}
