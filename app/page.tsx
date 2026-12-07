import { AboutSection } from "./components/AboutSection";
import { ContactSection } from "./components/ContactSection";
import { FaqSection } from "./components/FaqSection";
import { Header } from "./components/header";
import { HeroSection } from "./components/HeroSection";
import { ResultsSection } from "./components/ResultsSection";
import { SiteFooter } from "./components/SiteFooter";
import { TreatmentsSection } from "./components/TreatmentsSection";
import { ValuesStrip } from "./components/ValuesStrip";

export default function Home() {
  return (
    <main className="">
      <div className=" m-4 rounded-2xl">
        <Header />
        <HeroSection />
      </div>
{/* 
      <ValuesStrip /> */}
      <AboutSection />
    
      <ResultsSection />
      <FaqSection />
      <ContactSection />
      <SiteFooter />
    </main>
  );
}
