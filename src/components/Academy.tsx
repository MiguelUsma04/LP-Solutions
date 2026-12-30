"use client";

import { useEffect, useRef, useState } from "react";

const parts = [
  { k: "Para cuántos", t: " para 2 personas" },
  { k: "Qué tienes", t: ", con arroz, huevos y pollo" },
  { k: "Cuánto gastar", t: ", con USD 30 de mercado" },
  { k: "Cuánto tiempo", t: " y recetas de máximo 30 minutos" },
];

function Builder() {
  const [on, setOn] = useState([true, false, false, false]);
  const n = on.filter(Boolean).length;
  return (
    <div className="grid gap-5">
      <p className="min-h-32 rounded-2xl rounded-bl-sm bg-[#1d0a4d]/60 p-5 font-display text-xl font-bold leading-snug md:min-h-28 md:text-2xl" aria-live="polite">
        Arma el menú de mi semana{parts.map((p, i) => on[i] && <span key={p.k} className="rise text-sun">{p.t}</span>)}.
      </p>
      <div role="group" aria-label="Agrega detalles a la instrucción" className="flex flex-wrap gap-2.5">
        {parts.map((p, i) => (
          <button key={p.k} type="button" aria-pressed={on[i]} onClick={() => setOn((s) => s.map((v, j) => (j === i ? !v : v)))}
            className={`min-h-11 rounded-xl px-4 font-semibold transition-[transform,background-color] active:translate-y-0.5 ${on[i] ? "bg-sun text-[#1d1b24] shadow-[0_4px_0_#a87d0c]" : "bg-white/15 shadow-[0_4px_0_rgb(20_5_60/0.5)] hover:bg-white/25"}`}>
            {on[i] ? "✓ " : "+ "}{p.k}
          </button>
        ))}
      </div>
      <p className="flex items-center gap-3 font-medium">
        <span aria-hidden="true" className="flex gap-1.5">{parts.map((p, i) => <span key={p.k} className={`h-2.5 w-8 rounded-full transition-colors duration-300 ${i < n ? "bg-sun" : "bg-white/20"}`} />)}</span>
        {n < 2 ? "Todavía vaga" : n < 4 ? "Va mejorando" : "Clara y completa"}
      </p>
    </div>
  );
}

function Redact() {
  const [hide, setHide] = useState(false);
  const rows = [["Nombre", "Ana Pérez", true], ["Cuenta", "000 000 0000", true], ["Ingreso al mes", "USD 600", false], ["Meta", "Ahorrar USD 300", false]] as const;
  return (
    <div>
      <dl className="-rotate-1 rounded-2xl bg-[#fdfcff] p-5 text-[#1d1b24] shadow-[0_25px_40px_-20px_rgb(0_0_0/0.9)]">
        {rows.map(([k, v, secret]) => (
          <div key={k} className="flex justify-between gap-4 border-b border-[#dbd5e8] py-2 last:border-0">
            <dt className="text-[#585366]">{k}</dt>
            <dd className="relative font-semibold">
              <span className={hide && secret ? "invisible" : ""}>{v}</span>
              {secret && <span aria-hidden="true" className={`absolute -inset-x-1 inset-y-0 origin-left rounded bg-[#1d1b24] transition-transform duration-500 ${hide ? "" : "scale-x-0"}`} />}
            </dd>
          </div>
        ))}
      </dl>
      <button type="button" aria-pressed={hide} onClick={() => setHide(!hide)} className="btn btn-line mt-6 !min-h-12 !py-2">{hide ? "Mostrar los datos" : "Tapar los datos privados"}</button>
    </div>
  );
}

const papers = [
  { t: "Mi horario", c: "bg-sun", p: "-rotate-6 -translate-x-16 -translate-y-5 sm:-translate-x-40 sm:translate-y-0 group-hover:-rotate-12 sm:group-hover:-translate-x-44" },
  { t: "Mis gastos del mes", c: "bg-[#9fd0ff]", p: "rotate-2 translate-y-3 group-hover:translate-y-0" },
  { t: "Mi próximo viaje", c: "bg-[#c9ee7d]", p: "rotate-[9deg] translate-x-16 translate-y-9 sm:translate-x-40 sm:translate-y-2 group-hover:rotate-[14deg] sm:group-hover:translate-x-44" },
];

function Card({ t, d, className, children }: { t: string; d: string; className: string; children: React.ReactNode }) {
  return (
    <li className={`group flex flex-col justify-between gap-10 overflow-hidden p-6 md:p-9 ${className}`}>
      {children}
      <div>
        <h3 className="text-3xl md:text-4xl">{t}</h3>
        <p className="mt-3 max-w-lg text-lg">{d}</p>
      </div>
    </li>
  );
}

