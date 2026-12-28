"use client";

import { useEffect, useRef } from "react";

/**
 * Campo 3D de celdas: caen en desorden, encajan en la hoja y suben como barras
 * cerca del cursor. La librería se carga después del contenido.
 */
export function CellField({ className = "" }: { className?: string }) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let dead = false;
    let cleanup = () => {};

    const boot = async () => {
      const T = await import("three");
      if (dead) return;
      let renderer: InstanceType<typeof T.WebGLRenderer>;
      try { renderer = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" }); }
      catch { return; } // Sin WebGL queda el fondo con luz morada.

      const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
      const small = el.clientWidth < 700;
      const cols = small ? 17 : 34, rows = small ? 20 : 22, count = cols * rows, gap = 1.12;
      renderer.setPixelRatio(Math.min(devicePixelRatio, small ? 1.5 : 1.75));
      el.append(renderer.domElement);
      renderer.domElement.className = "block size-full";

      const scene = new T.Scene();
      scene.fog = new T.Fog(0x17161d, small ? 17 : 19, small ? 34 : 39);
      const camera = new T.PerspectiveCamera(38, 1, 0.1, 80);
      scene.add(new T.HemisphereLight(0xd9c8ff, 0x1a1626, 1.5));
      const sun = new T.DirectionalLight(0xffffff, 2.4);
      sun.position.set(-7, 14, 6);
      const glow = new T.PointLight(0xa06bff, 160, 26);
      scene.add(sun, glow);

      const geometry = new T.BoxGeometry(1, 1, 1);
      geometry.translate(0, 0.5, 0);
      const material = new T.MeshStandardMaterial({ roughness: 0.36, metalness: 0.08 });
      const mesh = new T.InstancedMesh(geometry, material, count);
      mesh.frustumCulled = false;
      scene.add(mesh);

      const seed = (i: number, k: number) => { const n = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return n - Math.floor(n); };
      const cells = Array.from({ length: count }, (_, i) => ({
        x: ((i % cols) - (cols - 1) / 2) * gap,
        z: (Math.floor(i / cols) - (rows - 1) / 2) * gap,
        a: seed(i, 1), b: seed(i, 2), c: seed(i, 3),
        // Unas pocas celdas empiezan como "errores" y se corrigen al pasar el cursor.
        wrong: seed(i, 4) > 0.955, fixed: 0, h: 0.2,
      }));

      const low = new T.Color(0x34303f), mid = new T.Color(0x7b3ff2), high = new T.Color(0xe2d4ff);
      const bad = new T.Color(0xff6a4d), warn = new T.Color(0xffd75e), color = new T.Color();
      const dummy = new T.Object3D();
      const target = new T.Vector2(4, 1), at = new T.Vector2(4, 1);
      const ray = new T.Raycaster(), plane = new T.Plane(new T.Vector3(0, 1, 0), 0), hit = new T.Vector3(), mouse = new T.Vector2();
      let last = -9e9;

      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        if (e.clientY > r.bottom || e.clientY < r.top) return;
        mouse.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
        ray.setFromCamera(mouse, camera);
        if (ray.ray.intersectPlane(plane, hit)) { target.set(hit.x, hit.z); last = performance.now(); }
      };

      const draw = (now: number, t: number, intro: number) => {
        if (now - last > 2200) target.set(Math.sin(t * 0.42) * (small ? 5 : 6) + (small ? 0 : 7), Math.cos(t * 0.31) * 3 + (small ? 0 : 3));
        at.lerp(target, still ? 1 : 0.07);
        glow.position.set(at.x, 6, at.y);
        cells.forEach((c, i) => {
          const d2 = (c.x - at.x) ** 2 + (c.z - at.y) ** 2;
          const near = Math.exp(-d2 / 11);
          const wave = (Math.sin(c.x * 0.42 + t * 0.7) + Math.cos(c.z * 0.5 - t * 0.55)) * 0.24 + 0.55;
          const goal = 0.18 + wave * 0.75 + near * (2.4 + c.a * 2.3);
          c.h += (goal - c.h) * (still ? 1 : 0.13);
          if (c.wrong && near > 0.45 && intro >= 1) c.fixed = Math.min(1, c.fixed + 0.05);
          const raw = Math.min(1, Math.max(0, (intro * 1.7 - c.a * 0.7)));
          const k = 1 - (1 - raw) ** 3, out = 1 - k;
          dummy.position.set(c.x + (c.b - 0.5) * 9 * out, 9 * out * (0.5 + c.c), c.z + (c.c - 0.5) * 9 * out);
          dummy.rotation.set((c.b - 0.5) * 5 * out, (c.a - 0.5) * 5 * out, (c.c - 0.5) * 5 * out);
          dummy.scale.set(0.98, Math.max(0.05, c.h), 0.98);
          dummy.updateMatrix();
          mesh.setMatrixAt(i, dummy.matrix);
          const s = Math.min(1, c.h / 4.6);
          color.copy(low).lerp(mid, Math.min(1, s * 2.3)).lerp(high, Math.max(0, s * 2.1 - 1.05));
          if (c.wrong) color.lerp(c.b > 0.5 ? bad : warn, 1 - c.fixed);
          mesh.setColorAt(i, color);
        });
        mesh.instanceMatrix.needsUpdate = true;
        if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
        renderer.render(scene, camera);
      };

      let start = 0, seen = true;
      const size = () => {
        const w = el.clientWidth, h = el.clientHeight;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.position.set(small ? 0 : -5, small ? 15 : 12.5, small ? 17 : 17.5);
        camera.lookAt(small ? 0 : -1.5, small ? 1 : 2.4, small ? -1 : -1);
        camera.updateProjectionMatrix();
        if (still) draw(0, 2, 1);
      };
      const frame = (now: number) => {
        start ||= now;
        const t = (now - start) / 1000;
        draw(now, t, Math.min(1, t / 2.3));
      };
      const run = () => renderer.setAnimationLoop(!still && seen ? frame : null);
      const ro = new ResizeObserver(size);
      const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; run(); });
      ro.observe(el); io.observe(el);
      window.addEventListener("pointermove", move, { passive: true });
      size(); run();

      cleanup = () => {
        ro.disconnect(); io.disconnect();
        window.removeEventListener("pointermove", move);
        renderer.setAnimationLoop(null);
        mesh.dispose(); geometry.dispose(); material.dispose(); renderer.dispose();
        renderer.domElement.remove();
      };
    };

    const id = window.setTimeout(boot, 250);
    return () => { dead = true; clearTimeout(id); cleanup(); };
  }, []);

  return <div ref={host} aria-hidden="true" className={className} />;
}
