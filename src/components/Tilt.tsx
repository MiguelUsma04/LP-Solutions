"use client";
import { useRef, type ReactNode } from "react";

/** Inclina su contenido hacia el cursor. En pantallas táctiles queda quieto. */
export function Tilt({ children, className = "", max = 9 }: { children: ReactNode; className?: string; max?: number }) {
  const box = useRef<HTMLDivElement>(null);
  const set = (x: number, y: number) => { if (box.current) box.current.style.transform = x || y ? `rotateX(${-y * max}deg) rotateY(${x * max}deg)` : ""; };
  return (
    <div className={`[perspective:1100px] ${className}`}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const r = e.currentTarget.getBoundingClientRect();
        set(((e.clientX - r.left) / r.width) * 2 - 1, ((e.clientY - r.top) / r.height) * 2 - 1);
      }}
      onPointerLeave={() => set(0, 0)}>
      <div ref={box} className="h-full transition-transform duration-300 ease-out [transform-style:preserve-3d]">{children}</div>
    </div>
  );
}
