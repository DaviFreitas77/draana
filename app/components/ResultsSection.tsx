"use client";

import { motion } from "motion/react";
import BeforeAfterGallery from "./BeforeAfterGallery";

const easeLuxury = [0.22, 1, 0.36, 1] as const;

const headerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.05,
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

export function ResultsSection() {
  return (
    <section className="bg-brand-bg py-[66px] md:py-[88px]" id="resultados">
      <div className="mx-auto max-w-[1600px] px-6 md:px-[7.2vw]">
        <motion.div
          variants={headerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          className="mb-9 flex flex-col justify-between gap-5 md:mb-11 md:flex-row md:items-end"
        >
          <div>
            <motion.p
              variants={fadeUpVariants}
              className="mb-6 inline-flex items-center gap-2 text-[9px] font-medium tracking-[0.16em] text-brand-muted"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-brand-gold" />
              ANTES E DEPOIS
            </motion.p>

            <motion.h2
              variants={fadeUpVariants}
              className="max-w-[620px] font-display text-[clamp(38px,7.5vw,62px)] leading-[1.05] tracking-[-0.045em] text-brand-ink"
            >
              Resultados construídos{" "}
              <br className="hidden sm:block" />
              <motion.span
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.7, delay: 0.25, ease: easeLuxury }}
                className="mt-1 inline-block rounded-[15px] bg-brand-rose px-3 py-1"
              >
                semana a semana
              </motion.span>
            </motion.h2>
          </div>

          <motion.p
            variants={fadeUpVariants}
            className="m-0 pb-2 text-[12px] text-brand-muted md:text-right"
          >
            Arraste a linha para comparar.
          </motion.p>
        </motion.div>

        <BeforeAfterGallery />

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8, delay: 0.2, ease: easeLuxury }}
          className="mb-0 mt-8 max-w-[700px] text-[9px] leading-relaxed text-brand-muted"
        >
          Imagens compartilhadas pela profissional. Resultados individuais
          podem variar.
        </motion.p>
      </div>
    </section>
  );
}