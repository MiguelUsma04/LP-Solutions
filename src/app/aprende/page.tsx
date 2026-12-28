import { PromptCompare } from "@/components/PromptCompare";
import { Interest, Reserve } from "@/components/Reserve";
import { Footer, Header, JsonLd } from "@/components/ui";
import { coaching, site } from "@/config/site";
import { pageMeta } from "@/lib/meta";
import { usd } from "@/lib/utils";

export const metadata = pageMeta("/aprende", "LP Academy | Asesorías personales de IA", "Aprende a usar la inteligencia artificial con tus propias tareas. Asesoría individual en línea de 90 minutos por USD 40. Sin experiencia previa.", "aprende");

const topics = [
  { t: "Primeros pasos", d: "Qué puede hacer la IA, qué no, y cómo empezar sin instalar cosas raras." },
  { t: "Buenas instrucciones", d: "Cómo pedir las cosas para que la respuesta te sirva a la primera o a la segunda." },
  { t: "IA en tu trabajo", d: "Correos, documentos, ideas y tareas que ya haces cada semana." },
  { t: "Privacidad y verificación", d: "Qué información no compartir y cómo revisar lo que te responde." },
];

export default function Aprende() {
  return (
    <>
      <Header cta={{ href: "#reservar", label: "Reservar mi asesoría" }} />
      <main id="contenido">
        <section className="wrap pb-14 pt-10 md:pb-20 md:pt-16">
          <p className="mb-4 font-semibold text-brand">LP Academy</p>
          <h1 className="t-hero max-w-5xl">Aprende a usar la IA en cosas que sí haces.</h1>
          <div className="mt-6 flex flex-col gap-7 md:flex-row md:items-end md:justify-between">
            <p className="max-w-xl text-lg text-soft md:text-xl">Una asesoría personal, a tu ritmo y con tus propias tareas. No necesitas experiencia.</p>
            <a href="#reservar" className="btn shrink-0">Reservar mi asesoría</a>
          </div>
        </section>

        <section className="border-y border-line bg-lilac">
          <div className="wrap py-14 md:py-20">
            <h2 className="t-h2 max-w-3xl">La diferencia está en cómo lo pides.</h2>
            <p className="mb-8 mt-4 max-w-xl text-lg">Elige una tarea y cambia de instrucción vaga a clara.</p>
            <PromptCompare />
          </div>
        </section>

        <section className="wrap py-16 md:py-24">
          <h2 className="t-h2 max-w-3xl">Trabajamos en lo que tú necesites.</h2>
          <dl className="mt-10 grid border-l border-t border-line sm:grid-cols-2 md:mt-14">
            {topics.map((x) => (
              <div key={x.t} className="border-b border-r border-line p-6 transition-colors hover:bg-sheet md:p-9">
                <dt className="font-display text-2xl font-bold tracking-tight">{x.t}</dt><dd className="mt-2 max-w-md text-soft">{x.d}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="reservar" className="on-dark bg-brand text-white">
          <div className="wrap grid gap-10 py-16 md:py-24 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-16">
            <div>
              <h2 className="t-h2">Asesoría individual en línea</h2>
              <p className="mt-6 font-display text-[clamp(4rem,11vw,8rem)] font-bold leading-none tracking-tight"><span className="text-[0.35em]">USD </span>{coaching.price}</p>
              <p className="mt-3 text-lg">{coaching.minutes} minutos, solo para ti.</p>
            </div>
            <div>
              <p className="mb-7 text-lg">Trae una tarea que quieras resolver. Empezamos por ahí y te llevas instrucciones que puedes volver a usar.</p>
              <Reserve />
            </div>
          </div>
        </section>

        <section className="wrap py-16 md:py-20">
          <h2 className="text-3xl md:text-4xl">Talleres grupales: próximamente</h2>
          <p className="mt-3 max-w-xl text-lg text-soft">Estamos preparando sesiones en vivo para aprender con otras personas.</p>
          <Interest />
        </section>
      </main>
      <Footer current="/aprende" />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", name: "Asesoría individual de inteligencia artificial", provider: { "@type": "Organization", name: site.name }, offers: { "@type": "Offer", price: coaching.price, priceCurrency: "USD", description: `Sesión en línea de ${coaching.minutes} minutos por ${usd(coaching.price)}` } }} />
    </>
  );
}
