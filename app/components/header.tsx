
import Image from "next/image";
import { whatsappUrl } from "../lib/site";

export function Header() {
  return (
    <header className="flex h-[80px] items-center justify-between  md:px-6 max-w-[1600px] mx-auto">
      <a
        className="block h-[82px] w-[110px] md:w-[132px] overflow-hidden"
        href="#inicio"
        aria-label="Dra. Ana Caroline — início"
      >
        <Image
          className="h-full w-full object-contain"
          src="/logo.png"
          alt="Dra. Ana Caroline — Estética Avançada"
          width={216}
          height={135}
          priority
        />
      </a>

      <nav
        className="ml-9 hidden items-center gap-[clamp(18px,3vw,42px)] lg:flex"
        aria-label="Navegação principal"
      >
        <a
          className="text-sm tracking-[0.07em] text-[#67575a] transition hover:text-brand-gold"
          href="#sobre"
        >
          A doutora
        </a>
        <a
          className="text-sm tracking-[0.07em] text-[#67575a] transition hover:text-brand-gold"
          href="#resultados"
        >
          Resultados
        </a>
        <a
          className="text-sm tracking-[0.07em] text-[#67575a] transition hover:text-brand-gold"
          href="#tratamentos"
        >
          Tratamentos
        </a>
        <a
          className="text-sm tracking-[0.07em] text-[#67575a] transition hover:text-brand-gold"
          href="#contato"
        >
          Contato
        </a>
      </nav>

         <a
            className="group relative inline-flex items-center gap-4 overflow-hidden rounded-full border-0 bg-brand-wine py-1 pl-6 pr-2 text-sm font-medium text-white no-underline outline-none shadow-[0_4px_14px_rgba(91,48,61,0.16)] transition-all duration-500 ease-out hover:-translate-y-0.5 hover:shadow-[0_10px_25px_rgba(91,48,61,0.25)] active:translate-y-0 active:scale-[0.98]"
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
          >
            <span className="hidden md:flex font-semibold  relative z-10 transition-colors duration-700 ease-in-out group-hover:text-brand-wine">
              Agende sua avaliação
            </span>
              <span className="md:hidden relative z-10 transition-colors duration-700 ease-in-out font-semibold group-hover:text-brand-wine">
              Agendar
            </span>


            {/* Container do ícone */}
            <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full">
              {/* Círculo dourado que consome o botão */}
              <span className="absolute inset-0 rounded-full bg-[#e8d2a4] transition-transform duration-1000 ease-in-out group-hover:scale-[16]" />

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
    </header>
  );
}