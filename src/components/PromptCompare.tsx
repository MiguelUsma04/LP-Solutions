"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";

const examples = [
  {
    tab: "Un correo",
    vague: { ask: "Escribe un correo para un cliente.", answer: "Estimado cliente:\n\nEspero que se encuentre muy bien. Me comunico con usted para brindarle información sobre nuestros servicios. Quedo atento a cualquier inquietud.\n\nCordialmente,\n[Su nombre]" },
    clear: { ask: "Escribe un correo a Marta, clienta desde hace dos años. Su pedido llega el jueves y no el martes, por un retraso del transporte. Discúlpate sin exagerar, ofrécele envío gratis en el próximo pedido y no pases de 80 palabras.", answer: "Hola, Marta:\n\nTu pedido llegará el jueves y no el martes, como te habíamos dicho. El transporte se retrasó y lamentamos el cambio.\n\nPara compensarlo, el envío de tu próximo pedido va por nuestra cuenta.\n\nSi el jueves no te sirve, respóndeme y buscamos otro día.\n\nGracias por tu paciencia." },
    why: "Dice a quién va, qué pasó, qué ofrecer y qué tan largo debe ser.",
  },
  {
    tab: "Un plan semanal",
    vague: { ask: "Hazme un plan para la semana.", answer: "Lunes: planifica tus objetivos.\nMartes: avanza en tus tareas.\nMiércoles: haz ejercicio.\nJueves: revisa pendientes.\nViernes: evalúa tu semana." },
    clear: { ask: "Organiza mi semana. Trabajo de 8 a 5, tengo libre de 6 a 8 p. m. y quiero estudiar inglés 3 veces y caminar 2. El miércoles no puedo. Dame una tabla simple, con un solo objetivo por día.", answer: "Lunes, 6:00: inglés, vocabulario.\nMartes, 6:00: caminar 40 minutos.\nMiércoles: libre.\nJueves, 6:00: inglés, escuchar.\nViernes, 6:00: caminar 40 minutos.\nSábado, 10:00: inglés, conversación." },
    why: "Incluye tus horarios, tus límites y el formato que esperas.",
  },
  {
    tab: "Un resumen",
    vague: { ask: "Resume este documento.", answer: "El documento trata sobre el contrato de arriendo de un local. Describe las obligaciones de las partes, los pagos y otras condiciones generales." },
    clear: { ask: "Soy quien arrienda el local. Resume este contrato en 4 puntos: cuánto pago, cuándo, qué pasa si me voy antes y qué debo reparar yo. Cita la cláusula de cada punto y dime si algo no aparece.", answer: "1. Pago: USD 600 al mes (cláusula 3).\n2. Fecha: primeros 5 días del mes (cláusula 3).\n3. Salida anticipada: aviso de 60 días y un mes de multa (cláusula 9).\n4. Reparaciones a tu cargo: no aparece. Pregúntalo antes de firmar." },
    why: "Pide datos concretos, con su fuente, y que avise si falta algo.",
  },
];

export function PromptCompare() {
  const [i, setI] = useState(0);
  const [clear, setClear] = useState(false);
  const reduced = useReducedMotion();
  const ex = examples[i];
  const v = clear ? ex.clear : ex.vague;
  return (
    <div className="light panel-light overflow-hidden">
      <div role="group" aria-label="Elige una tarea" className="flex border-b border-line bg-paper">
        {examples.map((e, n) => (
          <button key={e.tab} type="button" aria-pressed={n === i} onClick={() => { setI(n); setClear(false); }}
            className={`min-h-12 flex-1 border-r border-line px-2 text-[0.95rem] last:border-0 sm:flex-none sm:px-6 sm:last:border-r ${n === i ? "bg-sheet font-semibold text-brand" : "text-soft hover:text-ink"}`}>{e.tab}</button>
        ))}
      </div>
      <div className="grid lg:grid-cols-2">
        <div className="flex flex-col border-b border-line p-5 md:p-8 lg:border-b-0 lg:border-r">
          <div role="group" aria-label="Tipo de instrucción" className="grid grid-cols-2 rounded-2xl bg-lilac p-1.5">
            {[false, true].map((c) => (
              <button key={String(c)} type="button" aria-pressed={clear === c} onClick={() => setClear(c)}
                className={`relative min-h-12 rounded-xl font-semibold ${clear === c ? "text-white" : ""}`}>
                {clear === c && <motion.span layoutId="modo" className={`absolute inset-0 rounded-xl shadow-lg ${c ? "bg-linear-to-b from-[#8d55fb] to-[#6328da]" : "bg-ink"}`} transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 480, damping: 36 }} />}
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
          <motion.p key={`${i}${clear}`} initial={reduced ? false : { opacity: 0.3, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ type: "spring", stiffness: 380, damping: 32 }} className="mt-1 min-h-72 whitespace-pre-line">{v.answer}</motion.p>
        </div>
      </div>
      <p className="border-t border-line px-5 py-3 text-[0.95rem] md:px-8">Respuestas de ejemplo, escritas para mostrar la diferencia.</p>
    </div>
  );
}
