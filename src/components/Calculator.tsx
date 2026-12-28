"use client";

import { createContext, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { animate, useReducedMotion } from "motion/react";
import { calculate, monthsLabel, num, track, usd, WEEKS, type CalcInput } from "@/lib/utils";

type Ctx = { input: CalcInput; used: boolean; set: (k: keyof CalcInput, v: number) => void; keep: () => void };
const CalcContext = createContext<Ctx | null>(null);
export const useCalc = () => useContext(CalcContext);

export function CalcProvider({ children }: { children: ReactNode }) {
  const [input, setInput] = useState<CalcInput>({ hours: 10, people: 1, rate: 4, share: 60 });
  const [used, setUsed] = useState(false);
  const value = useMemo<Ctx>(() => {
    const keep = () => { if (!used) { setUsed(true); track("calculadora_usada"); } };
    return { input, used, keep, set: (k, v) => { setInput((s) => ({ ...s, [k]: v })); keep(); } };
  }, [input, used]);
  return <CalcContext.Provider value={value}>{children}</CalcContext.Provider>;
}

function Rolling({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const last = useRef(value);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (!ref.current) return;
    if (reduced) { ref.current.textContent = num(value); last.current = value; return; }
    const run = animate(last.current, value, {
      type: "spring", stiffness: 260, damping: 30,
      onUpdate: (v) => { last.current = v; if (ref.current) ref.current.textContent = num(v); },
    });
    return () => run.stop();
  }, [value, reduced]);
  // El texto inicial es fijo: después lo actualiza la animación.
  const [first] = useState(() => num(value));
  return <span ref={ref}>{first}</span>;
}

const fields: { key: keyof CalcInput; label: string; min: number; max: number; step: number; show: (v: number) => string }[] = [
  { key: "hours", label: "Horas por semana en tareas repetitivas, por persona", min: 1, max: 40, step: 1, show: (v) => `${v} h` },
  { key: "people", label: "Personas que las hacen", min: 1, max: 10, step: 1, show: (v) => `${v}` },
  { key: "rate", label: "Costo por hora de cada persona", min: 1, max: 30, step: 1, show: (v) => `USD ${v}` },
  { key: "share", label: "Parte que se podría automatizar", min: 10, max: 90, step: 5, show: (v) => `${v}%` },
];

/** Cada cuadro es tiempo real del mes: los amarillos son los que podrías recuperar. */
function HoursGrid({ input }: { input: CalcInput }) {
  const total = input.hours * input.people * WEEKS;
  const unit = total > 1000 ? 10 : total > 200 ? 5 : 1;
  const n = Math.max(1, Math.round(total / unit));
  const back = Math.round((n * input.share) / 100);
  return (
    <figure>
      <div aria-hidden="true" className="grid grid-cols-[repeat(auto-fill,minmax(1.05rem,1fr))] content-start gap-1.5 sm:min-h-44">
        {Array.from({ length: n }, (_, i) => (
          <span key={i} className={`aspect-square rounded-[4px] transition-colors duration-300 ${i < back ? "bg-sun shadow-[0_3px_0_#b58a12]" : "bg-white/20"}`} style={{ transitionDelay: `${Math.min(i, 60) * 5}ms` }} />
        ))}
      </div>
      <figcaption className="mt-4 text-[0.95rem]">Cada cuadro {unit === 1 ? "es 1 hora" : `son ${unit} horas`} al mes. En amarillo, lo que podrías recuperar.</figcaption>
    </figure>
  );
}

export function Calculator() {
  const calc = useCalc()!;
  const { input } = calc;
  const r = calculate(input);
  return (
    <section id="calculadora" className="on-dark px-3 md:px-6">
      <div className="panel-violet mx-auto max-w-[92rem] overflow-hidden px-5 py-14 text-white md:px-12 md:py-20 lg:px-20">
        <h2 className="t-h2"><span className="slim block">¿Cuánto te cuesta seguir</span>{" "}<span className="wide block">haciéndolo a mano?</span></h2>
        <div className="mt-10 grid gap-12 lg:mt-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div className="grid content-start gap-6">
            {fields.map((f) => {
              const v = input[f.key];
              return (
                <div key={f.key}>
                  <div className="flex items-baseline justify-between gap-4">
                    <label htmlFor={`c-${f.key}`}>{f.label}</label>
                    <output htmlFor={`c-${f.key}`} className="shrink-0 font-display text-2xl font-extrabold">{f.show(v)}</output>
                  </div>
                  <input id={`c-${f.key}`} type="range" className="slider" min={f.min} max={f.max} step={f.step} value={v}
                    aria-valuetext={f.show(v)}
                    style={{ "--fill": `${((v - f.min) / (f.max - f.min)) * 100}%` } as React.CSSProperties}
                    onChange={(e) => calc.set(f.key, Number(e.target.value))} />
                </div>
              );
            })}
            <HoursGrid input={input} />
          </div>
          <div className="flex flex-col">
            <p className="text-lg">Hoy te cuesta al mes cerca de</p>
            <p className="wide font-display text-[clamp(3.6rem,10.5vw,9.5rem)] leading-[0.95] [text-shadow:0_0.045em_0_#2f0d7c]">
              <span className="block text-[0.24em] tracking-normal">USD</span><Rolling value={r.cost} />
            </p>
            <dl className="mt-8 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl bg-[#1d0a4d]/55 p-5 shadow-[inset_0_1px_0_rgb(255_255_255/0.18)]">
                <dt>Podrías ahorrar al mes</dt>
                <dd className="mt-1 font-display text-3xl font-extrabold text-sun">USD <Rolling value={r.saving} /></dd>
              </div>
              <div className="rounded-2xl bg-[#1d0a4d]/55 p-5 shadow-[inset_0_1px_0_rgb(255_255_255/0.18)]">
                <dt>Recuperas USD 350 en</dt>
                <dd className="mt-1 font-display text-3xl font-extrabold">{monthsLabel(r.months)}</dd>
              </div>
            </dl>
            <p className="mt-6 overflow-x-auto whitespace-nowrap font-mono text-[0.9rem]">{input.hours} h × {input.people} × USD {input.rate} × 4,33 semanas</p>
            <p className="sr-only" aria-live="polite">{calc.used ? `Costo mensual ${usd(r.cost)}. Ahorro posible ${usd(r.saving)}.` : ""}</p>
            <p className="mt-3">Es una estimación. En el diagnóstico revisamos tu caso real.</p>
            <a href="#diagnostico" onClick={calc.keep} className="btn btn-light mt-8 w-full sm:w-auto sm:self-start">Revisar mi caso gratis</a>
          </div>
        </div>
      </div>
    </section>
  );
}
