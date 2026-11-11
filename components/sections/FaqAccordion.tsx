export type Faq = { question: string; answer: string };

/** FAQ list using native <details> (first item open, as on the original Contact page). */
export function FaqAccordion({ items }: { items: Faq[] }) {
  return (
    <div className="mx-auto max-w-[720px] px-5">
      {items.map((faq, i) => (
        <details
          key={faq.question}
          open={i === 0}
          className="group mb-[10px] rounded-[10px] border border-line bg-[#f7f6fc] px-5 py-4 open:border-violet open:bg-white"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-heading text-[15px] font-semibold text-navy [&::-webkit-details-marker]:hidden">
            {faq.question}
            <span aria-hidden className="shrink-0 text-[20px] font-normal text-violet">
              <span className="group-open:hidden">+</span>
              <span className="hidden group-open:inline">−</span>
            </span>
          </summary>
          <p className="mt-3 text-[14px] leading-[1.7] text-muted">{faq.answer}</p>
        </details>
      ))}
    </div>
  );
}
