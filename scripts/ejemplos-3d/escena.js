import * as THREE from "three";
import { preparar } from "./base.js";
import { bocina } from "./modelos.js";

const cv = document.getElementById("escena");
const caja = cv.parentElement;
const control = document.getElementById("abrir");
const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
let motor;
try { motor = preparar(cv); } catch { caja.classList.add("sin-3d"); }

if (motor) {
  const { r, s } = motor;
  const cam = new THREE.PerspectiveCamera(26, 1, 0.1, 60);
  const giro = new THREE.Group(), modelo = bocina();
  giro.add(modelo); s.add(giro);
  const piezas = modelo.userData.piezas;
  const notas = [...document.querySelectorAll("[data-pieza]")];
  const inicio = {}; for (const k in piezas) inicio[k] = piezas[k].position.y;
  let w = 1, h = 1, abierto = 0, px = 0, py = 0, sx = 0, sy = 0, visible = true, t0 = performance.now();

  const medir = () => {
    w = cv.clientWidth; h = cv.clientHeight;
    r.setPixelRatio(Math.min(devicePixelRatio, 2)); r.setSize(w, h, false);
    cam.aspect = w / h; cam.updateProjectionMatrix();
  };
  new ResizeObserver(medir).observe(cv); medir();
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(caja);
  addEventListener("pointermove", (e) => { px = e.clientX / innerWidth - 0.5; py = e.clientY / innerHeight - 0.5; }, { passive: true });

  const v = new THREE.Vector3();
  const cuadro = (t) => {
    requestAnimationFrame(cuadro);
    if (!visible) return;
    const meta = control.value / 100;
    abierto += (meta - abierto) * (quieto ? 1 : 0.11);
    sx += (px - sx) * 0.06; sy += (py - sy) * 0.06;
    for (const k in piezas) piezas[k].position.y = inicio[k] + piezas[k].userData.abre * abierto;
    const vertical = w / h < 0.95;
    // El eje de la bocina se acuesta al abrirse para que quepan todas las piezas.
    giro.rotation.z = vertical ? -0.35 + abierto * 0.15 : -0.45 - abierto * 0.62;
    giro.rotation.x = 0.62 - abierto * 0.1 + (quieto ? 0 : sy * 0.35);
    giro.rotation.y = 0.15 + (quieto ? 0 : sx * 0.6);
    modelo.rotation.y = 0.35 + (quieto ? 0 : Math.sin((t - t0) / 2600) * 0.22);
    giro.position.x = vertical ? 0 : 1.25 * (1 - abierto);
    giro.position.y = (vertical ? -0.85 : 0.18) * (1 - abierto) + (quieto ? 0 : Math.sin((t - t0) / 1700) * 0.05);
    const d = vertical ? 11.2 + abierto * 5.6 : 9 + abierto * 5;
    cam.position.set(0, 0, w / h < 0.72 ? d * 1.15 : d);
    r.render(s, cam);
    const ver = abierto > 0.62;
    caja.classList.toggle("abierta", ver);
    if (ver) for (const n of notas) {
      piezas[n.dataset.pieza].getWorldPosition(v);
      const e = { rejilla: 1.12, parlante: 0.8, iman: 0.3, placa: 0, bateria: -0.42, cuerpo: 0, tapa: -1.1 }[n.dataset.pieza];
      v.copy(new THREE.Vector3(0, e, 0)).applyMatrix4(piezas[n.dataset.pieza].matrixWorld).project(cam);
      n.style.transform = `translate(${(v.x + 1) / 2 * w}px, ${cv.offsetTop + (1 - v.y) / 2 * h}px)`;
    }
  };
  requestAnimationFrame(cuadro);
}
