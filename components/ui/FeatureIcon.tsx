import { Code, MapPin, Search, Target, Zap, type LucideIcon } from "lucide-react";

/** Rounded-square icon tile used on the original SEO Services / Website Development cards. */
const ICONS: Record<string, LucideIcon> = { code: Code, "map-pin": MapPin, target: Target, zap: Zap, search: Search };

export type FeatureIconName = keyof typeof ICONS;

export function FeatureIcon({ name, tone = "light" }: { name: string; tone?: "light" | "medium" }) {
  const Icon = ICONS[name] ?? Target;
  const cls = tone === "light" ? "bg-base text-white shadow-button" : "bg-navy text-white";
  return (
    <span aria-hidden className={`flex h-16 w-16 items-center justify-center rounded-[10px] ${cls}`}>
      <Icon size={28} strokeWidth={1.8} />
    </span>
  );
}
