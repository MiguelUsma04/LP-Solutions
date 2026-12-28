import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Instrument_Sans, JetBrains_Mono } from "next/font/google";
import { JsonLd } from "@/components/ui";
import { site, siteUrl } from "@/config/site";
import "./globals.css";

const display = Bricolage_Grotesque({ weight: "700", subsets: ["latin"], variable: "--f-display" });
const text = Instrument_Sans({ subsets: ["latin"], variable: "--f-text" });
const mono = JetBrains_Mono({ display: "optional", subsets: ["latin"], variable: "--f-mono", preload: false });

export const metadata: Metadata = { metadataBase: new URL(siteUrl) };
export const viewport: Viewport = { themeColor: "#f4f4f6" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-419" className={`${display.variable} ${text.variable} ${mono.variable}`} data-scroll-behavior="smooth">
      <body>
        <a href="#contenido" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:p-3">Saltar al contenido</a>
        {children}
        <JsonLd data={{
          "@context": "https://schema.org", "@type": "Organization", name: site.name,
          ...(site.domain && { url: siteUrl }),
          ...(site.email && { email: site.email }),
          ...(site.instagram && { sameAs: [`https://instagram.com/${site.instagram}`] }),
        }} />
      </body>
    </html>
  );
}
