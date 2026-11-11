import Image from "next/image";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { Container } from "@/components/ui/Container";
import { EXPERTISE } from "@/content/about";

/** "Our Expertise" block with team photo and specialist role cards (About page and /landingpage). */
export function ExpertiseSection() {
  return (
    <section id="team" className="bg-page">
      <Container className="pt-[52px] pb-8 desk:pt-6 desk:pb-12">
        <Eyebrow className="text-center">{EXPERTISE.eyebrow}</Eyebrow>
        <h2 className="mt-2 text-center text-ink desk:mt-[14px] desk:text-[48px] desk:leading-[1.3]">{EXPERTISE.title}</h2>

        <div className="mt-6 grid gap-6 desk:mt-4 desk:grid-cols-[418px_1fr] desk:gap-[31px] desk:pl-[76px]">
          <Image
            src={EXPERTISE.image}
            alt={EXPERTISE.imageAlt}
            width={1536}
            height={1024}
            sizes="(min-width: 920px) 418px, 100vw"
            className="order-2 mx-auto h-[320px] w-full max-w-[418px] object-cover desk:order-1 desk:h-[304px]"
          />
          <div className="order-1 desk:order-2">
            <p className="text-center desk:text-left">{EXPERTISE.text}</p>
            <div className="px-5 py-5 desk:pr-[22px] desk:pl-0">
              <h3 className="mb-5 font-heading text-[18px] leading-[1.3] font-semibold text-ink">{EXPERTISE.rolesTitle}</h3>
              <ul className="grid grid-cols-2 gap-[14px] sm:grid-cols-4">
                {EXPERTISE.roles.map((r) => (
                  <li key={r.name} className="flex items-start gap-[10px] rounded-[10px] border border-line bg-[#f7f6fc] p-4">
                    <span aria-hidden className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-lavender text-[15px] text-violet">
                      {r.icon}
                    </span>
                    <span className="font-heading text-[13.5px] leading-[1.3] font-semibold text-navy">{r.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
