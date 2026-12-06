/** Icon tiles (e.g. "What We Track to Prove It's Working"), reference card style. */
export function IconTileGrid({ items, dark = false }: { items: { icon: string; name: string }[]; dark?: boolean }) {
  return (
    <ul className="grid grid-cols-1 gap-5 min-[420px]:grid-cols-2 md:grid-cols-4">
      {items.map((it) => (
        <li
          key={it.name}
          className={`rounded-[10px] p-6 text-center transition-transform hover:-translate-y-1 ${dark ? "border border-white/10 bg-white/5" : "border border-line bg-white shadow-card"}`}
        >
          <span aria-hidden className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-base text-[26px] text-white shadow-button">
            {it.icon}
          </span>
          <span className={`text-[15px] font-semibold uppercase ${dark ? "text-white" : "text-ink"}`}>{it.name}</span>
        </li>
      ))}
    </ul>
  );
}
