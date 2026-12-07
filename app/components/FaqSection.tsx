"use client";

import { motion } from "motion/react";
import { whatsappUrl } from "../lib/site";
import { SectionEyebrow } from "./SectionEyebrow";

const easeLuxury = [0.22, 1, 0.36, 1] as const;

const contentVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.14, delayChildren: 0.05 },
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

const questionsVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.09, delayChildren: 0.12 },
  },
};

const questions = [
  {
    question: "Como faço para agendar uma avaliação?",
    answer:
      "É só chamar pelo WhatsApp. Por lá, você pode tirar dúvidas e combinar um horário para conversar com a Dra. Ana.",
  },
  {
    question: "Onde é feito o atendimento?",
    answer:
      "O atendimento é em Suzano, SP, com hora marcada. Chame pelo WhatsApp para confirmar o endereço e encontrar um horário.",
  },
  {
    question: "Quais tratamentos são oferecidos?",
    answer:
      "Há cuidados de harmonização facial, harmonização corporal e estética da pele. Na avaliação, a Dra. Ana conversa com você para entender o que procura.",
  },
  {
    question: "Como descubro qual tratamento é indicado para mim?",
    answer:
      "A indicação depende de uma avaliação individual. Esse é o momento de compartilhar suas expectativas e conhecer as possibilidades de cuidado.",
  },
  {
    question: "Qual é o valor e quantas sessões são necessárias?",
    answer:
      "O valor e o plano de cuidado variam conforme o tratamento e cada caso. Entre em contato para receber as informações para a sua necessidade.",
  },
];

export function FaqSection() {
  return (
    <motion.section
      className="bg-brand-tint px-4 py-8 sm:px-6 md:px-[7.2vw] md:py-[92px]"
      id="duvidas"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
    >
      <motion.div
        className="mx-auto grid max-w-[1350px] gap-6 md:grid-cols-[minmax(230px,0.75fr)_minmax(0,1.25fr)] md:gap-[clamp(48px,9vw,130px)]"
        variants={contentVariants}
      >
        <motion.div variants={fadeUpVariants}>
          <p className="mb-4 flex items-center gap-2 text-[10px] font-medium tracking-[0.12em] text-brand-muted md:hidden">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-muted" />
            DÚVIDAS
          </p>
          <div className="hidden md:block">
            <SectionEyebrow>Estamos aqui para ajudar</SectionEyebrow>
          </div>
          <h2 className="font-display text-[31px] leading-[1.08] tracking-[-0.045em] md:text-[clamp(42px,6vw,62px)] md:leading-[1.06]">
            <span className="md:hidden">Dúvidas frequentes</span>
            <span className="hidden md:inline">
              Dúvidas
              <br />
              <em className="font-normal text-brand-wine">frequentes.</em>
            </span>
          </h2>
          <p className="mb-5 mt-4 hidden max-w-[330px] text-[12px] leading-[1.9] text-brand-muted md:block">
            Reunimos algumas informações para você chegar mais tranquila à sua
            avaliação.
          </p>
          <div className="mt-7 rounded-[26px] bg-brand-deep p-6 text-white shadow-[0_12px_28px_rgba(85,57,67,0.14)] md:hidden">
            <strong className="block font-display text-[18px] font-normal">
              Ficou alguma dúvida?
            </strong>
            <span className="mt-2 block text-[13px] text-white/70">
              Me chama no WhatsApp.
            </span>
            <a
              className="group relative mt-5 flex h-[50px] items-center justify-between overflow-hidden rounded-full bg-brand-wine pl-6 pr-1 text-[13px] font-semibold text-white no-underline shadow-[0_4px_14px_rgba(91,48,61,0.16)] transition-all duration-500 ease-out hover:-translate-y-0.5 hover:shadow-[0_10px_25px_rgba(91,48,61,0.25)] active:translate-y-0 active:scale-[0.98]"
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
            >
              <span className="relative z-10 transition-colors duration-700 ease-in-out group-hover:text-brand-wine">
                Falar no WhatsApp
              </span>
              <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full">
                <span className="absolute inset-0 rounded-full bg-[#e8d2a4] transition-transform duration-1000 ease-in-out group-hover:scale-[28]" />
                <svg
                  className="relative z-10 h-4 w-4 text-brand-wine transition-transform duration-500 group-hover:translate-x-1"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </span>
            </a>
          </div>
            <a
            className="group relative hidden w-full items-center justify-between overflow-hidden rounded-full border-0 bg-brand-wine py-2 pl-2 pr-2 text-sm font-medium text-white no-underline outline-none shadow-[0_4px_14px_rgba(91,48,61,0.16)] transition-all duration-500 ease-out hover:-translate-y-0.5 hover:shadow-[0_10px_25px_rgba(91,48,61,0.25)] active:translate-y-0 active:scale-[0.98] md:inline-flex md:w-auto md:justify-start md:gap-4 md:pl-6"
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
          >
            <span className="h-10 w-10 shrink-0 sm:hidden" aria-hidden="true" />

            <span className="relative z-10 text-center font-semibold transition-colors duration-700 ease-in-out group-hover:text-brand-wine">
              Falar no WhatsApp
            </span>

            <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full">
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
        </motion.div>

        <motion.div
          className="border-t border-[#e6d9db]"
          variants={questionsVariants}
        >
          {questions.map((item, index) => (
            <motion.details
              className="group border-b border-[#e6d9db]"
              variants={fadeUpVariants}
              key={item.question}
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-[19px] text-left font-display text-[17px] leading-snug text-brand-ink marker:hidden sm:text-[19px] [&::-webkit-details-marker]:hidden">
                <span className="flex items-start gap-4">
                  <span className="pt-1 font-sans text-[9px] tracking-[0.1em] text-brand-gold">
                    0{index + 1}
                  </span>
                  {item.question}
                </span>
                <span
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#dfd0d2] text-lg font-light text-brand-wine transition duration-200 group-open:rotate-45 group-open:bg-brand-wine group-open:text-white"
                  aria-hidden="true"
                >
                  +
                </span>
              </summary>
              <p className="mb-5 ml-8 max-w-[580px] pr-10 text-[12px] leading-[1.85] text-brand-muted sm:ml-9">
                {item.answer}
              </p>
            </motion.details>
          ))}
        </motion.div>
      </motion.div>
    </motion.section>
  );
}
