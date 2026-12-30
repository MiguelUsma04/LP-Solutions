import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const dynamicParams = false;

const images: Record<string, { brand: string; title: string }> = {
  "inicio.png": { brand: "Learn With Prompts", title: "Menos trabajo repetitivo. Más negocio." },
  "empresas.png": { brand: "LP Solutions", title: "Tu negocio no debería depender de un Excel enredado." },
  "aprende.png": { brand: "LP Academy", title: "Aprende a usar la IA para adelantar tu trabajo." },
};

export const generateStaticParams = () => Object.keys(images).map((file) => ({ file }));

export async function GET(_: Request, { params }: { params: Promise<{ file: string }> }) {
  const { brand, title } = images[(await params).file];
  const font = await readFile(join(process.cwd(), "node_modules/@fontsource/anybody/files/anybody-latin-800-normal.woff"));
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, backgroundImage: "linear-gradient(140deg, #8a50fa, #4a1bb0 55%, #17161d)", color: "white", fontFamily: "B" }}>
      <div style={{ display: "flex", alignSelf: "flex-start", position: "relative", border: "4px solid white", padding: "10px 20px", fontSize: 38 }}>
        {brand}
        <svg width="46" height="46" viewBox="0 0 100 100" style={{ position: "absolute", right: -28, bottom: -32 }}>
          <path d="M12 12L92 42L56 56L42 92Z" fill="#7b40ea" stroke="#7b40ea" strokeWidth="30" strokeLinejoin="round" />
          <path d="M12 12L92 42L56 56L42 92Z" fill="white" stroke="white" strokeWidth="9" strokeLinejoin="round" />
        </svg>
      </div>
      <div style={{ display: "flex", fontSize: 84, lineHeight: 1.02, letterSpacing: -3, maxWidth: 1000 }}>{title}</div>
    </div>,
    { width: 1200, height: 630, fonts: [{ name: "B", data: font, weight: 800 }] },
  );
}
