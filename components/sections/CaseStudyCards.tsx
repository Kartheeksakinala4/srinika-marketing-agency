export type CaseStudy = { stat: string; statLabel: string; industry: string; title: string; story: string };

/** Case study cards with gradient stat column (original "Case Studies (Version 3)" embed). */
export function CaseStudyCards({ items }: { items: CaseStudy[] }) {
  return (
    <div className="mx-auto grid max-w-[500px] gap-[22px] px-5 py-[30px] min-[801px]:px-0 min-[801px]:max-w-[1060px] min-[801px]:grid-cols-2">
      {items.map((item) => (
        <article
          key={item.title}
          className="grid overflow-hidden rounded-[14px] border border-line bg-white transition-[box-shadow,transform] duration-150 hover:-translate-y-[3px] hover:shadow-[0_12px_26px_rgba(42,36,100,0.12)] min-[481px]:grid-cols-[130px_1fr]"
        >
          <div className="flex flex-col items-center justify-center bg-[linear-gradient(160deg,#2a2464_0%,#7c5cff_100%)] px-[14px] py-5 text-center text-white">
            <div className="font-heading text-[26px] leading-[1.1] font-bold">{item.stat}</div>
            <div className="mt-1.5 text-[11px] leading-[1.4] text-line">{item.statLabel}</div>
          </div>
          <div className="px-6 py-[22px]">
            <p className="mb-2 text-[11px] font-bold tracking-[0.5px] text-violet uppercase">{item.industry}</p>
            <h3 className="mb-[10px] font-heading text-[16.5px] leading-[1.4] font-semibold text-navy">{item.title}</h3>
            <p className="text-[13px] leading-[1.7] text-muted">{item.story}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
