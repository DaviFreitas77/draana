import { treatments, whatsappUrl } from "../lib/site";
import { SectionEyebrow } from "./SectionEyebrow";

export function TreatmentsSection() {
  return (
    <section
      className="mx-auto max-w-[1600px] px-6 py-[70px] md:px-[7.2vw] md:py-[100px] md:pb-[100px]"
      id="tratamentos"
    >
      <div className="mb-[25px] flex flex-col justify-between gap-[15px] md:mb-10 md:flex-row md:items-end">
        <div>
          <SectionEyebrow>Cuidado pensado para você</SectionEyebrow>
          <h2 className="font-display text-5xl leading-[1.06] tracking-[-0.045em] md:text-[clamp(42px,5vw,63px)]">
            Realce o que já
            <br />
            <em className="font-normal text-brand-wine">é seu.</em>
          </h2>
        </div>
        <p className="mb-[5px] max-w-[340px] text-[11px] leading-[1.9] text-brand-muted">
          Cada pessoa é única. Por isso, o primeiro passo é uma conversa
          cuidadosa para entender o que faz sentido para você.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-[15px] md:grid-cols-3">
        {treatments.map((treatment) => (
          <article
            className="min-h-[225px] border border-[#f0e9e9] bg-brand-paper px-6 py-6 transition duration-200 hover:-translate-y-1 hover:border-[#ddc5c8] md:min-h-[250px] md:px-[clamp(20px,3vw,36px)]"
            key={treatment.number}
          >
            <div className="flex items-center justify-between text-[8px] tracking-[0.12em] text-[#aa9b9d]">
              <span>{treatment.number}</span>
              <span className="text-lg text-brand-gold" aria-hidden="true">
                ✳
              </span>
            </div>
            <p className="mb-[10px] mt-[27px] text-[7px] tracking-[0.17em] text-brand-gold">
              {treatment.detail}
            </p>
            <h3 className="m-0 font-display text-2xl font-normal tracking-[-0.03em]">
              {treatment.title}
            </h3>
            <p className="mb-4 mt-[10px] max-w-[270px] text-[10px] leading-[1.8] text-brand-muted">
              {treatment.description}
            </p>
            <a
              className="block border-t border-[#eee8e8] pt-3 text-[8px] tracking-[0.03em]"
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`Converse sobre ${treatment.title}`}
            >
              Converse sobre este cuidado{" "}
              <span className="ml-2 text-sm text-brand-gold">↗</span>
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
