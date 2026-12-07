"use client";

import Image from "next/image";
import { useState } from "react";

const comparisons = [
  {
    title: "Harmonização facial",
    before: "/results/profile-before.png",
    after: "/results/profile-after.png",
    beforeAlt: "Perfil antes do tratamento facial",
    afterAlt: "Perfil após o tratamento facial",
  },
  {
    title: "Cuidado facial",
    before: "/results/front-before.png",
    after: "/results/front-after.png",
    beforeAlt: "Rosto antes do cuidado estético",
    afterAlt: "Rosto após o cuidado estético",
  },
  {
    title: "Lábios",
    before: "/results/lips-before.png",
    after: "/results/lips-after.png",
    beforeAlt: "Lábios antes do procedimento",
    afterAlt: "Lábios após o procedimento",
  },
];

export default function BeforeAfterGallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [position, setPosition] = useState(50);
  const activeComparison = comparisons[activeIndex];

  function showComparison(index: number) {
    setActiveIndex((index + comparisons.length) % comparisons.length);
    setPosition(50);
  }

  return (
    <div className="min-w-0">
      <div className="mb-[11px] flex items-center justify-between text-[8px] tracking-[0.14em] text-[#897b7e]">
        <span>RESULTADO {String(activeIndex + 1).padStart(2, "0")} / 03</span>
        <div className="flex gap-[7px]" aria-label="Navegar pelos resultados">
          <button
            className="inline-flex h-[34px] w-[34px] items-center justify-center rounded-full border border-[#e6d9db] bg-brand-bg text-brand-wine transition hover:bg-brand-wine hover:text-white"
            type="button"
            aria-label="Ver resultado anterior"
            onClick={() => showComparison(activeIndex - 1)}
          >
            <svg className="h-[15px] w-[15px]" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M19 12H5m0 0 6 6m-6-6 6-6"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          <button
            className="inline-flex h-[34px] w-[34px] items-center justify-center rounded-full border border-[#e6d9db] bg-brand-bg text-brand-wine transition hover:bg-brand-wine hover:text-white"
            type="button"
            aria-label="Ver próximo resultado"
            onClick={() => showComparison(activeIndex + 1)}
          >
            <svg className="h-[15px] w-[15px]" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M5 12h14m0 0-6-6m6 6-6 6"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>

      <div className="relative aspect-[1.22/1] touch-pan-y select-none overflow-hidden bg-[#e7d8d8] max-[720px]:aspect-[1/1.05]">
        <Image
          className="object-cover"
          src={activeComparison.before}
          alt={activeComparison.beforeAlt}
          fill
          sizes="(max-width: 760px) 100vw, 52vw"
        />
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 0 0 ${position}%)` }}
        >
          <Image
            className="object-cover"
            src={activeComparison.after}
            alt={activeComparison.afterAlt}
            fill
            sizes="(max-width: 760px) 100vw, 52vw"
          />
          <span
            className="pointer-events-none absolute right-[15px] top-[15px] z-[2] bg-brand-bg/95 px-[11px] py-2 text-[7px] tracking-[0.15em] text-brand-wine transition-opacity"
            style={{ opacity: position > 92 ? 0 : 1 }}
          >
            DEPOIS
          </span>
        </div>
        <span
          className="pointer-events-none absolute left-[15px] top-[15px] z-[2] bg-brand-bg/95 px-[11px] py-2 text-[7px] tracking-[0.15em] text-brand-wine transition-opacity"
          style={{ opacity: position < 8 ? 0 : 1 }}
        >
          ANTES
        </span>
        <span
          className="pointer-events-none absolute bottom-0 top-0 z-[3] flex w-0.5 -translate-x-1/2 items-center justify-center bg-white"
          style={{ left: `${position}%` }}
          aria-hidden="true"
        >
          <span className="flex h-[42px] w-[42px] items-center justify-center rounded-full border border-brand-wine/25 bg-white text-lg leading-none text-brand-wine shadow-[0_3px_14px_rgba(38,21,25,0.15)]">
            ↔
          </span>
        </span>
        <input
          className="absolute inset-0 z-[4] m-0 h-full w-full cursor-ew-resize appearance-none opacity-0 [touch-action:pan-y]"
          type="range"
          min="0"
          max="100"
          value={position}
          aria-label={`Arraste para comparar: ${activeComparison.title}`}
          onChange={(event) => setPosition(Number(event.target.value))}
        />
      </div>

      <div className="flex flex-col justify-between gap-[5px] pt-[14px] sm:flex-row sm:items-center sm:gap-3">
        <h3 className="m-0 font-display text-[17px] font-normal">
          {activeComparison.title}
        </h3>
        <span className="text-[8px] text-brand-muted">
          Arraste a seta para comparar
        </span>
      </div>
    </div>
  );
}
