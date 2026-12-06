import Image from "next/image";
import { ImageIcon } from "lucide-react";
import type { ImageSlot } from "@/content/images";

type Props = {
  slot: ImageSlot;
  className?: string;
  /** next/image sizes hint. */
  sizes?: string;
  priority?: boolean;
  /** Natural size used for next/image (aspect is controlled by the wrapper's className). */
  width?: number;
  height?: number;
};

/**
 * Renders a real image when the slot has a `src`, otherwise a labelled placeholder
 * (see content/images.ts). The wrapper fills its parent; size it with className.
 */
export function SlotImage({ slot, className = "", sizes = "100vw", priority, width = 1200, height = 900 }: Props) {
  if (slot.src) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <Image src={slot.src} alt={slot.alt} width={width} height={height} sizes={sizes} priority={priority} className="h-full w-full object-cover" />
      </div>
    );
  }
  return (
    <div
      role="img"
      aria-label={`Image placeholder: ${slot.label}`}
      className={`relative flex flex-col items-center justify-center gap-2 overflow-hidden bg-[linear-gradient(135deg,#e2e8f0,#eef0ff)] p-4 text-center text-[#64748b] ${className}`}
    >
      <ImageIcon aria-hidden className="h-9 w-9 opacity-60" strokeWidth={1.5} />
      <span className="max-w-[260px] text-[13px] leading-snug font-medium">{slot.label}</span>
      <span className="text-[12px] opacity-75">{slot.size}</span>
    </div>
  );
}
