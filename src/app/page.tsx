import Link from "next/link";
import { Footer, Header } from "@/components/ui";
import { coaching, plans } from "@/config/site";
import { pageMeta } from "@/lib/meta";
import { usd } from "@/lib/utils";

export const metadata = pageMeta("/", "Learn With Prompts | Automatización e IA para tu negocio", "Automatizamos los procesos que hoy te quitan horas y te enseñamos a usar la IA sin enredos. Para negocios y personas de Latinoamérica.", "inicio");

export default function Home() {
  return (
    <>
      <Header />
      <main id="contenido">
        <section className="wrap grid gap-6 pb-10 pt-10 md:pt-16 lg:grid-cols-[1.5fr_1fr] lg:items-end lg:gap-16">
          <h1 className="t-hero">Menos trabajo repetitivo. Más negocio.</h1>
          <p className="max-w-lg text-lg text-soft md:text-xl">Automatizamos los procesos que hoy te quitan horas y te enseñamos a usar la IA sin enredos.</p>
        </section>

        <section aria-label="Elige tu camino" className="border-y border-line">
          <div className="grid lg:grid-cols-[1.7fr_1fr]">
            <Link href="/empresas" className="on-dark group relative flex min-h-72 flex-col justify-between gap-8 overflow-hidden bg-brand p-6 text-white transition-colors hover:bg-deep md:min-h-[27rem] md:p-10 lg:pl-[max(2.5rem,calc((100vw-80rem)/2+2.5rem))]">
              <span aria-hidden="true" className="absolute right-0 top-0 hidden grid-cols-5 sm:grid opacity-90">
                {[0, 1, 0, 0, 1, 0, 0, 1, 0, 1].map((on, i) => (
                  <span key={i} className={`size-12 border-b border-l border-white/25 transition-transform duration-500 md:size-20 ${on ? "bg-white/20 group-hover:translate-y-full" : ""}`} style={{ transitionDelay: `${(i % 5) * 45}ms` }} />
                ))}
              </span>
              <span className="relative text-lg font-medium">LP Solutions</span>
              <span className="relative">
                <span className="block font-display text-[clamp(2.4rem,5.5vw,4.75rem)] font-bold leading-none tracking-tight">Tengo un negocio</span>
                <span className="mt-4 block max-w-md text-lg">Convierte tus hojas de cálculo y tareas manuales en paneles y reportes que trabajan por ti.</span>
                <span className="btn btn-light mt-7">Ver soluciones para negocios</span>
              </span>
            </Link>
            <Link href="/aprende" className="on-dark group flex min-h-64 flex-col justify-between gap-10 bg-graphite p-6 text-white transition-colors hover:bg-[#3a3a42] md:p-10">
              <span className="text-lg font-medium">LP Academy</span>
              <span>
                <span className="block font-display text-[clamp(2.1rem,3.6vw,3.25rem)] font-bold leading-none tracking-tight">Quiero aprender</span>
                <span className="mt-4 block max-w-sm text-lg">Asesorías personales para usar la IA en tus propias tareas.</span>
                <span className="link mt-5 group-hover:decoration-[3px]">Conocer las asesorías</span>
              </span>
            </Link>
          </div>
        </section>

        <section className="wrap py-16 md:py-24">
          <h2 className="t-h2 max-w-3xl">Dos formas de recuperar tu tiempo.</h2>
          <div className="mt-10 border-t border-ink/60 md:mt-14">
            <div className="grid gap-4 border-b border-line py-8 md:grid-cols-[1fr_1.6fr_auto] md:gap-10">
              <h3 className="text-2xl">Lo construimos por ti</h3>
              <p className="max-w-xl text-soft">Reportes automáticos, herramientas conectadas y sistemas pequeños para negocios que hoy dependen de Excel. Empiezas con un diagnóstico gratis de 30 minutos.</p>
              <p className="font-mono font-medium">Desde {usd(plans[0].price)}</p>
            </div>
            <div className="grid gap-4 border-b border-line py-8 md:grid-cols-[1fr_1.6fr_auto] md:gap-10">
              <h3 className="text-2xl">Te enseñamos a hacerlo</h3>
              <p className="max-w-xl text-soft">Una sesión individual en línea de {coaching.minutes} minutos, a tu ritmo y con ejemplos de tu día a día. No necesitas experiencia.</p>
              <p className="font-mono font-medium">{usd(coaching.price)} por sesión</p>
            </div>
          </div>
        </section>
      </main>
      <Footer current="/" />
    </>
  );
}
