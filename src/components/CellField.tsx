"use client";

import { useEffect, useRef } from "react";

/**
 * Campo 3D de celdas en WebGL2, sin librerías: caen en desorden, encajan en la
 * hoja y suben como barras cerca del cursor. Todo se calcula en la tarjeta gráfica.
 */
const VERT = `#version 300 es
precision highp float;
layout(location=0) in vec3 p; layout(location=1) in vec3 n;
layout(location=2) in vec4 cell; layout(location=3) in vec2 more;
uniform mat4 vp; uniform vec3 eye; uniform vec2 at; uniform float t, intro; uniform vec2 fog;
out vec3 col; out float fade;
mat3 rot(vec3 a){ vec3 s=sin(a), c=cos(a);
  return mat3(1.,0.,0., 0.,c.x,s.x, 0.,-s.x,c.x)*mat3(c.y,0.,-s.y, 0.,1.,0., s.y,0.,c.y)*mat3(c.z,s.z,0., -s.z,c.z,0., 0.,0.,1.); }
void main(){
  vec2 xz=cell.xy; float a=cell.z, b=cell.w, c=more.x;
  vec2 d=xz-at; float near=exp(-dot(d,d)/11.);
  float wave=(sin(xz.x*.42+t*.7)+cos(xz.y*.5-t*.55))*.24+.55;
  float h=.18+wave*.75+near*(2.4+a*2.3);
  float o=pow(1.-clamp(intro*1.7-a*.7,0.,1.),3.);
  mat3 r=rot(vec3(b-.5,a-.5,c-.5)*5.*o);
  vec3 w=r*(p*vec3(.98,h,.98))+vec3(xz.x+(b-.5)*9.*o, 9.*o*(.5+c), xz.y+(c-.5)*9.*o);
  vec3 N=r*n;
  float s=min(1.,h/4.6);
  vec3 base=mix(vec3(.034,.029,.05),vec3(.2,.05,.89),min(1.,s*2.3));
  base=mix(base,vec3(.76,.66,1.),max(0.,s*2.1-1.05));
  base=mix(base,b>.5?vec3(1.,.14,.075):vec3(1.,.68,.11),more.y);
  vec3 L=vec3(at.x,6.,at.y)-w; float q=dot(L,L);
  float key=max(dot(N,normalize(vec3(-7.,14.,6.))),0.);
  float lamp=max(dot(N,normalize(L)),0.)*13./(q+5.);
  vec3 lit=base*(mix(vec3(.05,.04,.08),vec3(.5,.42,.68),N.y*.5+.5)+key*.62+vec3(.8,.55,1.)*lamp);
  vec3 H=normalize(normalize(L)+normalize(eye-w));
  lit+=vec3(.55,.35,1.)*pow(max(dot(N,H),0.),24.)*2.2/(q*.12+1.);
  col=pow(min(lit,1.),vec3(1./2.2));
  fade=1.-smoothstep(fog.x,fog.y,distance(eye,w));
  gl_Position=vp*vec4(w,1.);
}`;
const FRAG = `#version 300 es
precision mediump float; in vec3 col; in float fade; out vec4 o;
void main(){ o=vec4(col*fade,fade); }`;

type V3 = [number, number, number];
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const unit = (a: V3): V3 => { const l = Math.hypot(...a); return [a[0] / l, a[1] / l, a[2] / l]; };

function cube() {
  const out: number[] = [];
  const faces: [V3, V3, V3][] = [[[0, 1, 0], [0, 0, 1], [1, 0, 0]], [[1, 0, 0], [0, 1, 0], [0, 0, 1]], [[-1, 0, 0], [0, 0, 1], [0, 1, 0]], [[0, 0, 1], [1, 0, 0], [0, 1, 0]], [[0, 0, -1], [0, 1, 0], [1, 0, 0]], [[0, -1, 0], [1, 0, 0], [0, 0, 1]]];
  for (const [n, u, v] of faces)
    for (const [s, t] of [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]])
      out.push(...n.map((c, i) => (c + u[i] * s + v[i] * t) / 2 + (i === 1 ? 0.5 : 0)), ...n);
  return new Float32Array(out);
}