export function Topics() {
  return (
    <>
      <ul className="mt-12 grid gap-5 md:mt-16 lg:grid-cols-12 lg:gap-6">
        <Card className="panel-violet on-dark text-white lg:col-span-7" t="Tu trabajo" d="Correos, informes, propuestas y clases. Traes un caso real y lo resolvemos juntos.">
          <div aria-hidden="true" className="grid gap-3 text-lg">
            <span className="w-fit max-w-[88%] rotate-1 justify-self-end rounded-2xl rounded-br-sm bg-white px-5 py-3 font-medium text-[#1d1b24] transition-transform duration-500 group-hover:rotate-0">Tengo que entregar un informe el viernes y no sé por dónde empezar.</span>
            <span className="w-fit max-w-[88%] -rotate-1 rounded-2xl rounded-bl-sm bg-[#1d0a4d]/60 px-5 py-3 transition-transform duration-500 group-hover:rotate-0">¿Quién lo va a leer y qué necesita decidir?</span>
            <span className="w-fit max-w-[88%] rotate-1 justify-self-end rounded-2xl rounded-br-sm bg-white px-5 py-3 font-medium text-[#1d1b24] transition-transform duration-500 group-hover:rotate-0">Mi jefe. Si compramos o esperamos.</span>
          </div>
        </Card>
        <Card className="panel lg:col-span-5" t="Usarla con cuidado" d="Qué datos no compartir y cómo revisar lo que te responde."><Redact /></Card>
      </ul>
      <p className="mt-14 font-display text-3xl font-extrabold">También te sirve en casa</p>
      <ul className="mt-6 grid gap-5 lg:grid-cols-2 lg:gap-6">
        <Card className="panel" t="Tu comida" d="Menús con lo que ya tienes en casa y la lista del mercado. Toca los botones y mira cómo mejora el pedido."><Builder /></Card>
        <Card className="panel" t="Tu tiempo, tu plata y tus planes" d="Un horario que sí puedas cumplir, un presupuesto o un viaje.">
        <div aria-hidden="true" className="relative grid h-60 place-items-center">
          {papers.map((x) => (
            <span key={x.t} className={`col-start-1 row-start-1 flex h-40 w-32 flex-col sm:h-44 sm:w-40 justify-between rounded-xl p-4 text-[#1d1b24] shadow-[0_25px_35px_-15px_rgb(0_0_0/0.85)] transition-transform duration-500 ease-[cubic-bezier(0.2,1.3,0.4,1)] ${x.c} ${x.p}`}>
              <span className="font-display text-lg font-extrabold leading-none sm:text-xl">{x.t}</span>
              <span className="grid gap-2">{[100, 85, 60].map((w) => <span key={w} className="h-1.5 rounded-full bg-[#1d1b24]/30" style={{ width: `${w}%` }} />)}</span>
            </span>
          ))}
        </div>
        </Card>
      </ul>
    </>
  );
}

const phases = [
  { m: 10, t: "Eliges qué resolver", d: "Nos cuentas qué quieres organizar o qué te está costando.", c: "bg-[#9fd0ff]", s: "shadow-[0_3px_0_#4d86bd]", cols: 2 },
  { m: 55, t: "La resolvemos juntos", d: "Tú escribes y nosotros te guiamos, probando hasta que la respuesta sirva.", c: "bg-violet", s: "shadow-[0_3px_0_#6a3fc4]", cols: 11 },
  { m: 25, t: "La repites tú", d: "Lo haces una vez más por tu cuenta y guardas tus instrucciones.", c: "bg-sun", s: "shadow-[0_3px_0_#a87d0c]", cols: 5 },
];

/** La primera clase a escala: 90 cuadros, uno por minuto. */
export function Session() {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold: 0.35 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  let before = 0;
  return (
    <div ref={ref} className="mt-12 md:mt-16">
      <div aria-hidden="true" className="grid grid-cols-[minmax(0,2fr)_minmax(0,11fr)_minmax(0,5fr)] gap-2 sm:gap-4">
        {phases.map((p) => {
          const from = before; before += p.m;
          return (
            <div key={p.t} className="grid gap-[3px] sm:gap-1.5" style={{ gridTemplateColumns: `repeat(${p.cols}, minmax(0, 1fr))` }}>
              {Array.from({ length: p.m }, (_, i) => (
                <span key={i} className={`aspect-square rounded-[3px] sm:aspect-[2/1] transition-[opacity,transform] duration-300 sm:rounded-lg ${p.c} ${p.s} ${seen ? "" : "scale-50 opacity-15"}`} style={{ transitionDelay: `${(from + i) * 16}ms` }} />
              ))}
            </div>
          );
        })}
      </div>
      <ol className="mt-9 grid gap-7 md:grid-cols-3 md:gap-8">
        {phases.map((p) => (
          <li key={p.t}>
            <p className="flex items-center gap-3 font-display text-lg font-extrabold"><span aria-hidden="true" className={`size-4 rounded ${p.c}`} />{p.m} minutos</p>
            <h3 className="mt-2 text-3xl">{p.t}</h3>
            <p className="mt-2 max-w-sm text-lg text-soft">{p.d}</p>
          </li>
        ))}
      </ol>
      <p className="mt-8 text-soft">Tiempos aproximados. Cada cuadro es un minuto.</p>
    </div>
  );
}
