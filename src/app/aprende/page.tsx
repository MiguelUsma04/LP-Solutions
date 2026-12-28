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
        <section className="bg-[radial-gradient(60rem_38rem_at_80%_10%,#5a27c4_0%,#33205f_40%,transparent_74%)]">
          <div className="wrap pb-16 pt-28 md:pb-24 md:pt-40">
            <p className="mb-4 text-lg font-semibold text-violet">LP Academy</p>
            <h1 className="font-display leading-[0.92]">
              <span className="slim squeeze block text-[clamp(3.2rem,10vw,9rem)]">Aprende a usar la IA</span>{" "}
              <span className="wide expand mt-2 block text-[clamp(1.75rem,5.6vw,5.4rem)] text-violet">en cosas que sí haces.</span>
            </h1>
            <div className="mt-8 flex flex-col items-start gap-7 md:flex-row md:items-center md:gap-12">
              <p className="max-w-xl text-lg md:text-xl">Una asesoría personal, a tu ritmo y con tus propias tareas. No necesitas experiencia.</p>
              <a href="#reservar" className="btn shrink-0">Reservar mi asesoría</a>
            </div>
          </div>
        </section>

        <section>
          <div className="wrap py-14 md:py-20">
            <h2 className="t-h2"><span className="slim block">La diferencia está</span>{" "}<span className="wide block">en cómo lo pides.</span></h2>
            <p className="mb-9 mt-5 max-w-xl text-lg">Elige una tarea y cambia de instrucción vaga a clara.</p>
            <PromptCompare />
          </div>
        </section>

        <section className="wrap py-16 md:py-24">
          <h2 className="t-h2"><span className="slim block">Trabajamos en lo</span>{" "}<span className="wide block">que tú necesites.</span></h2>
          <dl className="mt-10 grid gap-5 sm:grid-cols-2 md:mt-14">
            {topics.map((x) => (
              <div key={x.t} className="panel p-7 transition-transform duration-300 hover:-translate-y-1.5 md:p-10">
                <dt className="font-display text-3xl font-extrabold leading-none">{x.t}</dt><dd className="mt-4 max-w-md text-lg text-soft">{x.d}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="reservar" className="on-dark px-3 md:px-6">
          <div className="panel-violet mx-auto grid max-w-[92rem] gap-10 px-5 py-14 text-white md:px-12 md:py-20 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-16 lg:px-20">
            <div>
              <h2 className="t-h2"><span className="slim block">Asesoría individual</span>{" "}<span className="wide block">en línea</span></h2>
              <p className="mt-6 wide font-display text-[clamp(5rem,14vw,12rem)] leading-none text-sun [text-shadow:0_0.04em_0_#2f0d7c]"><span className="text-[0.25em] tracking-normal">USD </span>{coaching.price}</p>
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
