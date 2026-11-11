import { Code, MapPin, Search, Target, Zap, type LucideIcon } from "lucide-react";

/** Rounded-square icon tile used on the original SEO Services / Website Development cards. */
const ICONS: Record<string, LucideIcon> = { code: Code, "map-pin": MapPin, target: Target, zap: Zap, search: Search };

export type FeatureIconName = keyof typeof ICONS;

export function FeatureIcon({ name, tone = "light" }: { name: string; tone?: "light" | "medium" }) {
  const Icon = ICONS[name] ?? Target;
  const cls = tone === "light" ? "bg-[#e1d6fa] text-[#50259a]" : "bg-[#d2c6eb] text-[#3e1d76]";
  return (
    <span aria-hidden className={`flex h-12 w-12 items-center justify-center rounded-xl ${cls}`}>
      <Icon size={24} strokeWidth={2} />
    </span>
  );
}
