import { whatsappLink } from "@/content/site";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

/** Floating WhatsApp button shown on every page (Hostinger site-wide WhatsApp widget). */
export function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer nofollow"
      aria-label="Chat with us on WhatsApp"
      className="fixed right-4 bottom-5 z-30 desk:bottom-[42%] flex h-[52px] w-[52px] items-center justify-center rounded-full bg-[#1f7d53] text-white shadow-[0_4px_12px_#00000026] ring-4 ring-white transition-transform hover:scale-105 desk:right-4 desk:h-16 desk:w-16"
    >
      <WhatsAppIcon className="h-7 w-7 desk:h-9 desk:w-9" />
    </a>
  );
}
