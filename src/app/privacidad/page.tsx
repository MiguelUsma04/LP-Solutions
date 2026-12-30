import { Footer, Header } from "@/components/ui";
import { site } from "@/config/site";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("/privacidad", "Privacidad | Learn With Prompts", "Qué datos pide el formulario de Learn With Prompts y para qué se usan.", "inicio");

/*
 * BORRADOR PENDIENTE DE REVISIÓN LEGAL.
 * Falta: identificar al responsable, un canal para ejercer derechos y el plazo
 * de conservación. Actualizar también al activar el píxel de Meta o Analytics.
 */
const blocks = [
  { t: "Qué datos pedimos", d: "En el formulario de diagnóstico: tu nombre, país, número de WhatsApp, tamaño del negocio, herramientas que usas, rango de inversión y una descripción del proceso que quieres mejorar. Si usas la calculadora, también incluimos su resultado." },
  { t: "Qué pasa cuando terminas el formulario", d: "El sitio prepara un mensaje de WhatsApp con tus respuestas. Nos llega solo si tú lo envías. Esta página no guarda tus respuestas en una base de datos." },
  { t: "Para qué los usamos", d: "Para responderte, preparar el diagnóstico y, si te interesa, hacerte una propuesta. No vendemos tus datos." },
  { t: "Si grabamos una reunión", d: "Te pedimos permiso antes. La grabación es para que puedas repasar lo que vimos." },
  { t: "Quién más interviene", d: "WhatsApp procesa el mensaje según sus propias políticas. El proveedor de alojamiento puede registrar datos técnicos de la visita, como la dirección IP, por seguridad." },
  { t: "Qué no debes enviarnos", d: "No compartas contraseñas, datos bancarios ni información personal de tus clientes. Para los bocetos usamos datos de ejemplo." },
  { t: "Tus derechos", d: "Puedes pedirnos ver, corregir o borrar los datos que nos hayas enviado." },
];

export default function Privacidad() {
  return (
    <>
      <Header />
      <main id="contenido" className="wrap pb-16 pt-32 md:pb-24 md:pt-40">
        <h1 className="t-hero">Privacidad</h1>
        <p className="mt-5 max-w-xl text-lg text-soft">Qué información nos compartes, para qué la usamos y qué puedes pedirnos.</p>
        <div className="mt-12 border-t border-line">
          {blocks.map((b) => (
            <section key={b.t} className="grid gap-3 border-b border-line py-7 md:grid-cols-[0.7fr_1.3fr] md:gap-12">
              <h2 className="text-2xl !leading-tight">{b.t}</h2>
              <p className="max-w-2xl">{b.d}{b.t === "Tus derechos" && site.email ? ` Escríbenos a ${site.email}.` : ""}</p>
            </section>
          ))}
        </div>
      </main>
      <Footer current="/privacidad" />
    </>
  );
}
