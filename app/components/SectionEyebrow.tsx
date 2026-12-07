import type { ReactNode } from "react";

type SectionEyebrowProps = {
  children: ReactNode;
  tone?: "gold" | "light";
};

const toneClasses = {
  gold: "text-brand-gold",
  light: "text-[#dcc99d]",
};

const lineToneClasses = {
  gold: "bg-brand-gold",
  light: "bg-[#dcc99d]",
};

export function SectionEyebrow({
  children,
  tone = "gold",
}: SectionEyebrowProps) {
  return (
    <p
      className={`mb-5 flex items-center gap-[11px] text-[8px] font-semibold uppercase tracking-[0.19em] ${toneClasses[tone]}`}
    >
      <span className={`inline-block h-px w-[27px] ${lineToneClasses[tone]}`} />
      {children}
    </p>
  );
}
