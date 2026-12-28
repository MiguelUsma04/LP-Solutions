"use client";

import { createContext, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { animate, useReducedMotion } from "motion/react";
import { calculate, monthsLabel, num, track, usd, type CalcInput } from "@/lib/utils";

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

export function Calculator() {
  const calc = useCalc()!;
  const { input } = calc;
  const r = calculate(input);
  return (
    <section id="calculadora" className="on-dark bg-graphite text-white">
      <div className="wrap py-16 md:py-24">
        <h2 className="t-h2 max-w-3xl">¿Cuánto te cuesta seguir haciéndolo a mano?</h2>
        <div className="mt-10 grid gap-12 lg:mt-14 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
          <div className="grid content-start gap-6">
            {fields.map((f) => {
              const v = input[f.key];
              return (
                <div key={f.key}>
                  <div className="flex items-baseline justify-between gap-4">
                    <label htmlFor={`c-${f.key}`}>{f.label}</label>
                    <output htmlFor={`c-${f.key}`} className="shrink-0 font-mono text-lg font-medium">{f.show(v)}</output>
                  </div>
                  <input id={`c-${f.key}`} type="range" className="slider" min={f.min} max={f.max} step={f.step} value={v}
                    aria-valuetext={f.show(v)}
                    style={{ "--fill": `${((v - f.min) / (f.max - f.min)) * 100}%` } as React.CSSProperties}
                    onChange={(e) => calc.set(f.key, Number(e.target.value))} />
                </div>
              );
            })}
          </div>
          <div>
            <p className="overflow-x-auto whitespace-nowrap border border-white/40 px-4 py-3 font-mono text-[0.85rem] sm:text-base">
              <span className="mr-3 italic">fx</span>= {input.hours} × {input.people} × {input.rate} × 4,33
            </p>
            <p className="mt-8">Hoy te cuesta al mes cerca de</p>
            <p className="font-display text-[clamp(3.2rem,9vw,7rem)] font-bold leading-none tracking-tight text-violet">
              <span className="mr-2 align-top text-[0.32em] leading-[1.6]">USD</span><Rolling value={r.cost} />
            </p>
            <dl className="mt-8 grid border-t border-white/40 sm:grid-cols-2">
              <div className="border-b border-white/40 py-4 sm:border-b-0 sm:border-r sm:pr-6">
                <dt>Podrías ahorrar al mes</dt>
                <dd className="font-mono text-2xl font-medium">USD <Rolling value={r.saving} /></dd>
              </div>
              <div className="py-4 sm:pl-6">
                <dt>Recuperas USD 350 en</dt>
                <dd className="font-mono text-2xl font-medium">{monthsLabel(r.months)}</dd>
              </div>
            </dl>
            <p className="sr-only" aria-live="polite">{calc.used ? `Costo mensual ${usd(r.cost)}. Ahorro posible ${usd(r.saving)}.` : ""}</p>
            <p className="mt-4">Es una estimación. En el diagnóstico revisamos tu caso real.</p>
            <a href="#diagnostico" onClick={calc.keep} className="btn btn-light mt-7 w-full sm:w-auto">Revisar mi caso gratis</a>
          </div>
        </div>
      </div>
    </section>
  );
}
