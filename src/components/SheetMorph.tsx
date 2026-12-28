"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import {
  animate, cubicBezier, motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform,
  type MotionValue,
} from "motion/react";

const COLS = 6;
const ROWS = 11;
const ease = cubicBezier(0.65, 0, 0.12, 1);
const clamp = (n: number) => Math.min(1, Math.max(0, n));

type Pos = [col: number, row: number];
type Cell = {
  id: string;
  w: number;
  from: Pos;
  to: Pos;
  before: string;
  after?: string;
  fill?: string;
  look: "name" | "qty" | "ok" | "low" | "bar" | "kpi" | "copy" | "junk";
  scale?: [number, number];
};

const YEL = "#ffd75e", PINK = "#ff9d88", BLUE = "#9fd0ff", LIME = "#c9ee7d";

const cells: Cell[] = [
  // Notas sueltas: desaparecen
  { id: "j1", w: 2, from: [0, 0], to: [0, 1], before: "PRODUCTO", look: "junk", fill: YEL },
  { id: "j2", w: 1, from: [2, 0], to: [2, 1], before: "cant", look: "junk", fill: YEL },
  { id: "j3", w: 1, from: [3, 0], to: [3, 1], before: "cant2", look: "junk" },
  { id: "j4", w: 2, from: [4, 0], to: [4, 1], before: "ojo revisar", look: "junk", fill: PINK },
  { id: "j5", w: 2, from: [2, 5], to: [2, 6], before: "NO BORRAR!!", look: "junk", fill: YEL },
  // Filas duplicadas: se funden con la original
  { id: "d1", w: 2, from: [0, 2], to: [0, 8], before: "arroz 5kg", look: "copy" },
  { id: "d2", w: 2, from: [1, 7], to: [0, 7], before: "Cafe 500", look: "copy", fill: LIME },
  { id: "d3", w: 2, from: [1, 9], to: [0, 10], before: "harina 1 k", look: "copy" },
  // Productos
  { id: "n1", w: 2, from: [0, 4], to: [0, 6], before: "ACEITE 1L", after: "Aceite 1 L", look: "name", fill: BLUE },
  { id: "n2", w: 2, from: [0, 6], to: [0, 7], before: "café 500g", after: "Café 500 g", look: "name" },
  { id: "n3", w: 2, from: [0, 1], to: [0, 8], before: "Arroz x5", after: "Arroz 5 kg", look: "name", fill: LIME },
  { id: "n4", w: 2, from: [4, 5], to: [0, 9], before: "azucar", after: "Azúcar 1 kg", look: "name" },
  { id: "n5", w: 2, from: [3, 8], to: [0, 10], before: "Harina", after: "Harina 1 kg", look: "name", fill: PINK },
  // Existencias
  { id: "q1", w: 1, from: [2, 4], to: [2.35, 6], before: "#¡REF!", after: "4", look: "qty", fill: PINK },
  { id: "q2", w: 1, from: [4, 7], to: [2.35, 7], before: "#¡REF!", after: "6", look: "qty", fill: PINK },
  { id: "q3", w: 1, from: [2, 1], to: [2.35, 8], before: "48??", after: "48", look: "qty" },
  { id: "q4", w: 1, from: [2, 6], to: [2.35, 9], before: "31", after: "31", look: "qty", fill: YEL },
  { id: "q5", w: 1, from: [0, 9], to: [2.35, 10], before: "22", after: "22", look: "qty" },
  // Estados
  { id: "s1", w: 2, from: [3, 3], to: [4, 6], before: "#¡REF!", after: "Por agotarse", look: "low", fill: PINK },
  { id: "s2", w: 2, from: [4, 6], to: [4, 7], before: "pedir???", after: "Por agotarse", look: "low", fill: YEL },
  { id: "s3", w: 2, from: [4, 1], to: [4, 8], before: "ok creo", after: "En orden", look: "ok" },
  { id: "s4", w: 2, from: [0, 8], to: [4, 9], before: "ver hoja 2", after: "En orden", look: "ok", fill: BLUE },
  { id: "s5", w: 2, from: [2, 10], to: [4, 10], before: "ok", after: "En orden", look: "ok" },
  // Indicadores
  { id: "k1", w: 2, from: [1, 3], to: [4, 1], before: "ventas??", after: "USD 1.240", look: "kpi", fill: BLUE },
  { id: "k2", w: 2, from: [3, 9], to: [4, 3.35], before: "#¡VALOR!", after: "2 productos", look: "kpi", fill: PINK },
  // Celdas de color: se vuelven las barras del gráfico
  ...([[3, 1], [2, 2], [0, 3], [5, 4], [3, 6], [5, 7], [5, 9]] as Pos[]).map((from, i): Cell => ({
    id: `b${i}`, w: 1, from, to: [0.12 + i * 0.52, 3.4], before: "", look: "bar",
    fill: [YEL, LIME, PINK, YEL, BLUE, LIME, YEL][i],
    scale: [0.36, [1.1, 1.5, 1.3, 1.9, 1.7, 2.5, 2.1][i]],
  })),
];

