"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "motion/react";

const easeLuxury = [0.22, 1, 0.36, 1] as const;

const gridVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.08,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: easeLuxury },
  },
};

const comparisons = [
  {
    title: "Cuidado facial",
    detail: "Harmonização facial",
    before: "/results/antes3.png",
    after: "/results/dps3.png",
    beforeAlt: "Perfil antes do tratamento facial",
    afterAlt: "Perfil após o tratamento facial",
  },
  {
    title: "Lábios",
    detail: "Resultado natural",
    before: "/results/lips-before.png",
    after: "/results/lips-after.png",
    beforeAlt: "Lábios antes do procedimento",
    afterAlt: "Lábios após o procedimento",
  },
  {
    title: "Rejuvenescimento",
    detail: "Cuidado individualizado",
    before: "/results/antes1.png",
    after: "/results/dps1.jpeg",
    beforeAlt: "Rosto antes do tratamento",
    afterAlt: "Rosto após o tratamento",
  },
  {
    title: "Tratamento facial",
    detail: "Acompanhamento personalizado",
    before: "/results/antes2.png",
    after: "/results/dps2.png",
    beforeAlt: "Rosto antes do tratamento facial",
    afterAlt: "Rosto após o tratamento facial",
  },
];

export default function BeforeAfterGallery() {
  const [positions, setPositions] = useState(() => comparisons.map(() => 50));

  function updatePosition(index: number, position: number) {
    setPositions((current) =>
      current.map((value, itemIndex) => (itemIndex === index ? position : value)),
    );
  }

  return (
    <motion.div
      variants={gridVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      className="grid grid-cols-1 gap-x-5 gap-y-8 sm:grid-cols-2 xl:grid-cols-4 xl:gap-x-6"
    >
      {comparisons.map((comparison, index) => {
        const position = positions[index];

        return (
          <motion.article
            variants={cardVariants}
            className="min-w-0"
            key={comparison.title}
          >
            <div className="group relative aspect-[0.74/1] touch-pan-y select-none overflow-hidden rounded-[20px] bg-[#e7d8d8] shadow-[0_14px_34px_rgba(72,45,53,0.12)] transition-shadow duration-500 hover:shadow-[0_20px_42px_rgba(72,45,53,0.18)]">
              <Image
                className="object-cover"
                src={comparison.before}
                alt={comparison.beforeAlt}
                fill
                sizes="(max-width: 639px) 100vw, (max-width: 1279px) 50vw, 25vw"
              />
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 0 0 ${position}%)` }}
              >
                <Image
                  className="object-cover"
                  src={comparison.after}
                  alt={comparison.afterAlt}
                  fill
                  sizes="(max-width: 639px) 100vw, (max-width: 1279px) 50vw, 25vw"
                />
              </div>

              <span
                className="pointer-events-none absolute left-3 top-3 z-[2] rounded-full bg-brand-bg/90 px-3 py-1.5 text-[8px] font-semibold tracking-[0.14em] text-brand-wine shadow-sm transition-opacity duration-300"
                style={{ opacity: position < 8 ? 0 : 1 }}
              >
                ANTES
              </span>
              <span
                className="pointer-events-none absolute right-3 top-3 z-[2] rounded-full bg-brand-wine/90 px-3 py-1.5 text-[8px] font-semibold tracking-[0.14em] text-white shadow-sm transition-opacity duration-300"
                style={{ opacity: position > 92 ? 0 : 1 }}
              >
                DEPOIS
              </span>

              <span
                className="pointer-events-none absolute bottom-0 top-0 z-[3] flex w-0.5 -translate-x-1/2 items-center justify-center bg-white shadow-[0_0_5px_rgba(0,0,0,0.18)]"
                style={{ left: `${position}%` }}
                aria-hidden="true"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/50 bg-brand-wine/75 text-sm leading-none text-white shadow-[0_3px_14px_rgba(38,21,25,0.22)] backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
                  ↔
                </span>
              </span>

              <input
                className="absolute inset-0 z-[4] m-0 h-full w-full cursor-ew-resize appearance-none opacity-0 [touch-action:pan-y]"
                type="range"
                min="0"
                max="100"
                value={position}
                aria-label={`Arraste para comparar antes e depois: ${comparison.title}`}
                onChange={(event) =>
                  updatePosition(index, Number(event.target.value))
                }
              />

              {index === 0 && (
                <motion.span
                  animate={{ y: [0, -3, 0] }}
                  transition={{
                    duration: 2.8,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="pointer-events-none absolute bottom-3 left-1/2 z-[2] -translate-x-1/2 whitespace-nowrap rounded-full bg-brand-ink/75 px-4 py-2 text-[9px] text-white backdrop-blur-sm"
                >
                  Arraste para comparar
                </motion.span>
              )}
            </div>

            <h3 className="mb-1 mt-4 font-display text-[18px] font-normal text-brand-ink">
              {comparison.title}
            </h3>
            <p className="m-0 text-[11px] leading-relaxed text-brand-muted">
              {comparison.detail}
            </p>
          </motion.article>
        );
      })}
    </motion.div>
  );
}