import { CalcProvider, Calculator } from "@/components/Calculator";
import { Examples } from "@/components/Examples";
import { LeadForm, StickyCta } from "@/components/LeadForm";
import { MorphHero } from "@/components/SheetMorph";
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
const steps = [
  { t: "Cuéntanos tu proceso", d: "Una reunión gratis de 30 minutos.", c: "md:col-start-1 bg-lilac" },
  { t: "Mira un boceto", d: "Si vemos una oportunidad clara, te mostramos cómo podría verse una pantalla.", c: "md:col-start-2 bg-[#c9b8ee]" },
  { t: "Lo construimos", d: "Alcance, precio y fecha por escrito antes de empezar.", c: "md:col-start-3 bg-brand text-white" },
  { t: "Lo mantenemos", d: "Soporte mensual opcional.", c: "md:col-start-4 bg-ink text-white" },
];

export default function Empresas() {
  return (
    <CalcProvider>
      <Header cta={{ href: "#diagnostico", label: "Diagnóstico gratis" }} />
      <main id="contenido">
        <MorphHero>
          <p className="mb-4 font-semibold text-brand">LP Solutions</p>
          <h1 className="t-hero">Tu negocio no debería depender de un Excel enredado.</h1>
          <p className="mt-5 max-w-xl text-lg text-soft md:text-xl">Convertimos tus hojas de cálculo y tareas manuales en paneles, reportes y sistemas que trabajan por ti.</p>
          <div id="hero-cta" className="mt-7 flex flex-col items-start gap-x-7 gap-y-2 sm:flex-row sm:items-center">
            <a href="#diagnostico" className="btn w-full sm:w-auto">Quiero mi diagnóstico gratis</a>
            <a href="#calculadora" className="link">Calcular mis horas perdidas</a>
          </div>
        </MorphHero>

        <section className="wrap grid gap-10 py-16 md:py-24 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <h2 className="t-h2 lg:sticky lg:top-10 lg:self-start">¿Te suena conocido?</h2>
          <ul className="border-l border-t border-line">
            {signs.map((s) => (
              <li key={s} className="flag border-b border-r border-line bg-sheet p-6 text-xl font-medium leading-snug transition-colors hover:bg-blush md:px-9 md:py-8 md:text-[1.7rem]">{s}</li>
            ))}
          </ul>
        </section>

        <Calculator />
        <Examples />

        <section className="border-b border-line bg-sheet">
          <div className="wrap py-16 md:py-24">
            <h2 className="t-h2 max-w-2xl">De tu Excel a una solución, en cuatro pasos.</h2>
            <ol className="mt-10 grid gap-3 md:mt-14 md:grid-cols-4 md:gap-0 md:bg-[linear-gradient(to_right,var(--color-line)_1px,transparent_1px)] md:bg-[length:25%_100%]">
              {steps.map((s, i) => (
                <li key={s.t} className={`p-6 ${s.c}`} style={{ gridRow: i + 1 }}>
                  <h3 className="text-2xl"><span className="mr-2 font-mono text-lg font-medium">{i + 1}.</span>{s.t}</h3>
                  <p className="mt-2">{s.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="precios" className="wrap py-16 md:py-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="t-h2">Precios claros, en dólares.</h2>
            <p className="font-medium">Precios de lanzamiento.</p>
          </div>
          <div className="mt-10 grid border border-line bg-sheet md:mt-14 lg:grid-cols-[1fr_1.25fr_1fr]">
            {plans.map((p) => (
              <article key={p.id} className={`flex flex-col p-6 md:p-9 ${p.featured ? "picked z-10 bg-white lg:-my-5 lg:py-14" : ""}`}>
                <h3 className="text-2xl">{p.name}</h3>
                <p className="mt-2 text-soft">{p.detail}</p>
                <p className="mt-8 font-display font-bold leading-none tracking-tight">
                  <span className="mb-2 block font-sans text-base font-medium tracking-normal">{p.from ? "Desde" : "Precio fijo"}</span>
                  <span className={p.featured ? "text-6xl text-brand md:text-7xl" : "text-5xl"}><span className="text-[0.42em]">USD </span>{p.price}</span>
                </p>
                <a href="#diagnostico" className={`mt-8 ${p.featured ? "btn" : "link self-start"}`}>{p.featured ? "Empezar con el diagnóstico" : "Consultar mi caso"}</a>
              </article>
            ))}
          </div>
          <div className="mt-16 grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
            <div><h3 className="text-2xl">Soporte mensual</h3><p className="mt-2 text-soft">Opcional, cuando tu solución ya está funcionando.</p></div>
            <dl className="border-t border-ink/60">
              {support.map((s) => (
                <div key={s.name} className="grid grid-cols-[1fr_auto] items-baseline gap-x-6 border-b border-line py-4">
                  <dt><b className="font-semibold">{s.name}</b><span className="block text-soft">{s.detail}</span></dt>
                  <dd className="font-mono font-medium">{usd(s.price)} al mes</dd>
                </div>
              ))}
            </dl>
          </div>
          <p className="mt-10 max-w-3xl border-l-4 border-brand pl-5">Se paga 50% para empezar y 50% al entregar. Los servidores, licencias y consumo de IA se pagan aparte, y te decimos el costo antes de empezar.</p>
        </section>

        {cases.length > 0 && (
          <section className="wrap border-t border-line py-16 md:py-24">
            <h2 className="t-h2">Casos reales</h2>
            <ul className="mt-10 grid gap-8 md:grid-cols-2">
              {cases.map((c) => <li key={c.business}><h3 className="text-2xl">{c.business}, {c.country}</h3><p className="mt-3"><b>Antes:</b> {c.before}</p><p className="mt-1"><b>Ahora:</b> {c.after}</p></li>)}
            </ul>
          </section>
        )}

        <section className="border-t border-line bg-sheet">
          <div className="wrap grid gap-8 py-16 md:py-24 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
            <h2 className="t-h2">Antes de escribirnos</h2>
            <div className="border-t border-ink/60">
              {faqs.map((f) => (
                <details key={f.q} className="group border-b border-line">
                  <summary className="flex min-h-16 list-none items-center justify-between gap-4 py-3 text-lg font-semibold hover:text-brand [&::-webkit-details-marker]:hidden">
                    {f.q}<span aria-hidden="true" className="font-mono text-2xl font-normal transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="max-w-xl pb-6">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="diagnostico" className="scroll-mt-0 border-t border-line bg-lilac">
          <div className="wrap grid gap-10 py-16 md:py-24 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <h2 className="t-h2">Muéstranos tu Excel más enredado.</h2>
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
