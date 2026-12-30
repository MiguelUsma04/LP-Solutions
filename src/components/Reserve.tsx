"use client";
import { coaching, site } from "@/config/site";
import { track, usd, waLink } from "@/lib/utils";

export function WaButton({ text, children }: { text: string; children: React.ReactNode }) {
  const wa = waLink(text);
  return wa && <a className="btn w-full shrink-0 sm:w-auto" target="_blank" rel="noopener" href={wa} onClick={() => track("clic_whatsapp")}>{children}</a>;
}

export function Reserve() {
  const wa = waLink(`Hola, quiero reservar mi primera clase 1 a 1 de IA de ${coaching.firstMinutes} minutos (${usd(coaching.price)}).`);
  if (!wa && !site.calendar)
    return <p className="rounded-xl bg-blush p-4 text-[#1d1b24]">Vista previa del sitio: aún falta configurar WhatsApp o la agenda para recibir reservas.</p>;
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
      <a className="btn w-full sm:w-auto" target="_blank" rel="noopener" href={site.calendar || wa!} onClick={() => { if (!site.calendar) track("clic_whatsapp"); }}>Reservar mi clase</a>
      {site.calendar && wa && <a className="link" target="_blank" rel="noopener" href={wa} onClick={() => track("clic_whatsapp")}>Preguntar por WhatsApp</a>}
    </div>
  );
}
