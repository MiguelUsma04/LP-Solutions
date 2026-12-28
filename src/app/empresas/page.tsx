import { CalcProvider, Calculator } from "@/components/Calculator";
import { Examples } from "@/components/Examples";
import { LeadForm, StickyCta } from "@/components/LeadForm";
import { MorphHero, Tangled } from "@/components/SheetMorph";
import { Tilt } from "@/components/Tilt";
import { Footer, Header, JsonLd } from "@/components/ui";
import { cases, faqs, plans, site, support } from "@/config/site";
import { pageMeta } from "@/lib/meta";
import { usd } from "@/lib/utils";

export const metadata = pageMeta("/empresas", "LP Solutions | Automatiza el Excel de tu negocio", "Convertimos tus hojas de cálculo y tareas manuales en paneles, reportes y sistemas. Diagnóstico gratis de 30 minutos y proyectos desde USD 150.", "empresas");

const signs = [
  "Hay tres versiones del mismo archivo y nadie sabe cuál es la buena.",
  "Te enteras de que falta un producto cuando el cliente ya lo pidió.",
  "Alguien pasa horas armando el mismo reporte cada semana.",
  "Si falta la persona que maneja el Excel, todo se detiene.",
];
const notes = ["bg-sun -rotate-2", "bg-[#ff9d88] rotate-1 sm:translate-y-8", "bg-[#9fd0ff] rotate-1", "bg-[#c9ee7d] -rotate-1 sm:translate-y-8"];
const steps = [
  { t: "Cuéntanos tu proceso", d: "Una reunión gratis de 30 minutos.", c: "md:mt-0 panel" },
  { t: "Mira un boceto", d: "Si vemos una oportunidad clara, te mostramos cómo podría verse una pantalla.", c: "lg:mt-14 panel" },
  { t: "Lo construimos", d: "Alcance, precio y fecha por escrito antes de empezar.", c: "lg:mt-28 panel" },
  { t: "Lo mantenemos", d: "Soporte mensual opcional.", c: "lg:mt-42 panel-violet text-white" },
];

