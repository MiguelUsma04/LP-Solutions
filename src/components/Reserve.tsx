"use client";
import { site } from "@/config/site";
import { track, waLink } from "@/lib/utils";

export function Reserve() {
  const wa = waLink("Hola, quiero reservar una asesoría personal de IA de 90 minutos (USD 40).");
  if (!wa && !site.calendar)
    return <p className="rounded-xl bg-blush p-4 text-[#1d1b24]">Vista previa del sitio: aún falta configurar WhatsApp o la agenda para recibir reservas.</p>;
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
      <a className="btn w-full sm:w-auto" target="_blank" rel="noopener" href={site.calendar || wa!} onClick={() => { if (!site.calendar) track("clic_whatsapp"); }}>Reservar mi asesoría</a>
      {site.calendar && wa && <a className="link" target="_blank" rel="noopener" href={wa} onClick={() => track("clic_whatsapp")}>Preguntar por WhatsApp</a>}
    </div>
  );
}

export function Interest() {
  const wa = waLink("Hola, quiero que me avisen cuando abran un taller grupal de IA.");
  return wa ? <a className="btn btn-line mt-6" target="_blank" rel="noopener" href={wa} onClick={() => track("clic_whatsapp")}>Avísenme cuando abran</a> : null;
}
