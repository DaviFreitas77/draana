import Image from "next/image";
import { whatsappUrl } from "../lib/site";

const buttonClass =
  "inline-flex min-h-12 items-center justify-center px-[17px] text-[9px] font-semibold tracking-[0.08em] transition duration-200 hover:-translate-y-0.5";

export function HeroSection() {
  return (
    <section
      className="mx-auto grid max-w-[1800px] grid-cols-1 items-center gap-8 md:px-6 py-[42px] md:min-h-[640px] md:grid-cols-[minmax(0,0.92fr)_minmax(300px,1fr)] md:gap-[clamp(2rem,7vw,6.25rem)] md:px-[7.2vw] md:py-[54px] md:pb-[65px]"
      id="inicio"
    >
      <div className="pt-0 md:pt-[10px]">
        <p className="mb-6 inline-flex items-center gap-2 rounded-full bg-[#f4edee] px-[14px] py-[10px] font-light text-sm  tracking-[0.07em] text-brand-wine">
          <span className="h-1.5 w-1.5 rounded-full bg-[#b99179] " />
          Estética avançada{" "}
          <i className="text-[13px] not-italic text-brand-gold">·</i> Suzano, SP
        </p>
        <h1 className=" tracking-[-0.045em]  text-5xl md:text-7xl">
          Estética avançada para resultados
          <em className="font-normal text-brand-wine"> naturais.</em>
        </h1>
        <p className="mb-[25px] mt-[23px] max-w-[500px] md:text-lg leading-[1.9] text-brand-muted">
          Cada tratamento é pensado de forma individualizada, unindo
          conhecimento, tecnologia e sensibilidade para valorizar sua beleza com
          equilíbrio e naturalidade.
        </p>

        <div className="flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:gap-4 justify-center md:justify-start">
          {/* Botão Principal: 100% no mobile com texto centralizado e seta na ponta direita */}
          <a
            className="group relative flex w-full items-center justify-between overflow-hidden rounded-full border-0 bg-brand-wine py-2 pl-2 pr-2 text-sm font-medium text-white no-underline outline-none shadow-[0_4px_14px_rgba(91,48,61,0.16)] transition-all duration-500 ease-out hover:-translate-y-0.5 hover:shadow-[0_10px_25px_rgba(91,48,61,0.25)] active:translate-y-0 active:scale-[0.98] sm:inline-flex sm:w-auto sm:justify-start sm:gap-4 sm:pl-6"
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
          >
            {/* Espaçador invisível no mobile para centralizar o texto perfeitamente */}
            <span className="h-10 w-10 shrink-0 sm:hidden" aria-hidden="true" />

            <span className="relative z-10 text-center font-semibold transition-colors duration-700 ease-in-out group-hover:text-brand-wine">
              Começar agora
            </span>

            {/* Container do ícone */}
            <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full">
              {/* Círculo dourado aumentado (scale-[28]) para cobrir toda a largura no mobile */}
              <span className="absolute inset-0 rounded-full bg-[#e8d2a4] transition-transform duration-1000 ease-in-out group-hover:scale-[28]" />

              {/* Janela de recorte para o efeito da seta passando */}
              <span className="relative z-10 flex h-5 w-5 items-center justify-center overflow-hidden text-brand-wine">
                {/* Seta 1: Sai para a direita */}
                <svg
                  className="h-4 w-4 transition-all duration-500 ease-in-out group-hover:translate-x-5 group-hover:opacity-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>

                {/* Seta 2: Entra pela esquerda */}
                <svg
                  className="absolute h-4 w-4 -translate-x-5 opacity-0 transition-all duration-500 ease-in-out group-hover:translate-x-0 group-hover:opacity-100"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </span>
            </span>
          </a>

          {/* Botão Secundário: 100% no mobile com texto centralizado */}
          <a
            className="group flex w-full items-center justify-between rounded-full border-0 bg-white/90 py-2 pl-2 pr-2 text-sm font-medium text-brand-ink no-underline outline-none shadow-[0_4px_14px_rgba(91,48,61,0.06)] backdrop-blur-sm transition-all duration-500 ease-out hover:-translate-y-0.5 hover:bg-white hover:shadow-[0_8px_20px_rgba(91,48,61,0.10)] active:translate-y-0 active:scale-[0.98] sm:inline-flex sm:w-auto sm:justify-start sm:gap-4 sm:pl-6"
            href="#resultados"
          >
            {/* Espaçador invisível no mobile para centralizar o texto perfeitamente */}
            <span className="h-10 w-10 shrink-0 sm:hidden" aria-hidden="true" />

            <span className="text-center font-semibold">
              Conheça os resultados
            </span>

            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f5eff0] text-brand-wine transition-all duration-500 ease-out group-hover:bg-brand-wine group-hover:text-white">
              {/* Janela de recorte para o efeito da seta passando */}
              <span className="relative flex h-5 w-5 items-center justify-center overflow-hidden">
                {/* Seta 1: Sai para a direita */}
                <svg
                  className="h-4 w-4 transition-all duration-500 ease-in-out group-hover:translate-x-5 group-hover:opacity-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>

                {/* Seta 2: Entra pela esquerda */}
                <svg
                  className="absolute h-4 w-4 -translate-x-5 opacity-0 transition-all duration-500 ease-in-out group-hover:translate-x-0 group-hover:opacity-100"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >text-[10px] 
text-[10px] 
text-[10px] 
text-[10px] 
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </span>
            </span>
          </a>
        </div>

        <div className="mt-[27px] flex items-center gap-3">
          <span className="text-[25px] text-brand-gold" aria-hidden="true">
            ✳
          </span>
          <p className="m-0 flex flex-col gap-[5px]">
            <strong className="font-display text-[15px] font-normal">
              Dra. Ana Caroline
            </strong>
            <span className="text-[8px] tracking-[0.07em] text-brand-muted">
              CRBM 53936 · Estética A vançada
            </span>
          </p>
        </div>
        <a className="mt-6 flex w-fit items-center gap-2" href="#resultados">
          <span className="flex pl-1">
            <Image
              className="-ml-2.5 aspect-[3/4] w-22 md:w-28 shrink-0 rounded-xl border-2 border-brand-bg object-cover"
              src="/results/profile-before.png"
              alt=""
              width={1920}
              height={1080}
            />
            <Image
              className="-ml-2.5 aspect-[3/4] w-22 md:w-28 shrink-0 rounded-xl border-2 border-brand-bg object-cover"
              src="/results/dps1.jpeg"
              alt=""
              width={1920}
              height={1080}
            />
            <Image
              className="-ml-2.5 aspect-[3/4] w-22 md:w-28 shrink-0 rounded-xl border-2 border-brand-bg object-cover"
              src="/results/dps2.png"
              alt=""
              width={1920}
              height={1080}
            />
          </span>
          <span className="flex flex-col gap-[5px]">
            <strong className="font-display text-sm font-normal">
              Antes e depois
            </strong>
            <small className="text-[8px] tracking-[0.06em] text-brand-muted">
              Veja os resultados
            </small>
          </span>
          <span className="ml-2 inline-flex h-[31px] w-[31px] items-center justify-center rounded-full border border-[#e8dfe0] text-sm text-brand-wine transition hover:bg-brand-wine hover:text-white">
            →
          </span>
        </a>
      </div>

      <div className="relative min-h-[310px] self-stretch md:min-h-[500px]">
        <div className="absolute inset-y-[2%] left-[7%] right-[-2%] rounded-[30px] bg-brand-rose" />
        <div className="absolute inset-y-0 left-0 right-[4%] overflow-hidden rounded-[26px] bg-[#e7d8d8]">
          <Image
            className="h-full w-full object-cover"
            src="/estetica-facial.jpg"
            alt="Cliente recebendo um tratamento facial em um momento de cuidado"
            width={1400}
            height={933}
            priority
            sizes="(max-width: 760px) 100vw, 52vw"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/20 via-transparent to-transparent" />
        </div>

        <div className="motion-safe:animate-float absolute left-[-7px] top-[12%] z-10 flex items-center gap-3 rounded-xl border border-brand-rose/70 bg-brand-bg/95 px-3 py-3 shadow-[0_12px_35px_rgba(54,34,40,0.12)] backdrop-blur-sm md:left-[-25px] md:gap-3 md:px-4 md:py-3.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-wine font-display text-sm italic text-brand-rose">
            AC
          </span>
          <span className="flex flex-col gap-1">
            <strong className="font-display text-[14px] font-normal text-brand-ink">
              Dra. Ana Caroline
            </strong>
            <small className="text-[8px] tracking-[0.06em] text-brand-muted">
              Estética avançada · CRBM 53936
            </small>
          </span>
          <span className="ml-1 h-2 w-2 rounded-full bg-[#a98c65] ring-4 ring-brand-rose" />
        </div>

        <div className="motion-safe:animate-float-slow absolute left-[-10px] top-[44%] z-20 flex flex-col gap-1.5 rounded-full bg-brand-bg/95 p-2 shadow-[0_8px_24px_rgba(54,34,40,0.15)] backdrop-blur-sm md:left-[-17px]">
          <a
            className="flex h-8 w-8 items-center justify-center rounded-full text-brand-wine transition hover:bg-brand-rose"
            href="https://www.instagram.com/draana.caroline/"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram da Dra. Ana Caroline"
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <rect
                x="3"
                y="3"
                width="18"
                height="18"
                rx="5"
                stroke="currentColor"
                strokeWidth="1.7"
              />
              <circle
                cx="12"
                cy="12"
                r="4"
                stroke="currentColor"
                strokeWidth="1.7"
              />
              <circle cx="17.5" cy="6.8" r="1" fill="currentColor" />
            </svg>
          </a>
          <a
            className="flex h-8 w-8 items-center justify-center rounded-full text-brand-wine transition hover:bg-brand-rose"
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="Agendar pelo WhatsApp"
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M20 11.5a8.5 8.5 0 0 1-12.5 7.4L3 20l1.2-4.1A8.5 8.5 0 1 1 20 11.5Z"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <path
                d="M8.6 8.2c.2-.5.4-.5.7-.5h.5l.8 1.8c.1.3.1.5-.1.7l-.5.6c.6 1.1 1.4 1.9 2.6 2.5l.6-.7c.2-.2.5-.2.7-.1l1.6.7c.3.1.4.3.4.5 0 .4-.2 1-.7 1.3-.4.3-.9.4-1.5.3-1.6-.3-3.1-1.2-4.4-2.5-1.2-1.2-2-2.5-2.1-3.5-.1-.5.2-.9.5-1.1Z"
                fill="currentColor"
              />
            </svg>
          </a>
        </div>

        <div className="motion-safe:animate-float-delayed absolute right-[-4px] top-[43%] z-10 flex items-center gap-2 md:right-[-5px]">
          <span className="h-px w-7 bg-white/80 md:w-10" />
          <span className="rounded-full bg-brand-bg/95 px-3 py-2 text-[8px] tracking-[0.04em] text-brand-ink shadow-lg backdrop-blur-sm">
            Cuidado facial
          </span>
        </div>

        <a
          className="motion-safe:animate-float-slow absolute bottom-[13%] right-[-6px] z-10 flex items-center gap-3 rounded-xl bg-brand-bg/95 px-3 py-3 shadow-[0_12px_35px_rgba(54,34,40,0.15)] backdrop-blur-sm md:bottom-[14%] md:right-[-13px] md:px-4"
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-rose text-brand-wine">
            ↗
          </span>
          <span className="flex flex-col gap-1">
            <strong className="font-display text-[14px] font-normal text-brand-ink">
              Agende sua avaliação
            </strong>
            <small className="text-[8px] tracking-[0.05em] text-brand-muted">
              Atendimento em Suzano, SP
            </small>
          </span>
        </a>

        <span className="absolute bottom-3 left-[6%] z-10 flex items-center gap-[9px] text-[8px] tracking-[0.1em] text-white/90">
          ESTÉTICA AVANÇADA <i className="h-px w-[25px] bg-white/75" /> SUZANO,
          SP
        </span>
      </div>
    </section>
  );
}
