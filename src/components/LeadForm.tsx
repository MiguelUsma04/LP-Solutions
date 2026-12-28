"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { site } from "@/config/site";
import { calculate, monthsLabel, track, usd, waLink } from "@/lib/utils";
import { useCalc } from "./Calculator";

const sizes = ["Solo yo", "2 a 10", "11 a 50", "Más de 50"];
const tools = ["Excel o Google Sheets", "Papel", "Un sistema", "WhatsApp", "Otro"];
const budgets = ["USD 150 a 349", "USD 350 a 899", "USD 900 o más", "Aún no lo sé"];
const countries = ["Ecuador", "Colombia", "Panamá", "Guatemala", "México", "Otro país"];

type Data = { process: string; size: string; tools: string[]; budget: string; name: string; country: string; phone: string; ok: boolean };
const empty: Data = { process: "", size: "", tools: [], budget: "", name: "", country: "", phone: "", ok: false };
const LAST = 4;

function Options({ list, value, multiple, onPick }: { list: string[]; value: string[]; multiple?: boolean; onPick: (v: string) => void }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {list.map((o) => (
        <label key={o} className={`flex min-h-14 items-center gap-3 border-[1.5px] bg-white px-4 has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-brand ${value.includes(o) ? "border-brand bg-lilac font-semibold" : "border-[#85858f] hover:border-ink"}`}>
          <input type={multiple ? "checkbox" : "radio"} name="opcion" className="size-5 accent-brand" checked={value.includes(o)} onChange={() => onPick(o)} />
          {o}
        </label>
      ))}
    </div>
  );
}

