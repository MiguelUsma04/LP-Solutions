"use client";

import { useId, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { usd } from "@/lib/utils";

const snap = { type: "spring", stiffness: 420, damping: 32 } as const;

function Inventory() {
  const [items, setItems] = useState([
    { name: "Arroz 5 kg", stock: 14, min: 10 },
    { name: "Aceite 1 L", stock: 7, min: 6 },
    { name: "Café 500 g", stock: 4, min: 5 },
    { name: "Azúcar 1 kg", stock: 22, min: 8 },
  ]);
  const move = (i: number, d: number) =>
    setItems((s) => s.map((x, j) => (j === i ? { ...x, stock: Math.max(0, x.stock + d) } : x)));
  const low = items.filter((x) => x.stock < x.min);
  return (
    <div>
      <p className="border-b border-line p-4 md:px-6" aria-live="polite">
        {low.length === 0 ? "Todo en orden. Nada por pedir." : (
          <><span className="mr-2 rounded-md bg-coral px-2 py-1 font-semibold">Por pedir</span>{low.map((x) => x.name).join(", ")}</>
        )}
      </p>
      <ul>
        {items.map((x, i) => {
          const alert = x.stock < x.min;
          return (
            <li key={x.name} className={`grid grid-cols-[1fr_auto] items-center gap-x-4 border-b border-line px-4 py-3 transition-colors last:border-0 md:px-6 ${alert ? "bg-blush" : ""}`}>
              <span><b className="font-semibold">{x.name}</b><span className="block text-[0.95rem] text-soft">Avisar con menos de {x.min}</span></span>
              <span className="flex items-center gap-1">
                <button type="button" className="size-11 rounded-xl bg-white text-xl shadow-[0_0_0_1.5px_#cfc6e2,0_3px_0_#cfc6e2] hover:bg-lilac active:translate-y-0.5" aria-label={`Vender 1 de ${x.name}`} onClick={() => move(i, -1)}>−</button>
                <motion.span key={x.stock} initial={{ scale: 1.3 }} animate={{ scale: 1 }} transition={snap} className="w-12 text-center font-mono text-xl font-medium">{x.stock}</motion.span>
                <button type="button" className="size-11 rounded-xl bg-white text-xl shadow-[0_0_0_1.5px_#cfc6e2,0_3px_0_#cfc6e2] hover:bg-lilac active:translate-y-0.5" aria-label={`Recibir 1 de ${x.name}`} onClick={() => move(i, 1)}>+</button>
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

const days = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];
const amounts = [35, 60, 45, 80];
function Report() {
  const [sales, setSales] = useState([180, 240, 210, 320, 280, 150]);
  const clicks = useRef(0);
  const total = sales.reduce((a, b) => a + b, 0);
  const best = sales.indexOf(Math.max(...sales));
  const add = () => {
    const amount = amounts[clicks.current++ % amounts.length];
    setSales((s) => s.map((v, i) => (i === 5 ? v + amount : v)));
  };
  const top = Math.max(400, ...sales);
  return (
    <div className="p-4 md:p-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <p aria-live="polite"><span className="text-soft">Ventas de la semana</span><br /><b className="font-display text-5xl font-extrabold tracking-tight">{usd(total)}</b></p>
        <button type="button" className="btn btn-line" onClick={add}>Registrar una venta</button>
      </div>
      <div className="mt-6 grid h-44 grid-cols-6 items-end gap-2 border-b border-ink/60 md:gap-4">
        {sales.map((v, i) => (
          <div key={days[i]} className="relative h-full">
            <motion.div className={`absolute inset-0 origin-bottom rounded-t-lg ${i === best ? "bg-linear-to-b from-[#a675ff] to-brand" : "bg-[#d3c3f7]"}`} initial={false} animate={{ scaleY: v / top }} transition={snap} />
          </div>
        ))}
      </div>
      <div className="grid grid-cols-6 gap-2 pt-2 text-center md:gap-4">
        {sales.map((v, i) => <span key={i} className="text-[0.95rem]">{days[i]}<span className="block font-mono text-[0.8rem] text-soft">{v}</span></span>)}
      </div>
      <p className="mt-5">Mejor día: <b className="font-semibold">{["lunes", "martes", "miércoles", "jueves", "viernes", "sábado"][best]}</b>. El reporte se recalcula con cada venta.</p>
    </div>
  );
}

const stages = ["Nuevo", "Preparando", "Entregado"];
function Orders() {
  const id = useId();
  const next = useRef(3);
  const [orders, setOrders] = useState([
    { id: 2, client: "Tienda El Sol", what: "12 × Arroz 5 kg", stage: 0 },
    { id: 1, client: "Minimarket Lucía", what: "6 × Café 500 g", stage: 1 },
  ]);
  const add = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    setOrders((s) => [{ id: next.current++, client: "Cliente de ejemplo", what: `${d.get("qty")} × ${d.get("item")}`, stage: 0 }, ...s].slice(0, 5));
  };
  const advance = (n: number) => setOrders((s) => s.map((o) => (o.id === n ? { ...o, stage: Math.min(2, o.stage + 1) } : o)));
  return (
    <div className="grid lg:grid-cols-[15rem_1fr]">
      <form onSubmit={add} className="grid content-start gap-4 border-b border-line bg-paper p-4 md:p-6 lg:border-b-0 lg:border-r">
        <label className="grid gap-1 font-medium" htmlFor={`${id}i`}>Producto
          <select id={`${id}i`} name="item" className="field font-normal"><option>Aceite 1 L</option><option>Arroz 5 kg</option><option>Café 500 g</option></select>
        </label>
        <label className="grid gap-1 font-medium" htmlFor={`${id}q`}>Cantidad
          <input id={`${id}q`} name="qty" type="number" inputMode="numeric" min={1} max={999} defaultValue={8} required className="field font-normal" />
        </label>
        <button className="btn">Hacer pedido</button>
      </form>
      <ul className="min-h-[18rem]" aria-label="Pedidos recibidos">
        <AnimatePresence initial={false}>
          {orders.map((o) => (
            <motion.li key={o.id} layout initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={snap}
              className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-line bg-sheet px-4 py-3 md:px-6">
              <span><b className="font-semibold">{o.what}</b><span className="block text-[0.95rem] text-soft">{o.client}</span></span>
              {o.stage < 2 ? (
                <button type="button" onClick={() => advance(o.id)} aria-label={`Pedido ${o.what}: ${stages[o.stage]}. Pasar a ${stages[o.stage + 1]}`}
                  className={`min-h-11 rounded-xl px-4 font-medium hover:underline ${o.stage === 0 ? "bg-sun" : "bg-[#bfe0ff]"}`}>{stages[o.stage]} →</button>
              ) : <span className="flex min-h-11 items-center rounded-xl bg-lilac px-4 font-medium">{stages[2]}</span>}
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </div>
  );
}

const demos = [
  { tab: "Inventario", title: "Sabes qué pedir antes de que se agote.", text: "Prueba a vender unidades con el botón −. Cuando un producto baja de su mínimo, el panel te avisa.", View: Inventory },
  { tab: "Ventas", title: "El reporte ya está hecho cuando lo abres.", text: "Registra una venta y mira cómo cambian el total y la gráfica, sin copiar ni pegar nada.", View: Report },
  { tab: "Pedidos", title: "Cada pedido llega a un solo lugar.", text: "Haz un pedido de prueba y toca su estado para avanzarlo hasta la entrega.", View: Orders },
];

export function Examples() {
  const [on, setOn] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const reduced = useReducedMotion();
  const keys = (e: KeyboardEvent) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    const n = (on + d + demos.length) % demos.length;
    setOn(n);
    refs.current[n]?.focus();
  };
  const { title, text, View } = demos[on];
  return (
    <section className="overflow-x-clip">
      <div className="wrap grid gap-10 py-20 md:py-32 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-16">
        <div>
          <h2 className="t-h2"><span className="slim block">Úsalo antes</span>{" "}<span className="wide block">de pedirlo.</span></h2>
          <div className="mt-8 lg:min-h-48">
            <h3 className="text-3xl">{title}</h3>
            <p className="mt-3 max-w-md text-soft">{text}</p>
          </div>
        </div>
        <div className="lg:[perspective:1600px]"><div className="lg:origin-left lg:transition-transform lg:duration-700 lg:[transform:rotateY(-7deg)_rotateX(2deg)] lg:focus-within:[transform:none] lg:hover:[transform:none]">
          <div role="tablist" aria-label="Ejemplos" onKeyDown={keys} className="flex px-4">
            {demos.map((d, i) => (
              <button key={d.tab} ref={(el) => { refs.current[i] = el; }} role="tab" id={`tab-${i}`} aria-selected={i === on} aria-controls="demo" tabIndex={i === on ? 0 : -1} onClick={() => setOn(i)}
                className={`min-h-14 flex-1 rounded-t-2xl px-2 font-semibold transition-colors sm:flex-none sm:px-8 ${i === on ? "bg-[#fdfcff] text-[#6a2fe0]" : "text-soft hover:text-ink"}`}>
                {d.tab}
              </button>
            ))}
          </div>
          <div className="light panel-light overflow-hidden">
            <p className="border-b border-line bg-paper px-4 py-3 text-[0.95rem] text-soft md:px-6">Ejemplo ilustrativo con datos ficticios</p>
            <div id="demo" role="tabpanel" aria-labelledby={`tab-${on}`} className="lg:min-h-[23rem]">
              <motion.div key={on} initial={reduced ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={snap}><View /></motion.div>
            </div>
          </div>
        </div></div>
      </div>
    </section>
  );
}
