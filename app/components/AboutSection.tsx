"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { SectionEyebrow } from "./SectionEyebrow";

const easeLuxury = [0.22, 1, 0.36, 1] as const;

const textContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.15,
    },
  },
};

const fadeUpVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: easeLuxury },
  },
};

export function AboutSection() {
  return (
    <section
      className="relative min-h-[475px] overflow-hidden bg-brand-deep px-4 py-14 text-[#fff9f9] sm:px-6 md:px-[7.2vw] md:py-[82px]"
      id="sobre"
    >
      {/* Monograma de fundo */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1.1, ease: easeLuxury }}
        className="pointer-events-none absolute -bottom-6 right-2 select-none font-display text-[12rem] italic leading-none tracking-[-0.12em] text-[#f4e4e6]/[0.06] sm:text-[18rem] md:bottom-auto md:right-[4%] md:top-1/2 md:mt-40 md:-translate-y-1/2 md:text-[clamp(15rem,35vw,32.5rem)] md:text-[#f4e4e6]/[0.08]"
        aria-hidden="true"
      >
        AC
      </motion.div>

      {/* Container principal */}
      <div className="relative z-10 mx-auto flex max-w-[1600px] flex-col items-center gap-10 lg:flex-row lg:items-center lg:gap-[7%]">
        {/* Container da imagem com a camada/sombra rosa deslocada atrás */}
        <div className="relative w-full max-w-xl shrink-0 pr-[4%] lg:w-[46%]">
          {/* Camada rosa deslocada */}
          <motion.div
            initial={{ opacity: 0, x: -16, y: 12 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.9, delay: 0.2, ease: easeLuxury }}
            className="absolute inset-y-[3%] left-[6%] right-0 rounded-[26px] bg-brand-rose"
            aria-hidden="true"
          />

          {/* Foto na frente com zoom-out suave */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, delay: 0.1, ease: easeLuxury }}
            className="relative overflow-hidden rounded-[22px] shadow-[0_16px_40px_rgba(0,0,0,0.28)]"
          >
            <motion.div
              initial={{ scale: 1.06 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 1.25, delay: 0.1, ease: easeLuxury }}
            >
              <Image
                className="aspect-[4/3] w-full object-cover lg:aspect-auto"
                src="/me.jpeg"
                alt="Dra. Ana Caroline"
                width={1920}
                height={1080}
                sizes="(max-width: 1024px) 100vw, 46vw"
              />
            </motion.div>
          </motion.div>
        </div>

        {/* Bloco de texto com entrada em cascata */}
        <motion.div
          variants={textContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          className="w-full max-w-[680px] md:ml-16 lg:flex-1"
        >
          <motion.div variants={fadeUpVariants}>
            <SectionEyebrow tone="light">Prazer, sou a Ana</SectionEyebrow>
          </motion.div>

          <motion.h2
            variants={fadeUpVariants}
            className="mt-2 font-display text-3xl leading-[1.12] tracking-[-0.04em] sm:text-[42px] md:text-[clamp(42px,5vw,62px)] md:leading-[1.1]"
          >
            Técnica e delicadeza,
            <br />
            em cada{" "}
            <em className="font-normal text-[#e7cbd0]">escolha.</em>
          </motion.h2>

          <motion.p
            variants={fadeUpVariants}
            className="mb-7 mt-5 max-w-[480px] text-base leading-[1.8] text-[#e1d5d7] md:text-lg md:leading-[1.9]"
          >
            Sou a Dra. Ana Caroline, pós-graduada em Estética Avançada e
            Citologia Clínica. Acredito em um atendimento próximo, que acolhe
            suas expectativas e valoriza a sua individualidade.
          </motion.p>

          {/* Informações (CRBM e Localização) */}
          <motion.div
            variants={fadeUpVariants}
            className="flex flex-wrap gap-8 sm:gap-[clamp(28px,5vw,70px)]"
          >
            <span className="flex flex-col gap-1.5">
              <strong className="font-display text-base font-normal text-[#f5e4e6] sm:text-lg">
                CRBM 53936
              </strong>
              <small className="text-[11px] tracking-[0.04em] text-[#c9babc]">
                Responsabilidade e cuidado
              </small>
            </span>

            <span className="flex flex-col gap-1.5">
              <strong className="font-display text-base font-normal text-[#f5e4e6] sm:text-lg">
                Suzano — SP
              </strong>
              <small className="text-[11px] tracking-[0.04em] text-[#c9babc]">
                Atendimento com hora marcada
              </small>
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}