function Piece({ cell, i, p }: { cell: Cell; i: number; p: MotionValue<number> }) {
  const delay = ((i * 7) % cells.length) / cells.length * 0.38;
  const t = useTransform(p, (v) => ease(clamp((v - delay) / 0.62)));
  const turn = ((i % 5) - 2) * 3;
  const depth = ((i * 13) % 7) * 9;
  const lean = cell.look === "bar" ? 0 : (((i * 11) % 7) - 3) * 0.9;
  const [sx, sy] = cell.scale ?? [1, 1];

  const transform = useTransform(t, (k) => {
    const c = cell.from[0] + (cell.to[0] - cell.from[0]) * k;
    const r = cell.from[1] + (cell.to[1] - cell.from[1]) * k;
    const lift = Math.sin(Math.PI * k);
    const z = (1 - k) * depth + lift * 130 + k * (cell.look === "bar" ? 26 : cell.look === "kpi" ? 34 : 14);
    return `translate3d(${(c / cell.w) * 100}%, ${r * 100}%, ${z}px) rotate(${(1 - k) * lean + lift * turn * 3}deg) scale(${1 + (sx - 1) * k}, ${1 + (sy - 1) * k})`;
  });
  const whole = useTransform(t, (k) =>
    cell.look === "junk" ? clamp(1 - k * 1.8) : cell.look === "copy" ? clamp(1 - (k - 0.7) / 0.3) : 1);
  const before = useTransform(t, (k) => (cell.look === "copy" || cell.look === "junk" ? 1 : clamp(1 - (k - 0.45) / 0.2)));
  const after = useTransform(t, (k) => clamp((k - 0.5) / 0.25));

  const error = cell.before.startsWith("#");
  const afterClass = {
    name: "font-sans font-semibold",
    qty: "justify-end pr-[14%] font-mono font-medium",
    ok: "font-sans text-violet",
    low: "font-sans font-semibold",
    kpi: "font-display font-extrabold !text-[1.5em] tracking-tight !px-0",
    bar: "", copy: "", junk: "",
  }[cell.look];

  return (
    <motion.div
      className="absolute left-0 top-0 origin-bottom-left"
      style={{ width: `${(cell.w / COLS) * 100}%`, height: `${100 / ROWS}%`, transform, opacity: whole, zIndex: cell.look === "copy" ? 1 : 2 }}
    >
      <motion.span
        className={`absolute inset-0 flex items-center overflow-hidden whitespace-nowrap rounded-[0.35em] px-[0.6em] font-mono text-[#1d1b24] shadow-[0_0.5em_0.9em_-0.3em_rgb(0_0_0/0.6),inset_0_1px_0_rgb(255_255_255/0.6)] ${error ? "font-bold text-[#7d1a04]" : ""}`}
        style={{ opacity: before, background: cell.fill ?? "#fff" }}
      >
        {cell.before}
      </motion.span>
      {cell.look === "bar" && <motion.span className="absolute inset-0 rounded-t-[0.5em] bg-linear-to-b from-[#c9adff] to-brand" style={{ opacity: after }} />}
      {cell.after && (
        <motion.span className={`absolute inset-0 flex items-center whitespace-nowrap px-[0.7em] ${afterClass}`} style={{ opacity: after }}>
          {cell.look === "low" ? <span className="rounded-[0.4em] bg-coral px-[0.6em] py-[0.3em] text-[#1d1b24]">{cell.after}</span> : cell.after}
        </motion.span>
      )}
    </motion.div>
  );
}