export function CellField({ className = "" }: { className?: string }) {
  const host = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let cleanup = () => {};

    let wait = 0;
    const boot = () => {
      const gl = el.getContext("webgl2", { alpha: true, antialias: true, powerPreference: "low-power" });
      if (!gl) return; // Sin WebGL queda el fondo con luz morada.
      const prog = gl.createProgram()!;
      for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
        const s = gl.createShader(type)!;
        gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(prog, s);
      }
      gl.linkProgram(prog);
      const ext = gl.getExtension("KHR_parallel_shader_compile");
      const ready = () => {
        if (ext && !gl.getProgramParameter(prog, ext.COMPLETION_STATUS_KHR)) { wait = window.setTimeout(ready, 40); return; }
        if (gl.getProgramParameter(prog, gl.LINK_STATUS)) start(gl, prog);
      };
      wait = window.setTimeout(ready, 40);
    };

    const start = (gl: WebGL2RenderingContext, prog: WebGLProgram) => {
      gl.useProgram(prog);
      const u = (n: string) => gl.getUniformLocation(prog, n);
      const U = { vp: u("vp"), eye: u("eye"), at: u("at"), t: u("t"), intro: u("intro"), fog: u("fog") };

      const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
      const small = el.clientWidth < 700;
      const cols = small ? 17 : 34, rows = small ? 20 : 22, count = cols * rows, gap = 1.12;
      const seed = (i: number, k: number) => { const n = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return n - Math.floor(n); };
      const data = new Float32Array(count * 6);
      const wrong: number[] = [];
      for (let i = 0; i < count; i++) {
        const bad = seed(i, 4) > 0.955;
        if (bad) wrong.push(i);
        data.set([((i % cols) - (cols - 1) / 2) * gap, (Math.floor(i / cols) - (rows - 1) / 2) * gap, seed(i, 1), seed(i, 2), seed(i, 3), bad ? 1 : 0], i * 6);
      }
      const buffer = (d: Float32Array, use: number) => { const b = gl.createBuffer()!; gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, d, use); return b; };
      const attr = (i: number, n: number, stride: number, off: number, div: number) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, gl.FLOAT, false, stride, off); gl.vertexAttribDivisor(i, div); };
      const shape = buffer(cube(), gl.STATIC_DRAW); attr(0, 3, 24, 0, 0); attr(1, 3, 24, 12, 0);
      const cells = buffer(data, gl.DYNAMIC_DRAW); attr(2, 4, 24, 0, 1); attr(3, 2, 24, 16, 1);
      gl.enable(gl.DEPTH_TEST);

      const eye: V3 = small ? [0, 15, 17] : [-5, 12.5, 17.5];
      const f = unit([(small ? 0 : -1.5) - eye[0], (small ? 1 : 2.4) - eye[1], -1 - eye[2]]);
      const r = unit(cross(f, [0, 1, 0])), up = cross(r, f);
      const tan = Math.tan((38 * Math.PI) / 360);
      let aspect = 1;
      const target = [4, 1], at = [4, 1];
      let last = -9e9, born = 0, seen = true, raf = 0;

      const move = (e: PointerEvent) => {
        const b = el.getBoundingClientRect();
        if (e.clientY > b.bottom || e.clientY < b.top) return;
        const mx = (((e.clientX - b.left) / b.width) * 2 - 1) * tan * aspect, my = (1 - ((e.clientY - b.top) / b.height) * 2) * tan;
        const d = [0, 1, 2].map((i) => f[i] + r[i] * mx + up[i] * my);
        if (d[1] >= -0.02) return;
        const k = -eye[1] / d[1];
        target[0] = eye[0] + d[0] * k; target[1] = eye[2] + d[2] * k; last = performance.now();
      };

      const draw = (now: number, t: number, intro: number) => {
        if (now - last > 2200) {
          target[0] = Math.sin(t * 0.42) * (small ? 5 : 6) + (small ? 0 : 7);
          target[1] = Math.cos(t * 0.31) * 3 + (small ? 0 : 3);
        }
        for (const i of [0, 1]) at[i] += (target[i] - at[i]) * (still ? 1 : 0.07);
        if (intro >= 1) for (const i of wrong) {
          const o = i * 6;
          if (data[o + 5] > 0 && (data[o] - at[0]) ** 2 + (data[o + 1] - at[1]) ** 2 < 8.8) {
            data[o + 5] = Math.max(0, data[o + 5] - 0.05);
            gl.bufferSubData(gl.ARRAY_BUFFER, (o + 5) * 4, data, o + 5, 1);
          }
        }
        gl.uniform2f(U.at, at[0], at[1]); gl.uniform1f(U.t, t); gl.uniform1f(U.intro, intro);
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
        gl.drawArraysInstanced(gl.TRIANGLES, 0, 36, count);
      };
      const size = () => {
        const w = el.clientWidth, h = el.clientHeight, dpr = Math.min(devicePixelRatio, 1.5);
        if (!w || !h) return;
        el.width = w * dpr; el.height = h * dpr; aspect = w / h;
        gl.viewport(0, 0, el.width, el.height);
        const A = 1 / (tan * aspect), B = 1 / tan, n = 0.5, z = 80, C = (z + n) / (n - z), D = (2 * z * n) / (n - z);
        const b: V3 = [-f[0], -f[1], -f[2]], e = [-dot(r, eye), -dot(up, eye), -dot(b, eye)];
        gl.uniformMatrix4fv(U.vp, false, [0, 1, 2].flatMap((i) => [A * r[i], B * up[i], C * b[i], -b[i]]).concat([A * e[0], B * e[1], C * e[2] + D, -e[2]]));
        gl.uniform3f(U.eye, ...eye); gl.uniform2f(U.fog, small ? 17 : 19, small ? 34 : 39);
        if (still) draw(0, 2, 1);
      };
      const frame = (now: number) => {
        born ||= now;
        const t = (now - born) / 1000;
        draw(now, t, Math.min(1, t / 2.3));
        raf = requestAnimationFrame(frame);
      };
      const run = () => { cancelAnimationFrame(raf); if (!still && seen) raf = requestAnimationFrame(frame); };
      const ro = new ResizeObserver(size);
      const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; run(); });
      ro.observe(el); io.observe(el);
      window.addEventListener("pointermove", move, { passive: true });
      size();

      cleanup = () => {
        cancelAnimationFrame(raf); ro.disconnect(); io.disconnect();
        window.removeEventListener("pointermove", move);
        gl.deleteBuffer(shape); gl.deleteBuffer(cells); gl.deleteProgram(prog);
      };
    };

    // Primero el contenido: la escena arranca al acercarse y con la página ya cargada.
    let id = 0;
    const later = () => { id = window.setTimeout(boot, 120); };
    const near = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      near.disconnect();
      if (document.readyState === "complete") later(); else window.addEventListener("load", later, { once: true });
    }, { rootMargin: "300px" });
    near.observe(el);
    return () => { near.disconnect(); window.removeEventListener("load", later); clearTimeout(id); clearTimeout(wait); cleanup(); };
  }, []);

  return <canvas ref={host} aria-hidden="true" className={`size-full ${className}`} />;
}
