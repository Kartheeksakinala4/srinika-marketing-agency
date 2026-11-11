import Image from "next/image";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { Container } from "@/components/ui/Container";
import { FOUNDER } from "@/content/about";

/** "Meet the Founder" block (About page and /landingpage). */
export function FounderSection() {
  return (
    <section id="founder" className="bg-page">
      <Container className="pt-4 pb-10 desk:pt-10 desk:pb-[52px]">
        <Eyebrow className="text-center">{FOUNDER.eyebrow}</Eyebrow>
        <h2 className="mt-4 text-center text-ink desk:mt-[15px] desk:text-[48px] desk:leading-[1.3]">{FOUNDER.title}</h2>

        <div className="mt-4 grid gap-4 desk:mt-6 desk:grid-cols-[320px_1fr] desk:gap-[51px] desk:pl-20">
          <Image
            src={FOUNDER.image}
            alt={FOUNDER.imageAlt}
            width={640}
            height={640}
            sizes="(min-width: 920px) 320px, 100vw"
            className="mx-auto aspect-square w-full max-w-[320px] object-cover"
          />
          <div className="text-center desk:text-left">
            <p className="text-[16px] leading-[1.3] font-bold desk:text-[18px]">{FOUNDER.name}</p>
            <p className="text-[#7c7cff]">{FOUNDER.role}</p>
            {FOUNDER.bio.map((para, i) => (
              <p key={i} className={`desk:text-justify ${i === 0 ? "mt-2 mb-2 text-[#0b0b0b]" : ""}`}>
                {para}
              </p>
            ))}
            <p className="mt-5 mb-[10px] font-heading text-[15px] font-semibold text-navy">{FOUNDER.specializationsTitle}</p>
            <ul className="flex flex-wrap justify-center gap-2 desk:justify-start">
              {FOUNDER.specializations.map((s) => (
                <li key={s} className="rounded-[18px] bg-lavender px-[10px] py-[5px] text-[12px] font-medium whitespace-nowrap text-[#534ab7]">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
