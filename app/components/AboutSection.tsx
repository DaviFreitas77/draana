import { whatsappUrl } from "../lib/site";
import { SectionEyebrow } from "./SectionEyebrow";

const buttonClass =
  "inline-flex min-h-12 items-center justify-center px-[17px] text-[9px] font-semibold tracking-[0.08em] transition duration-200 hover:-translate-y-0.5";

export function AboutSection() {
  return (
    <section
      className="relative min-h-[475px] overflow-hidden bg-brand-deep px-6 py-[66px] text-[#fff9f9] md:px-[7.2vw] md:py-[82px]"
      id="sobre"
    >
      <div
        className="pointer-events-none absolute right-[4%] top-1/2 select-none -translate-y-1/2 font-display text-[clamp(15rem,35vw,32.5rem)] italic leading-none tracking-[-0.12em] text-[#f4e4e6]/[0.08]"
        aria-hidden="true"
      >
        AC
      </div>
      <div className="relative z-10 ml-0 max-w-[680px] md:ml-[8%]">
        <SectionEyebrow tone="light">Prazer, sou a Ana</SectionEyebrow>
        <h2 className="font-display text-[45px] leading-[1.1] tracking-[-0.045em] md:text-[clamp(42px,5vw,62px)]">
          Técnica e delicadeza,
          <br />
          em cada <em className="font-normal text-[#e7cbd0]">escolha.</em>
        </h2>
        <p className="mb-[21px] mt-[18px] max-w-[455px] text-[11px] leading-[1.9] text-[#e1d5d7]">
          Sou a Dra. Ana Caroline, pós-graduada em Estética Avançada e Citologia
          Clínica. Acredito em um atendimento próximo, que acolhe suas
          expectativas e valoriza a sua individualidade.
        </p>
        <div className="mb-6 flex gap-[clamp(28px,5vw,70px)]">
          <span className="flex flex-col gap-[6px]">
            <strong className="font-display text-sm font-normal text-[#f5e4e6]">
              CRBM 53936
            </strong>
            <small className="text-[8px] tracking-[0.04em] text-[#c9babc]">
              Responsabilidade e cuidado
            </small>
          </span>
          <span className="flex flex-col gap-[6px]">
            <strong className="font-display text-sm font-normal text-[#f5e4e6]">
              Suzano — SP
            </strong>
            <small className="text-[8px] tracking-[0.04em] text-[#c9babc]">
              Atendimento com hora marcada
            </small>
          </span>
        </div>
        <a
          className={`${buttonClass} bg-brand-rose text-brand-deep hover:bg-white`}
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
        >
          Vamos conversar{" "}
          <span className="ml-2 text-sm text-brand-gold">↗</span>
        </a>
      </div>
      <div className="absolute bottom-5 right-[22px] flex items-center gap-3 text-[7px] tracking-[0.16em] text-[#d3bda0] [writing-mode:vertical-rl] md:bottom-10 md:right-[7.2vw]">
        <span>01</span>
        <i className="h-[45px] w-px bg-[#b9a2a3]" />
        <span>ESTÉTICA AVANÇADA</span>
      </div>
    </section>
  );
}
