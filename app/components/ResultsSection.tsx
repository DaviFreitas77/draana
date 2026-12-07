import BeforeAfterGallery from "./BeforeAfterGallery";
import { SectionEyebrow } from "./SectionEyebrow";

export function ResultsSection() {
  return (
    <section className="bg-brand-tint py-[66px] md:py-[88px]" id="resultados">
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 items-center gap-[29px] px-6 md:grid-cols-[minmax(230px,0.72fr)_minmax(0,1.28fr)] md:gap-[clamp(42px,8vw,105px)] md:px-[7.2vw]">
        <div>
          <SectionEyebrow>Histórias reais</SectionEyebrow>
          <h2 className="font-display text-5xl leading-[1.05] tracking-[-0.045em] md:text-[clamp(42px,4.7vw,62px)]">
            Veja a diferença
            <br />
            <em className="font-normal text-brand-wine">de perto.</em>
          </h2>
          <p className="mb-[17px] mt-[19px] max-w-[440px] text-[11px] leading-[1.9] text-brand-muted md:max-w-[330px]">
            Arraste a seta sobre a imagem para comparar o antes e o depois. Mova
            para a direita para revelar o antes. Cada cuidado é pensado de forma
            individual.
          </p>
          <span className="block max-w-[360px] text-[8px] leading-[1.7] text-[#897b7e] md:max-w-[290px]">
            Imagens compartilhadas pela profissional. Resultados individuais
            podem variar.
          </span>
        </div>
        <BeforeAfterGallery />
      </div>
    </section>
  );
}
