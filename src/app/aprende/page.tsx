import { Session, Topics } from "@/components/Academy";
import { CellField } from "@/components/CellField";
import { PromptCompare } from "@/components/PromptCompare";
import { Reserve } from "@/components/Reserve";
import { Tilt } from "@/components/Tilt";
import { FaqJsonLd, FaqList, Footer, Header, JsonLd, Testimonials } from "@/components/ui";
import { academyFaqs, coaching, site } from "@/config/site";
import { pageMeta } from "@/lib/meta";
import { usd } from "@/lib/utils";

export const metadata = pageMeta("/aprende", "LP Academy | Clases 1 a 1 de IA para tu trabajo", `Aprende a usar la inteligencia artificial para adelantar correos, informes, propuestas y clases. Primera clase individual de ${coaching.firstMinutes} minutos por ${usd(coaching.price)}. Desde cero.`, "aprende");

const takeaways = [
  "Algo tuyo, trabajado en la clase: un correo, un informe, una propuesta.",
  "Tus instrucciones por escrito, para volver a usarlas.",
  "Una forma simple de revisar lo que responde la IA.",
];

const forYou = [
  { t: "Tienes un empleo", d: "y se te va el día en correos, informes o reuniones.", c: "bg-sun" },
  { t: "Trabajas por tu cuenta", d: "y haces de todo: vender, cotizar y responder.", c: "bg-[#ff9d88]" },
  { t: "Eres docente", d: "y preparas clases, guías o evaluaciones en tu tiempo libre.", c: "bg-[#9fd0ff]" },
  { t: "Empiezas desde cero", d: "y quieres que alguien te explique con calma, a cualquier edad.", c: "bg-[#c9ee7d]" },
];
const reasons = [
  { t: "1 a 1", d: "Avanzas a tu ritmo y preguntas todo lo que necesites." },
  { t: "Con tu propio caso", d: "Trabajamos en el correo, el informe o la propuesta que tienes pendiente." },
  { t: "Sales con algo terminado", d: "Y con tus instrucciones guardadas para repetirlo." },
];

