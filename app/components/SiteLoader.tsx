"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

const loaderDuration = 1500;

export function SiteLoader() {
  const [isVisible, setIsVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const startedAt = Date.now();
    const progressTimer = window.setInterval(() => {
      const nextProgress = Math.min(
        Math.round(((Date.now() - startedAt) / loaderDuration) * 100),
        100,
      );
      setProgress(nextProgress);

      if (nextProgress === 100) {
        window.clearInterval(progressTimer);
      }
    }, 16);
    const closeTimer = window.setTimeout(() => {
      setProgress(100);
      setIsVisible(false);
    }, loaderDuration);

    return () => {
      window.clearInterval(progressTimer);
      window.clearTimeout(closeTimer);
    };
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isVisible]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed inset-0 z-[100] flex min-h-svh flex-col justify-between overflow-hidden bg-brand-bg px-6 py-7 text-brand-deep sm:px-10 sm:py-9 md:px-14 md:py-12"
          role="status"
          aria-label="Carregando o site da Dra. Ana Caroline"
          aria-busy="true"
          initial={{ opacity: 1 }}
          exit={{ y: "-100%", transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
        >
          <div className="flex items-start justify-between gap-6">
            <motion.h1
              className="m-0 font-sans text-[clamp(30px,5vw,68px)] font-bold uppercase leading-[0.82] tracking-[-0.07em]"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              Dra. Ana
              <br />
              Caroline
            </motion.h1>
            <motion.p
              className="m-0 pt-1 text-right text-[8px] font-semibold uppercase tracking-[0.16em] sm:text-[10px]"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.12 }}
            >
              Estética avançada <span aria-hidden="true">·</span> Suzano, SP
            </motion.p>
          </div>

          <div className="flex items-end justify-between gap-4">
            <motion.p
              className="mb-1 max-w-[180px] text-[8px] font-semibold uppercase tracking-[0.15em] sm:max-w-none sm:text-[10px]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              Cuidado, beleza e naturalidade
            </motion.p>
            <motion.div
              className="flex shrink-0 items-end font-sans text-[clamp(112px,28vw,420px)] font-black leading-[0.72] tracking-[-0.1em]"
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              aria-hidden="true"
            >
              <span>{progress}</span>
              <span className="mb-[0.08em] ml-[0.08em] text-[0.42em] tracking-[-0.08em]">
                %
              </span>
            </motion.div>
          </div>

          <motion.div
            className="absolute bottom-0 left-0 h-1 bg-brand-wine"
            initial={{ width: "0%" }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.16, ease: "linear" }}
            aria-hidden="true"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
