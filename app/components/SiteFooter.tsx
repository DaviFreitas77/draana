import Image from "next/image";
import { whatsappUrl } from "../lib/site";

const linkClass =
  "text-[9px] leading-[1.7] text-[#bfb3b5] transition hover:text-[#ead7ba] md:text-[10px]";
const columnClass =
  "flex flex-col items-start gap-[9px] md:gap-3";
const headingClass = "mb-0.5 mt-1 text-[10px] font-semibold text-[#fffafa]";

export function SiteFooter() {
  return (
    <footer className="relative mx-2 mb-2 min-h-[390px] overflow-hidden rounded-3xl bg-linear-to-br from-[#261c20] to-brand-footer px-6 pb-6 pt-[38px] text-[#eee5e6] sm:mx-2 sm:px-8 md:px-[7.2vw] md:pb-[25px] md:pt-[59px]">
      <div className="relative z-10 mx-auto grid max-w-[1230px] grid-cols-2 gap-x-[22px] gap-y-[30px] pb-[30px] lg:min-h-[205px] lg:grid-cols-[minmax(200px,1.45fr)_minmax(100px,0.8fr)_minmax(150px,0.95fr)_minmax(190px,1.15fr)] lg:gap-x-[clamp(30px,5vw,80px)] lg:pb-0">
        <div className="col-span-2 lg:col-span-1">
          <a
            className="inline-flex h-[56px] w-[90px] overflow-hidden rounded-[3px] bg-brand-bg p-0.5 md:h-[61px] md:w-[98px]"
            href="#inicio"
            aria-label="Dra. Ana Caroline — início"
          >
            <Image
              className="h-full w-full object-contain"
              src="/logo.png"
              alt=""
              width={216}
              height={135}
            />
          </a>
          <p className="mt-[15px] max-w-[330px] font-display text-base leading-[1.55] text-[#d3c7c9] md:text-[17px]">
            Estética avançada com cuidado para realçar sua beleza com
            naturalidade.
          </p>
        </div>

        <div className={columnClass}>
          <h2 className={headingClass}>Navegação</h2>
          <a className={linkClass} href="#sobre">A doutora</a>
          <a className={linkClass} href="#resultados">Resultados</a>
          <a className={linkClass} href="#tratamentos">Tratamentos</a>
          <a className={linkClass} href="#contato">Contato</a>
        </div>

        <div className={columnClass}>
          <h2 className={headingClass}>Contato</h2>
          <a className={linkClass} href={whatsappUrl} target="_blank" rel="noreferrer">
            WhatsApp
          </a>
          <a
            className={linkClass}
            href="https://www.instagram.com/draana.caroline/"
            target="_blank"
            rel="noreferrer"
          >
            @draana.caroline
          </a>
        </div>

        <div className={`${columnClass} col-span-2 lg:col-span-1`}>
          <h2 className={headingClass}>Atendimento presencial</h2>
          <p className="m-0 text-[9px] leading-[1.7] text-[#bfb3b5] md:text-[10px]">
            Suzano — SP
          </p>
          <p className="m-0 text-[9px] leading-[1.7] text-[#bfb3b5] md:text-[10px]">
            Endereço informado no agendamento.
          </p>
        </div>
      </div>

      <div className="relative z-10 mx-auto flex max-w-[1230px] flex-col gap-2 border-t border-white/10 pt-[19px] text-[8px] leading-[1.6] tracking-[0.02em] text-[#958a8d] md:flex-row md:items-center md:justify-between">
        <span>
          © {new Date().getFullYear()} Dra. Ana Caroline · CRBM 53936
        </span>
        <span>Resultados variam de pessoa para pessoa.</span>
      </div>
      <span
        className="pointer-events-none absolute bottom-[-0.12em] left-1/2 -translate-x-1/2 whitespace-nowrap font-display text-[25vw] leading-[0.85] tracking-[-0.075em] text-white/[0.035] md:text-[clamp(95px,19.5vw,280px)]"
        aria-hidden="true"
      >
        ANA CAROLINE
      </span>
    </footer>
  );
}
