/** Small centred icon tiles (e.g. "What We Track to Prove It's Working"). */
export function IconTileGrid({ items }: { items: { icon: string; name: string }[] }) {
  return (
    <ul className="grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 md:grid-cols-4">
      {items.map((it) => (
        <li key={it.name} className="rounded-xl border border-line bg-[#f7f6fc] p-5 text-center">
          <span aria-hidden className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-[10px] bg-lavender text-[19px] text-violet">
            {it.icon}
          </span>
          <span className="font-heading text-[14px] leading-[1.3] font-semibold text-navy">{it.name}</span>
        </li>
      ))}
    </ul>
  );
}
