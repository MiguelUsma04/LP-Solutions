"use client";
import { useRef, type ReactNode } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";

/** Inclina su contenido hacia el cursor. En pantallas táctiles queda quieto. */
export function Tilt({ children, className = "", max = 9 }: { children: ReactNode; className?: string; max?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const x = useMotionValue(0), y = useMotionValue(0);
  const o = { stiffness: 170, damping: 17 };
  const rotateX = useSpring(useTransform(y, (v) => -v * max), o);
  const rotateY = useSpring(useTransform(x, (v) => v * max), o);
  return (
    <div className={`[perspective:1100px] ${className}`} ref={ref}
      onPointerMove={(e) => {
        if (reduced || e.pointerType !== "mouse" || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        x.set(((e.clientX - r.left) / r.width) * 2 - 1);
        y.set(((e.clientY - r.top) / r.height) * 2 - 1);
      }}
      onPointerLeave={() => { x.set(0); y.set(0); }}>
      <motion.div className="h-full [transform-style:preserve-3d]" style={{ rotateX, rotateY }}>{children}</motion.div>
    </div>
  );
}
