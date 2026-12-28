import { site } from "@/config/site";

const nf = new Intl.NumberFormat("es-CO", { maximumFractionDigits: 0 });
export const num = (n: number) => nf.format(Math.round(n));
export const usd = (n: number) => `USD ${num(n)}`;

export const waLink = (text: string) =>
  site.whatsapp ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}` : null;

type EventName = "calculadora_usada" | "formulario_iniciado" | "formulario_completado" | "clic_whatsapp";

/** Preparado para Meta y Google Analytics. No envía nada mientras site.analytics sea false. */
export function track(name: EventName) {
  if (!site.analytics || typeof window === "undefined") return;
  const w = window as unknown as {
    fbq?: (...a: unknown[]) => void;
    gtag?: (...a: unknown[]) => void;
  };
  w.fbq?.("trackCustom", name);
  w.gtag?.("event", name);
}

export type CalcInput = { hours: number; people: number; rate: number; share: number };
export const WEEKS = 4.33;
export function calculate({ hours, people, rate, share }: CalcInput) {
  const cost = hours * people * rate * WEEKS;
  const saving = cost * (share / 100);
  return { cost, saving, months: 350 / saving };
}
export function monthsLabel(m: number) {
  if (m < 1) return "menos de 1 mes";
  if (m > 24) return "más de 24 meses";
  const s = m.toFixed(1).replace(".", ",").replace(",0", "");
  return `${s} ${s === "1" ? "mes" : "meses"}`;
}
