import Link from "next/link";
import { CellField } from "@/components/CellField";
import { Tilt } from "@/components/Tilt";
import { Footer, Header, JsonLd } from "@/components/ui";
import { coaching, plans, site, siteUrl } from "@/config/site";
import { pageMeta } from "@/lib/meta";
import { usd } from "@/lib/utils";

export const metadata = pageMeta("/", "Learn With Prompts | Automatización e IA para tu negocio", "Automatizamos los procesos que hoy te quitan horas y te enseñamos a usar la IA sin enredos. Para negocios y personas de Latinoamérica.", "inicio");

export default function Home() {
  return (
    <>
      <Header />
      <main id="contenido">
        <section className="relative isolate flex min-h-[max(41rem,100svh)] flex-col overflow-hidden bg-[radial-gradient(60rem_40rem_at_72%_78%,#4a22a3_0%,#2a1c4d_42%,transparent_75%)]">
          <CellField className="absolute inset-0 -z-10 max-lg:top-[38%]" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-b from-paper from-25% via-paper/60 via-45% to-transparent to-70% lg:bg-linear-to-r lg:from-paper lg:from-10% lg:via-paper/50 lg:via-45% lg:to-70%" />
          <div className="wrap pt-28 lg:my-auto lg:pt-24">
            <h1 className="font-display leading-[0.9] [text-shadow:0_2px_28px_rgb(16_12_28/0.75)]">
              <span className="slim squeeze block text-[clamp(3.1rem,9.2vw,8.5rem)]">Menos trabajo repetitivo.</span>{" "}
              <span className="wide expand mt-2 block text-[clamp(1.85rem,7.4vw,7rem)] text-violet">Más negocio.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg md:text-xl">Automatizamos los procesos que hoy te quitan horas y te enseñamos a usar la IA sin enredos.</p>
            <div className="mt-8 flex flex-col items-start gap-x-7 gap-y-2 sm:flex-row sm:items-center">
              <Link href="/empresas" className="btn">Tengo un negocio</Link>
              <Link href="/aprende" className="link">Quiero aprender</Link>
            </div>
          </div>
        </section>

        <section className="wrap py-20 md:py-32">
          <h2 className="t-h2"><span className="slim block">Dos formas de</span>{" "}<span className="wide block">recuperar tu tiempo.</span></h2>
          <div className="mt-12 grid gap-6 md:mt-16 lg:grid-cols-[1.45fr_1fr] lg:gap-8">
            <Tilt max={5}>
              <Link href="/empresas" className="panel-violet on-dark group flex h-full flex-col gap-10 overflow-hidden p-7 text-white md:p-11">
                <span className="flex h-44 items-end gap-2 md:h-60 md:gap-3" aria-hidden="true">
                  {[26, 44, 35, 58, 49, 72, 64, 100].map((h, i) => (
                    <span key={i} className={`flex-1 origin-bottom rounded-t-lg transition-transform duration-500 group-hover:scale-y-100 ${i === 7 ? "bg-sun" : "bg-linear-to-b from-white/70 to-white/15"} scale-y-[0.82]`} style={{ height: `${h}%`, transitionDelay: `${i * 35}ms` }} />
                  ))}
                </span>
                <span className="mt-auto block">
                  <span className="block text-lg font-semibold">LP Solutions</span>
                  <span className="wide mt-2 block font-display text-[clamp(1.75rem,3.7vw,3.4rem)] leading-none">Lo construimos por ti</span>
                  <span className="mt-4 block max-w-xl text-lg">Reportes automáticos, herramientas conectadas y sistemas pequeños para negocios que hoy dependen de Excel. Empiezas con un diagnóstico gratis de 30 minutos.</span>
                  <span className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3"><span className="btn btn-light">Ver soluciones</span><b className="font-display text-xl">Desde {usd(plans[0].price)}</b></span>
                </span>
              </Link>
            </Tilt>
            <Tilt max={6}>
              <Link href="/aprende" className="panel group flex h-full flex-col gap-10 p-7 md:p-9">
                <span className="grid content-start gap-3 text-lg md:h-60" aria-hidden="true">
                  <span className="w-fit max-w-[90%] -rotate-1 self-start rounded-2xl rounded-bl-sm bg-[#3a3648] px-5 py-3 transition-transform duration-500 group-hover:rotate-0">¿Cómo le pido esto a la IA?</span>
                  <span className="ml-auto w-fit max-w-[90%] rotate-1 rounded-2xl rounded-br-sm bg-linear-to-b from-[#8d55fb] to-[#6328da] px-5 py-3 font-medium text-white transition-transform duration-500 group-hover:rotate-0">Dile para quién es, qué quieres y qué evitar.</span>
                </span>
                <span className="mt-auto block">
                  <span className="block text-lg font-semibold text-violet">LP Academy</span>
                  <span className="slim mt-2 block font-display text-[clamp(2.4rem,4.4vw,4rem)] leading-[0.95]">Te enseñamos a hacerlo</span>
                  <span className="mt-4 block text-lg text-soft">Clases 1 a 1 en línea para organizar tu comida, tu tiempo o tu plata con IA. La primera dura {coaching.firstMinutes} minutos. No necesitas experiencia.</span>
                  <span className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2"><span className="link">Conocer las clases</span><b className="font-display text-xl">{usd(coaching.price)} por clase</b></span>
                </span>
              </Link>
            </Tilt>
          </div>
        </section>
      </main>
      <Footer current="/" />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "WebSite", name: site.name, url: siteUrl, inLanguage: "es" }} />
    </>
  );
}
