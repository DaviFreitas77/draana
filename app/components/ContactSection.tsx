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
        className="font-display text-[clamp(42px,11vw,54px)] leading-[1.06] tracking-[-0.045em] md:text-[clamp(44px,5.2vw,68px)]"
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
      <motion.a
        variants={fadeUpVariants}
        className="inline-flex min-h-12 items-center justify-center bg-brand-wine px-[17px] text-[9px] font-semibold tracking-[0.08em] text-white transition duration-200 hover:-translate-y-0.5 hover:bg-[#623843]"
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
      >
        Agendar pelo WhatsApp
        <svg
          className="ml-2 h-3.5 w-3.5 text-[#e8d2a4]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M7 17 17 7M7 7h10v10" />
        </svg>
      </motion.a>
      <motion.a
        variants={fadeUpVariants}
        className="mt-[18px] inline-flex items-center text-[9px] text-[#76676a] transition hover:text-brand-gold"
        href="https://www.instagram.com/draana.caroline/"
        target="_blank"
        rel="noreferrer"
      >
        Acompanhe no Instagram
        <svg
          className="ml-2 h-3.5 w-3.5 text-brand-gold"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M7 17 17 7M7 7h10v10" />
        </svg>
      </motion.a>
    </motion.section>
  );
}
