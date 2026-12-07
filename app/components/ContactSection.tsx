import { whatsappUrl } from "../lib/site";
import { SectionEyebrow } from "./SectionEyebrow";

const buttonClass =
  "inline-flex min-h-12 items-center justify-center px-[17px] text-[9px] font-semibold tracking-[0.08em] transition duration-200 hover:-translate-y-0.5";

export function ContactSection() {
  return (
    <section
      className="relative mx-auto flex max-w-[1600px] flex-col items-center px-6 py-[72px] text-center md:px-[7.2vw] md:py-[94px]"
      id="contato"
    >
      <div
        className="pointer-events-none absolute right-[6%] top-[14%] text-[34px] text-[#e7d4d7] md:right-[17%] md:top-[24%] md:text-5xl"
        aria-hidden="true"
      >
        ✳
      </div>
      <SectionEyebrow>Seu próximo passo</SectionEyebrow>
      <h2 className="font-display text-[clamp(42px,11vw,54px)] leading-[1.06] tracking-[-0.045em] md:text-[clamp(44px,5.2vw,68px)]">
        Vamos cuidar de você
        <br />
        com <em className="font-normal text-brand-wine">calma?</em>
      </h2>
      <p className="mb-6 mt-[17px] max-w-[390px] text-[11px] leading-[1.8] text-brand-muted">
        Agende uma avaliação e descubra, em uma conversa, o cuidado ideal para o
        seu momento.
      </p>
      <a
        className={`${buttonClass} bg-brand-wine text-white hover:bg-[#623843]`}
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
      >
        Agendar pelo WhatsApp{" "}
        <span className="ml-2 text-sm text-[#e8d2a4]">↗</span>
      </a>
      <a
        className="mt-[18px] text-[9px] text-[#76676a] transition hover:text-brand-gold"
        href="https://www.instagram.com/draana.caroline/"
        target="_blank"
        rel="noreferrer"
      >
        Acompanhe no Instagram{" "}
        <span className="ml-2 text-sm text-brand-gold">↗</span>
      </a>
    </section>
  );
}
