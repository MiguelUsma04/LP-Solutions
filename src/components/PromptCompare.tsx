"use client";

import { useState } from "react";

const examples = [
  {
    tab: "Correos e informes",
    vague: { ask: "Escribe un correo sobre el retraso.", answer: "Estimado cliente:\n\nLe informamos que se ha presentado un retraso. Lamentamos los inconvenientes ocasionados y agradecemos su comprensión.\n\nQuedamos atentos a cualquier inquietud." },
    clear: { ask: "Escribe un correo para un cliente. Su pedido llega el viernes y no el miércoles, por un retraso del proveedor. Pide disculpas una sola vez, confirma la nueva fecha y ofrece resolver dudas. Tono amable, máximo 90 palabras.", answer: "Hola, Laura.\n\nTu pedido llegará el viernes y no el miércoles, porque nuestro proveedor tuvo un retraso. Te pido disculpas por el cambio.\n\nLa nueva fecha de entrega es el viernes. Si necesitas ajustar algo o tienes dudas, respóndeme este correo y lo vemos." },
    why: "Dice a quién va, qué pasó, qué hacer y qué tan largo debe ser.",
  },
  {
    tab: "Propuestas de venta",
    vague: { ask: "Hazme una propuesta de venta.", answer: "Presentamos una solución integral, diseñada para satisfacer todas sus necesidades.\n\nBeneficios:\n1. Calidad garantizada.\n2. Atención personalizada.\n3. Precios competitivos.\n\nContáctenos para más información." },
    clear: { ask: "Escribe una propuesta corta para una cafetería que necesita mantenimiento de sus 2 máquinas. Ofrezco 1 visita al mes por USD 40, con limpieza y revisión. Los repuestos se cobran aparte. Usa: necesidad, qué incluye, precio y próximo paso. No prometas resultados.", answer: "Necesidad: mantener tus 2 máquinas limpias y revisadas.\n\nIncluye: 1 visita al mes, limpieza y revisión de ambas.\nNo incluye: repuestos.\n\nPrecio: USD 40 al mes.\n\nPróximo paso: elegir el día de la primera visita." },
    why: "Da el cliente, la oferta, el precio, los límites y el orden.",
  },
  {
    tab: "Hoja de vida",
    vague: { ask: "Mejora mi hoja de vida.", answer: "Consejos para tu hoja de vida:\n1. Usa un diseño limpio.\n2. Destaca tus logros.\n3. Incluye palabras clave.\n4. Revisa la ortografía.\n5. Adáptala a cada cargo." },
    clear: { ask: "Mejora esta parte de mi hoja de vida para un cargo de auxiliar administrativo: “Atendía clientes, archivaba facturas y hacía el pedido de papelería”. Escribe 3 puntos que empiecen con un verbo. No inventes cifras ni experiencia. Dime qué dato me falta agregar.", answer: "1. Atendí las solicitudes de los clientes.\n2. Organicé y archivé las facturas.\n3. Gestioné los pedidos de papelería.\n\nTe falta agregar: el nombre de la empresa, las fechas y los programas que usabas." },
    why: "Dice el cargo, trae tu experiencia real y prohíbe inventar.",
  },
  {
    tab: "Planear una clase",
    vague: { ask: "Planea una clase de fracciones.", answer: "Objetivo: comprender las fracciones.\nInicio: saludo y saberes previos.\nDesarrollo: explicación del tema y ejercicios.\nCierre: conclusiones y tarea.\nRecursos: tablero y video." },
    clear: { ask: "Planea una clase de 45 minutos sobre fracciones para 30 estudiantes de cuarto grado. Solo tengo tablero, hojas y colores. Incluye inicio, actividad en parejas y una pregunta final para saber si entendieron.", answer: "Inicio, 10 minutos: divide un círculo en el tablero y pregunta qué parte está pintada.\n\nActividad, 25 minutos: en parejas, doblan una hoja en 4 partes y colorean 1/4, 2/4 y 3/4.\n\nCierre, 10 minutos: ¿qué es mayor, 1/4 o 3/4? Que cada uno explique por qué." },
    why: "Da el grado, el tiempo, los materiales y cómo comprobar.",
  },
];

export function PromptCompare() {
  const [i, setI] = useState(0);
  const [clear, setClear] = useState(false);
  const ex = examples[i];
  const v = clear ? ex.clear : ex.vague;
  return (
    <div className="light panel-light overflow-hidden">
      <div role="group" aria-label="Elige un ejemplo" className="grid grid-cols-2 border-b border-line bg-paper sm:flex">
        {examples.map((e, n) => (
          <button key={e.tab} type="button" aria-pressed={n === i} onClick={() => { setI(n); setClear(false); }}
            className={`min-h-12 border-line px-2 text-[0.95rem] odd:border-r max-sm:[&:nth-child(-n+2)]:border-b sm:border-r sm:px-5 ${n === i ? "bg-sheet font-semibold text-brand" : "text-soft hover:text-ink"}`}>{e.tab}</button>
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