const at = (c: number, r: number) => ({ left: `${(c / COLS) * 100}%`, top: `${(r / ROWS) * 100}%`, height: `${100 / ROWS}%` });

function Stage({ p }: { p: MotionValue<number> }) {
  const mess = useTransform(p, (v) => clamp(1 - (v - 0.25) / 0.35));
  const order = useTransform(p, (v) => clamp((v - 0.62) / 0.3));
  return (
    <div
      role="img"
      aria-label="Una hoja de Excel desordenada, con errores y filas repetidas, se convierte en un panel con ventas, existencias y alertas. Datos de ejemplo."
      className="panel text-ink [transform-style:preserve-3d] text-[clamp(0.62rem,2.75vw,0.95rem)] leading-none lg:text-[clamp(0.7rem,1.08vw,0.98rem)]"
    >
      <div aria-hidden="true" className="[transform-style:preserve-3d]">
        <div className="relative h-[2.9em] border-b border-line">
          <motion.span style={{ opacity: mess }} className="absolute inset-0 flex items-center truncate px-[1.2em] font-mono">
            inventario_FINAL_v7_este_si.xlsx
          </motion.span>
          <motion.span style={{ opacity: order }} className="absolute inset-0 flex items-center justify-between px-[1.2em] font-semibold">
            Inventario y ventas <span className="font-normal text-soft">Datos de ejemplo</span>
          </motion.span>
        </div>
        <div className="p-[1em] [transform-style:preserve-3d]">
          <div className="relative [transform-style:preserve-3d]" style={{ aspectRatio: "1.28" }}>
            <motion.div
              className="absolute inset-0 border-b border-r border-line"
              style={{
                opacity: mess,
                backgroundImage: "linear-gradient(to right, var(--color-line) 1px, transparent 1px), linear-gradient(to bottom, var(--color-line) 1px, transparent 1px)",
                backgroundSize: `${100 / COLS}% ${100 / ROWS}%`,
                backgroundRepeat: "repeat",
              }}
            />
            <motion.div className="absolute inset-0 text-soft" style={{ opacity: order }}>
              <span className="absolute flex items-center" style={at(0.12, 0)}>Ventas de la semana</span>
              <span className="absolute flex items-center" style={at(4, 0.2)}>Vendido</span>
              <span className="absolute flex items-center" style={at(4, 2.55)}>Por pedir</span>
              <span className="absolute flex items-center pl-[0.7em]" style={at(0, 5)}>Producto</span>
              <span className="absolute flex items-center" style={at(2.35, 5)}>Existencias</span>
              <span className="absolute flex items-center pl-[0.7em]" style={at(4, 5)}>Estado</span>
              <span className="absolute left-0 right-0 border-t border-violet/60" style={{ top: `${(4.4 / ROWS) * 100}%`, width: "62%" }} />
              {[6, 7, 8, 9, 10].map((r) => (
                <span key={r} className="absolute left-0 right-0 border-t border-line" style={{ top: `${(r / ROWS) * 100}%` }} />
              ))}
            </motion.div>
            {cells.map((c, i) => <Piece key={c.id} cell={c} i={i} p={p} />)}
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Computador: la transformación sigue el desplazamiento.
 * Celular: ocurre una vez cuando la hoja entra en pantalla, sin fijarla.
 */
const Progress = createContext<MotionValue<number> | null>(null);

/** Palabra enredada: sus letras se enderezan a la par que la hoja. */
export function Tangled({ children }: { children: string }) {
  const p = useContext(Progress)!;
  return (
    <span className="inline-block whitespace-nowrap">
      <span className="sr-only">{children}</span>
      <span aria-hidden="true">{[...children].map((ch, i) => <Letter key={i} ch={ch} i={i} p={p} />)}</span>
    </span>
  );
}
const knots = [[-9, 0.05], [11, -0.09], [-15, 0.1], [8, -0.05], [-7, 0.12], [16, -0.08], [-12, 0.06], [9, -0.1], [0, 0]];
function Letter({ ch, i, p }: { ch: string; i: number; p: MotionValue<number> }) {
  const [deg, y] = knots[i % knots.length];
  const transform = useTransform(p, (v) => { const k = 1 - ease(clamp((v - i * 0.04) / 0.55)); return `translateY(${y * k}em) rotate(${deg * k}deg)`; });
  return <motion.span className="inline-block" style={{ transform }}>{ch}</motion.span>;
}

export function MorphHero({ children }: { children: ReactNode }) {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const p = useMotionValue(0);
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.6 });
  const [replay, setReplay] = useState(false);
  const mx = useSpring(0, { stiffness: 90, damping: 18 }), my = useSpring(0, { stiffness: 90, damping: 18 });
  const pose = useTransform(() => {
    const k = 1 - p.get();
    return `rotateX(${6 * k + 3 - my.get() * 7}deg) rotateY(${-15 * k - 4 + mx.get() * 10}deg) rotateZ(${2.5 * k}deg)`;
  });

  useEffect(() => {
    if (reduced) { p.set(1); return; }
    const mq = window.matchMedia("(min-width: 1024px)");
    let stop = () => {};
    const setup = () => {
      stop();
      setReplay(false);
      if (mq.matches) {
        const sync = (v: number) => p.set(clamp((v - 0.04) / 0.8));
        sync(scrollYProgress.get());
        stop = smooth.on("change", sync);
        return;
      }
      p.set(0);
      let run: ReturnType<typeof animate> | undefined;
      const io = new IntersectionObserver(([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        run = animate(p, 1, { duration: 2.8, delay: 0.7, ease: "linear", onComplete: () => setReplay(true) });
      }, { threshold: 0.8 });
      if (stage.current) io.observe(stage.current);
      stop = () => { io.disconnect(); run?.stop(); };
    };
    setup();
    mq.addEventListener("change", setup);
    return () => { mq.removeEventListener("change", setup); stop(); };
  }, [reduced, p, smooth, scrollYProgress]);

  return (
    <Progress.Provider value={p}>
    <section ref={section} onPointerMove={(e) => {
      if (reduced || e.pointerType !== "mouse") return;
      mx.set((e.clientX / window.innerWidth) * 2 - 1); my.set((e.clientY / window.innerHeight) * 2 - 1);
    }} className={`relative overflow-x-clip bg-[radial-gradient(55rem_42rem_at_78%_24rem,#5a27c4_0%,#33205f_38%,transparent_72%)] ${reduced ? "" : "lg:h-[190vh]"}`}>
      <div className="lg:sticky lg:top-0 lg:flex lg:min-h-screen lg:items-center">
        <div className="wrap grid gap-10 pb-10 pt-28 lg:pb-8 lg:pt-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.02fr)] lg:items-center lg:gap-14">
          <div>{children}</div>
          <div ref={stage} className="mx-auto w-full lg:max-w-[calc((100vh-10rem)*1.2)]">
            <div className="[perspective:1300px]"><motion.div className="[transform-style:preserve-3d]" style={{ transform: pose }}><Stage p={p} /></motion.div></div>
            {replay && (
              <button type="button" className="link mt-6 text-[0.95rem]"
                onClick={() => { p.set(0); animate(p, 1, { duration: 2.8, delay: 0.5, ease: "linear" }); }}>
                Ver el cambio otra vez
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
    </Progress.Provider>
  );
}
