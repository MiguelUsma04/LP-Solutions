import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { JsonLd } from "@/components/ui";
import { site, siteUrl } from "@/config/site";
import "./globals.css";

// Fuentes recortadas a los caracteres del español y a los grosores que usa el sitio.
const display = localFont({ src: "../fonts/titulos.woff2", variable: "--f-display", weight: "650 850", declarations: [{ prop: "font-stretch", value: "74% 132%" }] });
const text = localFont({ src: "../fonts/texto.woff2", variable: "--f-text", weight: "400 700" });
const mono = localFont({ src: "../fonts/mono.woff2", variable: "--f-mono", weight: "500", preload: false, adjustFontFallback: false });

export const metadata: Metadata = { metadataBase: new URL(siteUrl) };
export const viewport: Viewport = { themeColor: "#17161d" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-419" className={`${display.variable} ${text.variable} ${mono.variable}`} data-scroll-behavior="smooth">
      <body>
        {/* Quien entra por http:// pasa a la versión segura. Lo ideal es activar además "Always Use HTTPS" en Cloudflare. */}
        {site.domain && <script dangerouslySetInnerHTML={{ __html: `if(location.protocol==="http:"&&location.hostname==="${site.domain}")location.replace("https:"+location.href.slice(5))` }} />}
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
