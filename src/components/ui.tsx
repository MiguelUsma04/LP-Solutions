import Link from "next/link";
import { site } from "@/config/site";

export function Logo({ name = site.name, className = "" }: { name?: string; className?: string }) {
  return (
    <span className={`picked inline-block whitespace-nowrap px-2 py-1 font-display font-extrabold leading-none ${className}`}>
      {name}
      <svg className="pointer" viewBox="0 0 100 100" aria-hidden="true">
        <path className="pointer-gap" d="M12 12L92 42L56 56L42 92Z" />
        <path className="pointer-fill" d="M12 12L92 42L56 56L42 92Z" />
      </svg>
    </span>
  );
}

export function Header({ cta }: { cta?: { href: string; label: string } }) {
  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <div className="wrap flex h-[4.25rem] items-center justify-between gap-3">
        <Link href="/" aria-label="Learn With Prompts, inicio" className="flex min-h-11 items-center">
          <Logo className="text-[0.64rem] min-[360px]:text-[0.76rem] min-[400px]:text-[0.9rem] sm:text-lg" />
        </Link>
        <nav aria-label="Principal" className="flex items-center gap-2.5 text-[0.82rem] font-medium min-[360px]:gap-3.5 min-[360px]:text-[0.9rem] sm:gap-7 sm:text-[0.95rem]">
          <Link className="flex min-h-11 items-center hover:text-violet" href="/empresas">Negocios</Link>
          <Link className="flex min-h-11 items-center hover:text-violet" href="/aprende">Aprende</Link>
          {cta && <a href={cta.href} className="btn !hidden !min-h-11 !py-2 md:!inline-flex">{cta.label}</a>}
        </nav>
      </div>
    </header>
  );
}

const tabs = [
  { href: "/", label: "Inicio" },
  { href: "/empresas", label: "LP Solutions" },
  { href: "/aprende", label: "LP Academy" },
  { href: "/privacidad", label: "Privacidad" },
];

/** El pie funciona como las pestañas de un libro de cálculo. */
export function Footer({ current, pad = false }: { current: string; pad?: boolean }) {
  return (
    <footer className={`on-dark bg-night text-white ${pad ? "pb-24 lg:pb-0" : ""}`}>
      <div className="wrap flex flex-col gap-6 py-12 md:flex-row md:items-end md:justify-between">
        <div>
          <Logo className="text-xl" />
          <p className="mt-5 max-w-sm text-white/80">Automatizaciones para negocios y clases 1 a 1 de IA para personas, en español y de forma remota.</p>
        </div>
        <ul className="flex flex-wrap gap-x-6 font-medium">
          {site.email && <li><a className="link" href={`mailto:${site.email}`}>{site.email}</a></li>}
          {site.instagram && <li><a className="link" href={`https://instagram.com/${site.instagram}`}>Instagram</a></li>}
        </ul>
      </div>
      <nav aria-label="Páginas" className="border-t border-white/20">
        <ul className="wrap grid grid-cols-2 sm:flex">
          {tabs.map((t) => (
            <li key={t.href}>
              <Link href={t.href} aria-current={t.href === current ? "page" : undefined}
                className={`flex min-h-12 items-center border-r border-white/20 px-5 text-[0.95rem] ${t.href === current ? "border-b-[3px] border-b-violet bg-white/10 font-semibold" : "text-white/80 hover:bg-white/10 hover:text-white"}`}>
                {t.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </footer>
  );
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
