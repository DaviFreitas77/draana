import type { Metadata } from "next";
import { SiteLoader } from "./components/SiteLoader";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dra. Ana Caroline | Estética Avançada em Suzano",
  description:
    "Estética avançada, harmonização facial e corporal com cuidado personalizado em Suzano, SP. Agende sua avaliação com a Dra. Ana Caroline.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className="scroll-smooth">
      <body className="font-sans text-brand-ink">
        <SiteLoader />
        {children}
      </body>
    </html>
  );
}
