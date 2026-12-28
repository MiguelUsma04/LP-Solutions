"use client";

import { useState } from "react";

const examples = [
  {
    tab: "Un menú",
    vague: { ask: "Dame un menú para la semana.", answer: "Lunes: ensalada con proteína.\nMartes: pasta.\nMiércoles: pescado con verduras.\nJueves: sopa.\nViernes: comida libre.\n\nRecuerda comer balanceado y tomar agua." },
    clear: { ask: "Arma los almuerzos de lunes a viernes para 2 personas. Tengo arroz, huevos, pollo y lentejas. No comemos mariscos. Que cada uno tome máximo 40 minutos y dime qué me falta comprar.", answer: "Lunes: pollo salteado con arroz.\nMartes: lentejas guisadas con arroz.\nMiércoles: tortilla de huevo con papa y ensalada.\nJueves: arroz con pollo.\nViernes: lentejas con huevo.\n\nTe falta comprar: papa, tomate, cebolla, zanahoria y lechuga." },
    why: "Dice para cuántos es, qué hay en casa, qué evitar y cuánto tiempo hay.",
  },
  {
    tab: "Mi semana",
    vague: { ask: "Hazme un plan para la semana.", answer: "Lunes: planifica tus objetivos.\nMartes: avanza en tus tareas.\nMiércoles: haz ejercicio.\nJueves: revisa pendientes.\nViernes: evalúa tu semana." },
    clear: { ask: "Organiza mi semana. Trabajo de 8 a 5, tengo libre de 6 a 8 p. m. y quiero estudiar inglés 3 veces y caminar 2. El miércoles no puedo. Dame una tabla simple, con un solo objetivo por día.", answer: "Lunes, 6:00: inglés, vocabulario.\nMartes, 6:00: caminar 40 minutos.\nMiércoles: libre.\nJueves, 6:00: inglés, escuchar.\nViernes, 6:00: caminar 40 minutos.\nSábado, 10:00: inglés, conversación." },
    why: "Incluye tus horarios, tus límites y el formato que esperas.",
  },
  {
    tab: "Mi plata",
    vague: { ask: "Ayúdame a ahorrar.", answer: "1. Haz un presupuesto.\n2. Reduce gastos innecesarios.\n3. Ahorra una parte de tus ingresos.\n4. Evita las deudas.\n5. Sé constante." },
    clear: { ask: "Gano USD 600 al mes. Pago 200 de arriendo, 150 de comida, 40 de transporte y 60 de una deuda. Quiero juntar USD 300 en 6 meses. Dime cuánto apartar y cuánto me queda libre por semana.", answer: "Gastos fijos: USD 450.\nTe quedan: USD 150 al mes.\n\nPara tu meta: aparta USD 50 al mes. En 6 meses son USD 300.\n\nLibre: USD 100 al mes, unos USD 25 por semana.\n\nIdea: separa los 50 el mismo día que te pagan." },
    why: "Da los números, la meta y el plazo. Así puedes revisar la cuenta.",
  },
];

export function PromptCompare() {
  const [i, setI] = useState(0);
  const [clear, setClear] = useState(false);
  const ex = examples[i];
  const v = clear ? ex.clear : ex.vague;
  return (
    <div className="light panel-light overflow-hidden">
      <div role="group" aria-label="Elige un ejemplo" className="flex border-b border-line bg-paper">
        {examples.map((e, n) => (
          <button key={e.tab} type="button" aria-pressed={n === i} onClick={() => { setI(n); setClear(false); }}
            className={`min-h-12 flex-1 border-r border-line px-2 text-[0.95rem] last:border-0 sm:flex-none sm:px-6 sm:last:border-r ${n === i ? "bg-sheet font-semibold text-brand" : "text-soft hover:text-ink"}`}>{e.tab}</button>
        ))}
      </div>
      <div className="grid lg:grid-cols-2">
        <div className="flex flex-col border-b border-line p-5 md:p-8 lg:border-b-0 lg:border-r">
          <div role="group" aria-label="Tipo de instrucción" className="relative grid grid-cols-2 rounded-2xl bg-lilac p-1.5">
            <span aria-hidden="true" className={`absolute bottom-1.5 left-1.5 top-1.5 w-[calc(50%-0.375rem)] rounded-xl shadow-lg transition-transform duration-300 ease-[cubic-bezier(0.3,1.4,0.5,1)] ${clear ? "translate-x-full bg-linear-to-b from-[#8d55fb] to-[#6328da]" : "bg-ink"}`} />
            {[false, true].map((c) => (
              <button key={String(c)} type="button" aria-pressed={clear === c} onClick={() => setClear(c)}
                className={`relative min-h-12 rounded-xl font-semibold ${clear === c ? "text-white" : ""}`}>
                <span className="relative">{c ? "Instrucción clara" : "Instrucción vaga"}</span>
              </button>
            ))}
          </div>
          <p className="mt-6 text-soft">Tú escribes</p>
          <p className="mt-1 font-display text-2xl font-bold leading-snug lg:min-h-56 md:text-[1.75rem]">{v.ask}</p>
          <p className="mt-6 lg:mt-auto">{clear ? ex.why : "Le falta contexto, así que la respuesta podría servirle a cualquiera."}</p>
        </div>
        <div className={`p-5 transition-colors duration-500 md:p-8 ${clear ? "bg-lilac" : ""}`} aria-live="polite">
          <p className="text-soft">La IA responde</p>
          <p key={`${i}${clear}`} className="rise mt-1 min-h-72 whitespace-pre-line">{v.answer}</p>
        </div>
      </div>
      <p className="border-t border-line px-5 py-3 text-[0.95rem] md:px-8">Respuestas de ejemplo, escritas para mostrar la diferencia.</p>
    </div>
  );
}
