export function ValuesStrip() {
  return (
    <div
      className="flex min-h-[72px] flex-wrap items-center justify-center gap-x-[clamp(20px,5vw,72px)] gap-y-2 bg-brand-rose px-6 py-4 text-center font-display text-[13px] text-brand-wine sm:text-[15px]"
      aria-label="Valores do atendimento"
    >
      <span>Beleza naturalmente sofisticada</span>
      <i className="text-[13px] not-italic text-brand-gold" aria-hidden="true">
        ✳
      </i>
      <span>Cuidado personalizado</span>
      <i
        className="text-[13px] not-italic text-brand-gold max-sm:hidden"
        aria-hidden="true"
      >
        ✳
      </i>
      <span className="max-sm:hidden">Seu bem-estar em primeiro lugar</span>
    </div>
  );
}
