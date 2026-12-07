"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { whatsappUrl } from "../lib/site";

export function Header() {
  const [isVisible, setIsVisible] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Controla se a página já foi rolada para aplicar fundo sutil e borda inferior
      setIsScrolled(currentScrollY > 20);

      if (currentScrollY <= 20) {
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY.current) {
        setIsVisible(false);
      } else if (currentScrollY < lastScrollY.current) {
        setIsVisible(true);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out ${
        isVisible
          ? "translate-y-0 opacity-100"
          : "-translate-y-full pointer-events-none opacity-0"
      } ${
        isScrolled
          ? "border-b border-brand-wine/10 bg-brand-bg/75 backdrop-blur-md"
          : "border-b border-transparent bg-transparent pt-3"
      }`}
    >
      <div className="mx-auto flex h-[80px] max-w-[1600px] items-center justify-between px-4 md:px-6">
        <a
          className="block h-[82px] w-[110px] overflow-hidden md:w-[132px]"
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
          className="section-action group relative inline-flex items-center gap-4 overflow-hidden rounded-full border-0 bg-brand-wine py-2 pl-6 pr-2 font-medium text-white no-underline outline-none shadow-[0_4px_14px_rgba(91,48,61,0.16)] transition-all duration-500 ease-out hover:-translate-y-0.5 hover:shadow-[0_10px_25px_rgba(91,48,61,0.25)] active:translate-y-0 active:scale-[0.98]"
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
        >
          <span className="relative z-10 hidden font-semibold transition-colors duration-700 ease-in-out group-hover:text-brand-wine md:flex">
            Agende sua avaliação
          </span>
          <span className="relative z-10 font-semibold transition-colors duration-700 ease-in-out group-hover:text-brand-wine md:hidden">
            Agendar
          </span>

          {/* Container do ícone */}
          <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full md:h-12 md:w-12 xl:h-10 xl:w-10">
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
      </div>
    </header>
  );
}
