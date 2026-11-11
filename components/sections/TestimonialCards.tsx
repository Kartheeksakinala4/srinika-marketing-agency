export type Testimonial = { quote: string; name: string; role: string };

/** Grey testimonial cards with XL shadow (original Hostinger GridCard + text). */
export function TestimonialCards({ items }: { items: Testimonial[] }) {
  return (
    <div className="mx-auto grid max-w-[1069px] gap-4 px-2 md:px-0 md:grid-cols-3 desk:gap-[18px]">
      {items.map((t) => (
        <figure
          key={t.name}
          className="flex min-h-[246px] flex-col rounded-2xl bg-card px-6 pt-6 pb-10 text-center shadow-card-xl desk:min-h-[264px] desk:pr-12 desk:pb-[50px] desk:text-left"
        >
          <blockquote className="font-body text-[15px] leading-[1.3] text-ink">{t.quote}</blockquote>
          <figcaption className="mt-auto pt-8 desk:pt-6 text-[13px] leading-[1.3] text-ink desk:text-[15px]">
            <span className="text-primary">{t.name}</span> - {t.role}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