export default function Aprende() {
  return (
    <>
      <Header cta={{ href: "#reservar", label: "Reservar mi clase" }} />
      <main id="contenido">
        <section className="overflow-x-clip bg-[radial-gradient(60rem_38rem_at_80%_10%,#5a27c4_0%,#33205f_40%,transparent_74%)]">
          <div className="wrap pb-16 pt-28 md:pb-24 md:pt-40">
            <p className="mb-4 text-lg font-semibold text-violet">LP Academy</p>
            <h1 className="font-display leading-[0.92]">
              <span className="slim squeeze block text-[clamp(3.2rem,10vw,9rem)]">Aprende a usar la IA</span>{" "}
              <span className="wide expand mt-2 block text-[clamp(1.75rem,4.3vw,4.2rem)] text-violet">para adelantar tu trabajo.</span>
            </h1>
            <div className="mt-8 flex flex-col items-start gap-7 md:flex-row md:items-center md:gap-12">
              <p className="max-w-xl text-lg md:text-xl">Correos, informes, propuestas y clases en menos vueltas. Te enseñamos 1 a 1, en vivo y desde cero.</p>
              <a href="#reservar" className="btn shrink-0">Reservar mi clase</a>
            </div>
          </div>
        </section>

        <section>
          <div className="wrap py-14 md:py-20">
            <h2 className="t-h2"><span className="slim block">La diferencia está</span>{" "}<span className="wide block">en cómo lo pides.</span></h2>
            <p className="mb-9 mt-5 max-w-xl text-lg">Elige un ejemplo y cambia de instrucción vaga a clara.</p>
            <PromptCompare />
          </div>
        </section>

        <section className="wrap pt-6 md:pt-12">
          <h2 className="t-h2"><span className="wide block">Es para ti si…</span></h2>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {forYou.map((x) => (
              <li key={x.t} className={`flex min-h-44 flex-col justify-end rounded-2xl p-6 text-[#1d1b24] shadow-[0_30px_50px_-25px_rgb(0_0_0/0.9)] lg:min-h-60 ${x.c}`}>
                <h3 className="text-[1.75rem]">{x.t}</h3><p className="mt-2 text-lg leading-snug">{x.d}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="wrap py-16 md:py-24">
          <h2 className="t-h2"><span className="slim block">¿Qué quieres</span>{" "}<span className="wide block">resolver primero?</span></h2>
          <Topics />
          <p className="mt-8 max-w-2xl text-soft">Te enseñamos a usar la IA. No reemplaza a un nutricionista, un médico ni un asesor financiero.</p>
        </section>

        <section className="wrap pb-20 md:pb-32">
          <h2 className="t-h2"><span className="slim block">Así se van</span>{" "}<span className="wide block">tus primeros {coaching.firstMinutes} minutos.</span></h2>
          <Session />
        </section>

        <section className="wrap grid gap-10 pb-20 md:pb-32 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="t-h2"><span className="slim block">¿Por qué pagar</span>{" "}<span className="wide block">si hay videos gratis?</span></h2>
            <p className="mt-5 max-w-md text-lg">Los videos sirven para conocer una herramienta. En la clase la usas con algo tuyo.</p>
          </div>
          <ul className="border-t border-line">
            {reasons.map((x) => (
              <li key={x.t} className="grid gap-2 border-b border-line py-6 md:grid-cols-[0.8fr_1fr] md:gap-8"><h3 className="text-2xl [word-spacing:0.12em] md:text-3xl">{x.t}</h3><p className="text-lg text-soft">{x.d}</p></li>
            ))}
          </ul>
        </section>

        <section id="reservar" className="on-dark px-3 md:px-6">
          <div className="panel-violet mx-auto grid max-w-[92rem] gap-12 px-5 py-14 text-white md:px-12 md:py-20 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-16 lg:px-20">
            <div>
              <h2 className="t-h2"><span className="slim block">Clase individual</span>{" "}<span className="wide block">en línea</span></h2>
              <p className="wide mt-6 font-display text-[clamp(5rem,14vw,12rem)] leading-none text-sun [text-shadow:0_0.04em_0_#2f0d7c]"><span className="text-[0.25em] tracking-normal">USD </span>{coaching.price}</p>
              <p className="mt-3 text-lg">Tu primera clase dura {coaching.firstMinutes} minutos. Las siguientes, {coaching.minutes}, al mismo precio.</p>
              <p className="mt-8 w-fit rounded-2xl bg-[#1d0a4d]/55 p-5 text-lg shadow-[inset_0_1px_0_rgb(255_255_255/0.18)]">¿Quieres seguir? <b className="mt-1 block font-display text-2xl font-extrabold">{coaching.pack.sessions} clases en un mes por {usd(coaching.pack.price)}</b><span className="mt-1 block text-base">La primera de {coaching.firstMinutes} minutos y las demás de {coaching.minutes}.</span></p>
            </div>
            <Tilt max={8}>
              <div className="ticket light rotate-2 bg-[#fdfcff] p-7 md:p-10">
                <p className="font-display text-3xl font-extrabold leading-none">Lo que te llevas</p>
                <ul className="mt-6 grid gap-4 text-lg">
                  {takeaways.map((x) => <li key={x} className="flex gap-3"><span aria-hidden="true" className="grid size-7 shrink-0 place-items-center rounded-lg bg-brand font-bold text-white">✓</span>{x}</li>)}
                </ul>
                <div className="mt-9 border-t-2 border-dashed border-[#c5bbdc] pt-9"><Reserve /></div>
              </div>
            </Tilt>
          </div>
        </section>

        <section className="wrap grid gap-8 pt-20 md:pt-32 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <h2 className="t-h2"><span className="slim block">Antes de</span>{" "}<span className="wide block">reservar</span></h2>
          <FaqList items={academyFaqs} />
        </section>

        <section className="wrap py-20 md:py-32">
          <div className="panel relative isolate flex min-h-[27rem] flex-col justify-between overflow-hidden p-7 md:min-h-[32rem] md:p-14">
            <CellField className="absolute inset-0 -z-10" />
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-b from-sheet via-sheet/60 via-45% to-transparent to-80%" />
            <div>
              <h2 className="t-h2"><span className="slim block">¿Nunca has usado la IA?</span>{" "}<span className="wide block text-violet">Empieza aquí.</span></h2>
              <p className="mt-5 max-w-xl text-lg md:text-xl">Trae una sola cosa que quieras organizar. Del resto nos ocupamos en la clase, paso a paso.</p>
              <a href="#reservar" className="btn mt-7">Reservar mi clase</a>
            </div>
          </div>
        </section>
        <Testimonials />
      </main>
      <Footer current="/aprende" />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", name: "Clase individual de inteligencia artificial", provider: { "@type": "Organization", name: site.name }, offers: [
        { "@type": "Offer", price: coaching.price, priceCurrency: "USD", description: `Primera clase en línea de ${coaching.firstMinutes} minutos; las siguientes, de ${coaching.minutes}` },
        { "@type": "Offer", price: coaching.pack.price, priceCurrency: "USD", description: `${coaching.pack.sessions} clases en un mes` },
      ] }} />
      <FaqJsonLd items={academyFaqs} />
    </>
  );
}