export default function Empresas() {
  return (
    <CalcProvider>
      <Header cta={{ href: "#diagnostico", label: "Diagnóstico gratis" }} />
      <main id="contenido">
        <MorphHero>
          <p className="mb-4 text-lg font-semibold text-violet">LP Solutions</p>
          <h1 className="t-hero"><span className="slim block">Tu negocio no debería depender de un</span> <span className="wide mt-1 block text-[0.94em] text-violet">Excel <Tangled>enredado.</Tangled></span></h1>
          <p className="mt-5 max-w-xl text-lg text-soft md:text-xl">Convertimos tus hojas de cálculo y tareas manuales en paneles, reportes y sistemas que trabajan por ti.</p>
          <div id="hero-cta" className="mt-7 flex flex-col items-start gap-x-7 gap-y-2 sm:flex-row sm:items-center">
            <a href="#diagnostico" className="btn w-full sm:w-auto">Quiero mi diagnóstico gratis</a>
            <a href="#calculadora" className="link">Calcular mis horas perdidas</a>
          </div>
        </MorphHero>

        <section className="wrap grid gap-12 py-20 md:py-32 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <h2 className="t-h2 lg:sticky lg:top-16 lg:self-start"><span className="slim block">¿Te suena</span>{" "}<span className="wide block">conocido?</span></h2>
          <ul className="grid gap-5 sm:grid-cols-2 sm:gap-6">
            {signs.map((s, i) => (
              <li key={s} className={`flex min-h-52 items-end rounded-2xl p-6 font-display text-[1.65rem] font-bold leading-[1.08] text-[#1d1b24] shadow-[0_30px_50px_-25px_rgb(0_0_0/0.9)] transition-transform duration-300 hover:rotate-0 md:min-h-64 md:p-8 md:text-[2rem] ${notes[i]}`}>{s}</li>
            ))}
          </ul>
        </section>

        <Calculator />
        <Examples />

        <section className="wrap pb-20 md:pb-32">
          <h2 className="t-h2"><span className="slim block">De tu Excel a una solución,</span>{" "}<span className="wide block">en cuatro pasos.</span></h2>
          <ol className="mt-12 grid gap-5 sm:grid-cols-2 md:mt-16 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.t} className={`flex flex-col self-start p-6 md:min-h-72 md:p-7 ${s.c}`}>
                <span aria-hidden="true" className={`wide font-display text-7xl leading-none ${i === 3 ? "text-sun" : "text-violet"}`}>{i + 1}</span>
                <h3 className="mt-8 text-[1.6rem] md:mt-auto md:pt-8">{s.t}</h3>
                <p className={`mt-2 ${i === 3 ? "" : "text-soft"}`}>{s.d}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="precios" className="wrap pb-20 md:pb-32">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="t-h2"><span className="slim block">Precios claros,</span>{" "}<span className="wide block">en dólares.</span></h2>
            <p className="text-lg font-medium">Precios de lanzamiento.</p>
          </div>
          <div className="mt-12 grid gap-6 md:mt-20 lg:grid-cols-[1fr_1.3fr_1fr] lg:items-center">
            {plans.map((p) => (
              <Tilt key={p.id} max={7}>
                <article className={`flex h-full flex-col p-7 md:p-9 ${p.featured ? "panel-violet on-dark text-white lg:py-14" : "panel"}`}>
                  <h3 className="text-3xl">{p.name}</h3>
                  <p className={`mt-2 text-lg ${p.featured ? "" : "text-soft"}`}>{p.detail}</p>
                  <p className="mt-10 font-display leading-none">
                    <span className="mb-2 block font-sans text-base font-medium">{p.from ? "Desde" : "Precio fijo"}</span>
                    <span className={`wide ${p.featured ? "text-[clamp(4.5rem,8vw,7rem)] [text-shadow:0_0.045em_0_#2f0d7c]" : "text-6xl"}`}><span className="text-[0.3em] tracking-normal">USD </span>{p.price}</span>
                  </p>
                  <a href="#diagnostico" className={`mt-9 ${p.featured ? "btn btn-light" : "link self-start"}`}>{p.featured ? "Empezar con el diagnóstico" : "Consultar mi caso"}</a>
                </article>
              </Tilt>
            ))}
          </div>
          <div className="mt-16 grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
            <div><h3 className="text-2xl">Soporte mensual</h3><p className="mt-2 text-soft">Opcional, cuando tu solución ya está funcionando.</p></div>
            <dl className="border-t border-line">
              {support.map((s) => (
                <div key={s.name} className="grid grid-cols-[1fr_auto] items-baseline gap-x-6 border-b border-line py-4">
                  <dt><b className="font-semibold">{s.name}</b><span className="block text-soft">{s.detail}</span></dt>
                  <dd className="font-display text-xl font-extrabold">{usd(s.price)} al mes</dd>
                </div>
              ))}
            </dl>
          </div>
          <p className="mt-10 panel max-w-3xl p-6">Se paga 50% para empezar y 50% al entregar. Los servidores, licencias y consumo de IA se pagan aparte, y te decimos el costo antes de empezar.</p>
        </section>

        {cases.length > 0 && (
          <section className="wrap border-t border-line py-16 md:py-24">
            <h2 className="t-h2">Casos reales</h2>
            <ul className="mt-10 grid gap-8 md:grid-cols-2">
              {cases.map((c) => <li key={c.business}><h3 className="text-2xl">{c.business}, {c.country}</h3><p className="mt-3"><b>Antes:</b> {c.before}</p><p className="mt-1"><b>Ahora:</b> {c.after}</p></li>)}
            </ul>
          </section>
        )}

        <section>
          <div className="wrap grid gap-8 pb-20 md:pb-32 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
            <h2 className="t-h2"><span className="slim block">Antes de</span>{" "}<span className="wide block">escribirnos</span></h2>
            <div className="border-t border-line">
              {faqs.map((f) => (
                <details key={f.q} className="group border-b border-line">
                  <summary className="flex min-h-16 list-none items-center justify-between gap-4 py-4 text-xl font-semibold hover:text-violet [&::-webkit-details-marker]:hidden">
                    {f.q}<span aria-hidden="true" className="font-mono text-2xl font-normal transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="max-w-xl pb-6">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="diagnostico" className="on-dark px-3 pb-6 md:px-6">
          <div className="panel-violet mx-auto grid max-w-[92rem] gap-10 px-4 py-14 text-white sm:px-8 md:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:px-20">
            <div>
              <h2 className="t-h2"><span className="slim block">Muéstranos tu Excel</span>{" "}<span className="wide block">más enredado.</span></h2>
              <p className="mt-5 max-w-md text-lg">Te enseñamos cómo se vería automatizado. Responde cinco preguntas y prepara tu diagnóstico gratis de 30 minutos.</p>
              <p className="mt-5 max-w-md">No envíes archivos ni datos de tus clientes. Con que nos cuentes el proceso, basta.</p>
            </div>
            <LeadForm />
          </div>
        </section>
      </main>
      <StickyCta />
      <Footer current="/empresas" pad />
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "Service", name: "LP Solutions: automatización y software para negocios",
        provider: { "@type": "Organization", name: site.name },
        areaServed: ["Ecuador", "Colombia", "Panamá", "Guatemala", "México"].map((name) => ({ "@type": "Country", name })),
        offers: plans.map((p) => ({ "@type": "Offer", name: p.name, description: p.detail, ...(p.from ? { priceSpecification: { "@type": "PriceSpecification", minPrice: p.price, priceCurrency: "USD" } } : { price: p.price, priceCurrency: "USD" }) })),
      }} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
    </CalcProvider>
  );
}
