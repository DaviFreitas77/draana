"use client";

import { motion } from "motion/react";
import { whatsappUrl } from "../lib/site";
import { SectionEyebrow } from "./SectionEyebrow";

const easeLuxury = [0.22, 1, 0.36, 1] as const;

const contentVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.08 },
  },
};

const fadeUpVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: easeLuxury },
  },
};

export function ContactSection() {
  return (
    <motion.section
      className="relative mx-auto flex max-w-[1600px] flex-col items-center overflow-hidden px-6 py-[72px] text-center md:px-[7.2vw] md:py-[94px]"
      id="contato"
      variants={contentVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
    >
      <motion.svg
        className="pointer-events-none absolute right-[6%] top-[14%] h-9 w-9 text-[#e7d4d7] md:right-[17%] md:top-[24%] md:h-12 md:w-12"
        viewBox="0 0 48 48"
        fill="none"
        aria-hidden="true"
        initial={{ opacity: 0, rotate: -24, scale: 0.8 }}
        whileInView={{ opacity: 1, rotate: 0, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: easeLuxury }}
      >
        <path
          d="M24 3.5 28.6 18l15.1-4.2-11 11 11 11L28.6 31.6 24 46l-4.6-14.4L4.3 35.8l11-11-11-11L19.4 18 24 3.5Z"
          fill="currentColor"
        />
      </motion.svg>

      <motion.div variants={fadeUpVariants}>
        <SectionEyebrow>Seu próximo passo</SectionEyebrow>
      </motion.div>
      <motion.h2
        variants={fadeUpVariants}
        className="section-heading"
      >
        Vamos cuidar de você
        <br />
        com <em className="font-normal text-brand-wine">calma?</em>
      </motion.h2>
      <motion.p
        variants={fadeUpVariants}
        className="mb-6 mt-[17px] max-w-[390px] text-[11px] leading-[1.8] text-brand-muted"
      >
        Agende uma avaliação e descubra, em uma conversa, o cuidado ideal para o
        seu momento.
      </motion.p>
      <motion.div
        variants={fadeUpVariants}
        className="mt-2 flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row"
      >
        <a
            className="section-action group relative flex w-full items-center justify-between overflow-hidden rounded-full border-0 bg-brand-wine py-2 pl-2 pr-2 font-medium text-white no-underline outline-none shadow-[0_4px_14px_rgba(91,48,61,0.16)] transition-all duration-500 ease-out hover:-translate-y-0.5 hover:shadow-[0_10px_25px_rgba(91,48,61,0.25)] active:translate-y-0 active:scale-[0.98] sm:inline-flex sm:w-auto sm:justify-start sm:gap-4 sm:pl-6"
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
          >
            <span className="h-10 w-10 shrink-0 sm:hidden" aria-hidden="true" />

            <span className="relative z-10 text-center font-semibold transition-colors duration-700 ease-in-out group-hover:text-brand-wine">
              Agendar agora
            </span>

            <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full md:h-12 md:w-12 xl:h-10 xl:w-10">
              <span className="absolute inset-0 rounded-full bg-[#e8d2a4] transition-transform duration-1000 ease-in-out group-hover:scale-[28]" />

              <span className="relative z-10 flex h-5 w-5 items-center justify-center overflow-hidden text-brand-wine">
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

        <a
            className="section-action group flex w-full items-center justify-between rounded-full border-0 bg-white/90 py-2 pl-2 pr-2 font-medium text-brand-ink no-underline outline-none shadow-[0_4px_14px_rgba(91,48,61,0.06)] backdrop-blur-sm transition-all duration-500 ease-out hover:-translate-y-0.5 hover:bg-white hover:shadow-[0_8px_20px_rgba(91,48,61,0.10)] active:translate-y-0 active:scale-[0.98] sm:inline-flex sm:w-auto sm:justify-start sm:gap-4 sm:pl-6"
            href="https://www.instagram.com/draana.caroline/"
            target="_blank"
            rel="noreferrer"
          >
            <span className="h-10 w-10 shrink-0 sm:hidden" aria-hidden="true" />

            <span className="text-center font-semibold">
              Acompanhe no Instagram
            </span>

            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f5eff0] text-brand-wine transition-all duration-500 ease-out group-hover:bg-brand-wine group-hover:text-white md:h-12 md:w-12 xl:h-10 xl:w-10">
              <span className="relative flex h-5 w-5 items-center justify-center overflow-hidden">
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
      </motion.div>
    </motion.section>
  );
}
