"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { whatsappUrl } from "../lib/site";

const easeLuxury = [0.22, 1, 0.36, 1] as const;

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.08,
    },
  },
};

const fadeUpVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: easeLuxury },
  },
};

export function HeroSection() {
  return (
    <section
      className="mx-auto mt-20 grid max-w-[1800px] grid-cols-1 items-center gap-8 px-4 py-[42px] lg:min-h-[640px] lg:grid-cols-[minmax(0,0.92fr)_minmax(300px,1fr)] lg:gap-[clamp(2rem,7vw,6.25rem)] lg:px-[7.2vw] lg:py-[54px] lg:pb-[65px]"
      id="inicio"
    >
      {/* Coluna da Esquerda: Entrada em cascata */}
      <motion.div
        className="pt-0 md:pt-[10px]"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.p
          variants={fadeUpVariants}
          className="mb-6 inline-flex items-center gap-2 rounded-full bg-[#f4edee] px-[14px] py-[10px] text-sm font-light tracking-[0.07em] text-brand-wine"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#b99179]" />
          Estética avançada{" "}
          <i className="text-[13px] not-italic text-brand-gold">·</i> Suzano, SP
        </motion.p>

    <motion.h1
          variants={fadeUpVariants}
          className="tracking-[-0.045em] text-5xl md:text-[clamp(56px,5.6vw,72px)]"
        >
          Estética avançada para resultados{" "}
          <em className="font-normal text-brand-wine">naturais.</em>
        </motion.h1>

        <motion.p
          variants={fadeUpVariants}
          className="mb-[25px] mt-[23px] max-w-[500px] leading-[1.9] text-brand-muted md:text-lg"
        >
          Cada tratamento é pensado de forma individualizada, unindo
          conhecimento, tecnologia e sensibilidade para valorizar sua beleza com
          equilíbrio e naturalidade.
        </motion.p>

        <motion.div
          variants={fadeUpVariants}
          className="flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:gap-4 md:justify-start lg:w-full lg:max-w-[360px] lg:flex-col lg:flex-nowrap lg:items-start xl:w-auto xl:flex-row xl:flex-wrap xl:items-center"
        >
          {/* Botão Principal */}
          <a
            className="section-action group relative flex w-full items-center justify-between overflow-hidden rounded-full border-0 bg-brand-wine py-2 pl-2 pr-2 font-medium text-white no-underline outline-none shadow-[0_4px_14px_rgba(91,48,61,0.16)] transition-all duration-500 ease-out hover:-translate-y-0.5 hover:shadow-[0_10px_25px_rgba(91,48,61,0.25)] active:translate-y-0 active:scale-[0.98] sm:inline-flex sm:w-auto sm:justify-start sm:gap-4 sm:pl-6 md:gap-5 md:pl-7 md:pr-3 lg:w-full xl:w-auto xl:gap-4 xl:pl-6 xl:pr-2"
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
          >
            <span className="h-10 w-10 shrink-0 sm:hidden" aria-hidden="true" />

            <span className="relative z-10 text-center font-semibold transition-colors duration-700 ease-in-out group-hover:text-brand-wine">
              Começar agora
            </span>

            <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full md:h-12 md:w-12 xl:h-10 xl:w-10">
              <span className="absolute inset-0 rounded-full bg-[#e8d2a4] transition-transform duration-1000 ease-in-out group-hover:scale-[28]" />

              <span className="relative z-10 flex h-5 w-5 items-center justify-center overflow-hidden text-brand-wine md:h-6 md:w-6 xl:h-5 xl:w-5">
                <svg
                  className="h-4 w-4 transition-all duration-500 ease-in-out group-hover:translate-x-5 group-hover:opacity-0 md:h-5 md:w-5 xl:h-4 xl:w-4"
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

                <svg
                  className="absolute h-4 w-4 -translate-x-5 opacity-0 transition-all duration-500 ease-in-out group-hover:translate-x-0 group-hover:opacity-100 md:h-5 md:w-5 xl:h-4 xl:w-4"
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

          {/* Botão Secundário */}
          <a
            className="section-action group flex w-full items-center justify-between rounded-full border-0 bg-white/90 py-2 pl-2 pr-2 font-medium text-brand-ink no-underline outline-none shadow-[0_4px_14px_rgba(91,48,61,0.06)] backdrop-blur-sm transition-all duration-500 ease-out hover:-translate-y-0.5 hover:bg-white hover:shadow-[0_8px_20px_rgba(91,48,61,0.10)] active:translate-y-0 active:scale-[0.98] sm:inline-flex sm:w-auto sm:justify-start sm:gap-4 sm:pl-6 md:gap-5 md:pl-7 md:pr-3 lg:w-full xl:w-auto xl:gap-4 xl:pl-6 xl:pr-2"
            href="#resultados"
          >
            <span className="h-10 w-10 shrink-0 sm:hidden" aria-hidden="true" />

            <span className="text-center font-semibold">
              Conheça os resultados
            </span>

            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f5eff0] text-brand-wine transition-all duration-500 ease-out group-hover:bg-brand-wine group-hover:text-white md:h-12 md:w-12 xl:h-10 xl:w-10">
              <span className="relative flex h-5 w-5 items-center justify-center overflow-hidden md:h-6 md:w-6 xl:h-5 xl:w-5">
                <svg
                  className="h-4 w-4 transition-all duration-500 ease-in-out group-hover:translate-x-5 group-hover:opacity-0 md:h-5 md:w-5 xl:h-4 xl:w-4"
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

                <svg
                  className="absolute h-4 w-4 -translate-x-5 opacity-0 transition-all duration-500 ease-in-out group-hover:translate-x-0 group-hover:opacity-100 md:h-5 md:w-5 xl:h-4 xl:w-4"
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
        </motion.div>

        <motion.div
          variants={fadeUpVariants}
          className="mt-[32px] md:flex items-center gap-3 hidden "
        >
          <p className="m-0 flex flex-col gap-[5px]">
            <strong className="font-display max-w-52 text-sm font-semibold">
              Conheça histórias reais e resultados alcançados.
            </strong>
          </p>
        </motion.div>

        <motion.a
          variants={fadeUpVariants}
          whileHover={{ x: 4 }}
          transition={{ duration: 0.3, ease: easeLuxury }}
          className=" hidden mt-6 md:flex w-fit items-center gap-2"
          href="#resultados"
        >
          <span className="flex pl-1">
            <Image
              className="-ml-2.5 aspect-[3/4] w-22 shrink-0 rounded-xl border-2 border-brand-bg object-cover md:w-28 lg:w-[88px] xl:w-28"
              src="/results/dps3.png"
              alt=""
              width={1920}
              height={1080}
            />
            <Image
              className="-ml-2.5 aspect-[3/4] w-22 shrink-0 rounded-xl border-2 border-brand-bg object-cover md:w-28 lg:w-[88px] xl:w-28"
              src="/results/dps1.jpeg"
              alt=""
              width={1920}
              height={1080}
            />
            <Image
              className="-ml-2.5 aspect-[3/4] w-22 shrink-0 rounded-xl border-2 border-brand-bg object-cover md:w-28 lg:w-[88px] xl:w-28"
              src="/results/dps2.png"
              alt=""
              width={1920}
              height={1080}
            />
          </span>
          <span className="flex flex-col items-center justify-center gap-[5px]">
            <strong className="font-display text-sm font-normal md:text-base lg:text-[15px] xl:text-sm">
              Antes e depois
            </strong>
            <small className="text-[8px] tracking-[0.06em] text-brand-muted md:text-[10px] lg:text-[9px] xl:text-[8px]">
              Veja os resultados
            </small>
          </span>
        </motion.a>
      </motion.div>

      {/* Coluna da Direita: Imagem + Cards Flutuantes */}
      <div className="relative min-h-[310px] self-stretch md:min-h-[500px]">
        {/* Camada rosa atrás */}
        <motion.div
          initial={{ opacity: 0, x: -16, y: 12 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 0.9, delay: 0.25, ease: easeLuxury }}
          className="absolute inset-y-[2%] left-[7%] right-[-2%] rounded-[30px] bg-brand-rose"
        />

        {/* Foto principal com zoom-out suave */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.15, ease: easeLuxury }}
          className="absolute inset-y-0 left-0 right-[4%] overflow-hidden rounded-[26px] bg-[#e7d8d8]"
        >
          <motion.div
            initial={{ scale: 1.07 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.3, delay: 0.15, ease: easeLuxury }}
            className="h-full w-full"
          >
            <Image
              className="h-full w-full object-cover"
              src="/estetica-facial.jpg"
              alt="Cliente recebendo um tratamento facial em um momento de cuidado"
              width={1400}
              height={933}
              priority
              sizes="(max-width: 760px) 100vw, 52vw"
            />
          </motion.div>
          <div className="absolute inset-0 bg-linear-to-t from-black/20 via-transparent to-transparent" />
        </motion.div>

        {/* Card Flutuante 1: Dra. Ana Caroline */}
        <motion.div
          initial={{ opacity: 0, x: -20, y: 10 }}
          animate={{ opacity: 1, x: 0, y: [0, -7, 0] }}
          transition={{
            opacity: { duration: 0.7, delay: 0.45, ease: easeLuxury },
            x: { duration: 0.7, delay: 0.45, ease: easeLuxury },
            y: {
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.5,
            },
          }}
          className="absolute left-[-7px] top-[12%] z-10 flex items-center gap-3 rounded-xl border border-brand-rose/70 bg-brand-bg/95 px-3 py-3 shadow-[0_12px_35px_rgba(54,34,40,0.12)] backdrop-blur-sm md:left-[-25px] md:gap-3 md:px-4 md:py-3.5"
        >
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
        </motion.div>

        {/* Card Flutuante 2: Ícones Sociais */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1, y: [0, 6, 0] }}
          transition={{
            opacity: { duration: 0.6, delay: 0.55, ease: easeLuxury },
            scale: { duration: 0.6, delay: 0.55, ease: easeLuxury },
            y: {
              duration: 4.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.8,
            },
          }}
          className="absolute left-[-10px] top-[44%] z-20 flex flex-col gap-1.5 rounded-full bg-brand-bg/95 p-2 shadow-[0_8px_24px_rgba(54,34,40,0.15)] backdrop-blur-sm md:left-[-17px]"
        >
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
        </motion.div>

        {/* Tag Flutuante: Cuidado facial */}
        <motion.div
          initial={{ opacity: 0, x: 18 }}
          animate={{ opacity: 1, x: 0, y: [0, -5, 0] }}
          transition={{
            opacity: { duration: 0.7, delay: 0.65, ease: easeLuxury },
            x: { duration: 0.7, delay: 0.65, ease: easeLuxury },
            y: {
              duration: 5.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1,
            },
          }}
          className="absolute right-[-4px] top-[43%] z-10 flex items-center gap-2 md:right-[-5px]"
        >
          <span className="h-px w-7 bg-white/80 md:w-10" />
          <span className="rounded-full bg-brand-bg/95 px-3 py-2 text-[8px] tracking-[0.04em] text-brand-ink shadow-lg backdrop-blur-sm">
            Cuidado facial
          </span>
        </motion.div>

        {/* Card Flutuante 3: Agende sua avaliação */}
        <motion.a
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: [0, 7, 0] }}
          whileHover={{ scale: 1.03 }}
          transition={{
            opacity: { duration: 0.7, delay: 0.75, ease: easeLuxury },
            scale: { duration: 0.25 },
            y: {
              duration: 5.2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1.2,
            },
          }}
          className="absolute bottom-[13%] right-[-6px] z-10 hidden items-center gap-3 rounded-xl bg-brand-bg/95 px-3 py-3 shadow-[0_12px_35px_rgba(54,34,40,0.15)] backdrop-blur-sm md:bottom-[14%] md:right-[-13px] md:flex md:px-4"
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
        </motion.a>

        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="absolute bottom-3 left-[6%] z-10 flex items-center gap-[9px] text-[8px] tracking-[0.1em] text-white/90"
        >
          ESTÉTICA AVANÇADA <i className="h-px w-[25px] bg-white/75" />{" "}
          SUZANO, SP
        </motion.span>
      </div>
    </section>
  );
}