export function LeadForm() {
  const calc = useCalc();
  const reduced = useReducedMotion();
  const [step, setStep] = useState(0);
  const [d, setD] = useState<Data>(empty);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const [copied, setCopied] = useState("");
  const title = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);
  const started = useRef(false);

  useEffect(() => { if (moved.current) title.current?.focus(); }, [step, done]);

  const put = <K extends keyof Data>(k: K, v: Data[K]) => {
    if (!started.current) { started.current = true; track("formulario_iniciado"); }
    setError("");
    setD((s) => ({ ...s, [k]: v }));
  };

  const check = () => {
    if (step === 0 && d.process.trim().length < 5) return "Cuéntanos en una frase qué proceso te quita tiempo.";
    if (step === 1 && !d.size) return "Elige cuántas personas trabajan en tu negocio.";
    if (step === 2 && !d.tools.length) return "Elige al menos una opción.";
    if (step === 3 && !d.budget) return "Elige un rango. Si no lo sabes, marca “Aún no lo sé”.";
    if (step === 4) {
      if (!d.name.trim()) return "Escribe tu nombre.";
      if (!d.country) return "Elige tu país.";
      if (d.phone.replace(/\D/g, "").length < 8) return "Escribe un número de WhatsApp de al menos 8 dígitos.";
      if (!d.ok) return "Para continuar, acepta la política de privacidad.";
    }
    return "";
  };

  const message = () => {
    const lines = [
      "Hola, quiero mi diagnóstico gratis.", "",
      `Nombre: ${d.name.trim()}`, `País: ${d.country}`, `WhatsApp: ${d.phone.trim()}`,
      `Proceso: ${d.process.trim()}`, `Personas en el negocio: ${d.size}`, `Hoy uso: ${d.tools.join(", ")}`, `Inversión: ${d.budget}`,
    ];
    if (calc?.used) {
      const { hours, people, rate, share } = calc.input;
      const r = calculate(calc.input);
      lines.push("", "Mi cálculo:", `${hours} h por semana × ${people} ${people === 1 ? "persona" : "personas"} a USD ${rate} la hora, ${share}% automatizable`,
        `Costo mensual: ${usd(r.cost)}`, `Ahorro posible: ${usd(r.saving)} al mes`, `Recuperación de USD 350: ${monthsLabel(r.months)}`);
    }
    return lines.join("\n");
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const problem = check();
    if (problem) { setError(problem); return; }
    moved.current = true;
    if (step < LAST) { setStep(step + 1); return; }
    track("formulario_completado");
    const url = waLink(message());
    if (url) { track("clic_whatsapp"); window.open(url, "_blank", "noopener"); }
    setDone(true);
  };

  const copy = async () => {
    try { await navigator.clipboard.writeText(message()); setCopied("Resumen copiado."); }
    catch { setCopied("No se pudo copiar. Selecciona el texto y cópialo."); }
  };

  const heading = (t: string) => (
    <h3 ref={title} tabIndex={-1} id="pregunta" className="text-2xl !outline-none md:text-3xl">{t}</h3>
  );

  if (done) {
    const url = waLink(message());
    return (
      <div className="picked bg-sheet p-5 md:p-10">
        {heading(url ? "Falta un paso: envía el mensaje" : "Tu resumen está listo")}
        {url
          ? <p className="mt-3">Abrimos WhatsApp con tu mensaje preparado. Revísalo y envíalo desde ahí para que podamos responderte.</p>
          : <p className="mt-3 border-l-4 border-coral bg-blush p-3">Vista previa del sitio: aún falta configurar el número de WhatsApp, así que este mensaje no llega a nadie todavía.</p>}
        <pre className="mt-6 max-h-80 overflow-auto whitespace-pre-wrap break-words border border-line bg-white p-4 font-mono text-[0.9rem]">{message()}</pre>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
          {url && <a className="btn" href={url} target="_blank" rel="noopener" onClick={() => track("clic_whatsapp")}>Abrir WhatsApp otra vez</a>}
          {site.calendar && <a className="btn btn-line" href={site.calendar} target="_blank" rel="noopener">Elegir fecha y hora</a>}
          <button type="button" className="link" onClick={copy}>Copiar resumen</button>
          <button type="button" className="link" onClick={() => setDone(false)}>Editar</button>
        </div>
        <p role="status" className="mt-2">{copied}</p>
      </div>
    );
  }

  let body: ReactNode;
  if (step === 0) body = <>{heading("¿Qué proceso te quita más tiempo?")}<textarea aria-labelledby="pregunta" className="field mt-6 min-h-36" maxLength={600} placeholder="Ejemplo: cada lunes paso los pedidos de WhatsApp a Excel y armo el reporte de ventas." value={d.process} onChange={(e) => put("process", e.target.value)} /></>;
  if (step === 1) body = <>{heading("¿Cuántas personas trabajan en tu negocio?")}<div className="mt-6"><Options list={sizes} value={[d.size]} onPick={(v) => put("size", v)} /></div></>;
  if (step === 2) body = <>{heading("¿Qué usas hoy?")}<p className="mt-2 text-soft">Puedes marcar varias.</p><div className="mt-6"><Options multiple list={tools} value={d.tools} onPick={(v) => put("tools", d.tools.includes(v) ? d.tools.filter((x) => x !== v) : [...d.tools, v])} /></div></>;
  if (step === 3) body = <>{heading("¿Cuánto podrías invertir?")}<div className="mt-6"><Options list={budgets} value={[d.budget]} onPick={(v) => put("budget", v)} /></div></>;
  if (step === 4) body = (
    <>
      {heading("¿Con quién hablamos?")}
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <label className="grid gap-1 font-medium sm:col-span-2">Nombre<input className="field font-normal" autoComplete="name" value={d.name} onChange={(e) => put("name", e.target.value)} /></label>
        <label className="grid gap-1 font-medium">País
          <select className="field font-normal" value={d.country} onChange={(e) => put("country", e.target.value)}>
            <option value="">Elige tu país</option>{countries.map((c) => <option key={c}>{c}</option>)}
          </select>
        </label>
        <label className="grid gap-1 font-medium">WhatsApp, con código de país<input className="field font-normal" type="tel" autoComplete="tel" placeholder="+593 99 123 4567" value={d.phone} onChange={(e) => put("phone", e.target.value)} /></label>
        <div className="flex items-start gap-3 sm:col-span-2">
          <input id="ok" type="checkbox" className="mt-2.5 size-6 shrink-0 accent-brand" checked={d.ok} onChange={(e) => put("ok", e.target.checked)} />
          <span className="py-2"><label htmlFor="ok">Acepto que usen estos datos para responderme, según la</label> <Link href="/privacidad" target="_blank" className="font-semibold underline underline-offset-4">política de privacidad</Link>.</span>
        </div>
      </div>
    </>
  );

  return (
    <form noValidate onSubmit={submit} className="picked bg-sheet p-5 md:p-10">
      <div className="mb-8">
        <p className="text-soft">Paso {step + 1} de {LAST + 1}</p>
        <div aria-hidden="true" className="mt-2 grid grid-cols-5 gap-1">
          {[0, 1, 2, 3, 4].map((i) => <span key={i} className={`h-2 ${i <= step ? "bg-brand" : "bg-line"}`} />)}
        </div>
      </div>
      <motion.div key={step} role="group" aria-labelledby="pregunta" initial={reduced || !moved.current ? false : { opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ type: "spring", stiffness: 420, damping: 34 }} className="sm:min-h-64">
        {body}
      </motion.div>
      <p role="alert" className={error ? "mt-5 border-l-4 border-coral bg-blush p-3 font-medium" : ""}>{error}</p>
      <div className="mt-8 flex items-center justify-between gap-4">
        {step > 0 ? <button type="button" className="link" onClick={() => { moved.current = true; setError(""); setStep(step - 1); }}>Atrás</button> : <span />}
        <button className="btn">{step < LAST ? "Continuar" : site.whatsapp ? "Preparar mi WhatsApp" : "Ver mi resumen"}</button>
      </div>
    </form>
  );
}

/** Botón fijo en celular: aparece después del inicio y se oculta con el formulario a la vista. */
export function StickyCta() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const hero = document.getElementById("hero-cta");
    const form = document.getElementById("diagnostico");
    if (!hero || !form) return;
    const update = () => {
      const f = form.getBoundingClientRect();
      const formSeen = f.top < window.innerHeight && f.bottom > 0;
      setShow(hero.getBoundingClientRect().bottom < 0 && !formSeen);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, []);
  return (
    <div inert={!show} className={`fixed inset-x-0 bottom-0 z-40 border-t border-line bg-paper p-3 transition duration-200 lg:hidden ${show ? "" : "translate-y-full opacity-0"}`}>
      <a href="#diagnostico" className="btn w-full">Diagnóstico gratis</a>
    </div>
  );
}
