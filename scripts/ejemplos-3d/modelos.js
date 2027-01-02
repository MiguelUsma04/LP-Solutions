import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

const mat = (color, roughness = 0.5, metalness = 0, extra = {}) =>
  new THREE.MeshPhysicalMaterial({ color, roughness, metalness, ...extra });
export const C = { blanco: 0xf1f3f8, gris: 0xaeb6c6, tinta: 0x141a2e, naranja: 0xff5a1f, cobre: 0xd98a4e, azul: 0x2447ff, verde: 0x1d7a55 };

const mesh = (g, m, p = [0, 0, 0], r = [0, 0, 0]) => {
  const o = new THREE.Mesh(g, m);
  o.position.set(...p);
  o.rotation.set(...r);
  return o;
};
const grupo = (...hijos) => { const g = new THREE.Group(); g.add(...hijos); return g; };
const lathe = (pts, seg = 96) => new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), seg);
const caja = (w, h, d, r) => new RoundedBoxGeometry(w, h, d, 6, r);

function lienzo(w, h, pintar, repetir) {
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  pintar(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c);
  t.anisotropy = 8;
  if (repetir) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...repetir); } else t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
const malla = (rx, ry) => lienzo(32, 32, (x) => {
  x.fillStyle = "#fff"; x.fillRect(0, 0, 32, 32);
  x.fillStyle = "#000";
  for (const [a, b] of [[8, 8], [24, 24]]) { x.beginPath(); x.arc(a, b, 6, 0, 7); x.fill(); }
}, [rx, ry]);

/* Bocina: las piezas quedan sobre el eje Y y cada una sabe cuanto se separa. */
export function bocina() {
  const g = new THREE.Group();
  const piezas = {};
  const poner = (nombre, obj, abre) => { obj.userData.abre = abre; piezas[nombre] = obj; g.add(obj); };
  const metal = mat(C.gris, 0.28, 0.9), blanco = mat(C.blanco, 0.42, 0, { clearcoat: 0.5 });

  const tela = malla(34, 34);
  poner("rejilla", grupo(
    mesh(new THREE.CylinderGeometry(0.97, 0.97, 0.05, 96), mat(0x26304f, 0.9, 0, { bumpMap: tela, bumpScale: 3 }), [0, 1.12, 0]),
    mesh(new THREE.TorusGeometry(1, 0.055, 24, 120), mat(C.naranja, 0.35, 0, { clearcoat: 0.6 }), [0, 1.12, 0], [Math.PI / 2, 0, 0]),
  ), 2.35);

  poner("parlante", grupo(
    mesh(lathe([[0.26, 0.62], [0.3, 0.64], [0.62, 0.86], [0.66, 0.88]]), mat(0x2b334d, 0.55, 0.1, { side: THREE.DoubleSide })),
    mesh(new THREE.TorusGeometry(0.72, 0.075, 24, 96), mat(C.tinta, 0.6), [0, 0.89, 0], [Math.PI / 2, 0, 0]),
    mesh(new THREE.TorusGeometry(0.85, 0.06, 16, 96), metal, [0, 0.87, 0], [Math.PI / 2, 0, 0]),
    mesh(new THREE.SphereGeometry(0.3, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2), mat(C.cobre, 0.25, 0.95), [0, 0.62, 0]),
    mesh(new THREE.CylinderGeometry(0.36, 0.3, 0.16, 64), metal, [0, 0.5, 0]),
  ), 1.45);

  poner("iman", grupo(
    mesh(new THREE.CylinderGeometry(0.52, 0.52, 0.2, 80), mat(0x39415c, 0.35, 0.85), [0, 0.28, 0]),
    mesh(new THREE.CylinderGeometry(0.6, 0.6, 0.05, 80), metal, [0, 0.4, 0]),
    mesh(new THREE.TorusGeometry(0.3, 0.045, 16, 64), mat(C.cobre, 0.3, 0.9), [0, 0.45, 0], [Math.PI / 2, 0, 0]),
  ), 0.75);

  const placa = grupo(mesh(new THREE.CylinderGeometry(0.78, 0.78, 0.05, 80), mat(C.verde, 0.5)));
  for (let i = 0; i < 12; i++) {
    const a = i * 0.524 + 0.2, r = i % 2 ? 0.58 : 0.66;
    placa.add(mesh(caja(0.12, 0.07, 0.09, 0.01), i % 3 ? mat(C.tinta, 0.4) : mat(C.cobre, 0.3, 0.9), [Math.cos(a) * r, 0.05, Math.sin(a) * r], [0, -a, 0]));
  }
  placa.position.y = -0.02;
  const baterias = new THREE.Group();
  for (let i = 0; i < 3; i++) {
    const a = i * 2.094;
    baterias.add(
      mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.62, 48), mat(C.naranja, 0.35, 0, { clearcoat: 0.7 }), [Math.cos(a) * 0.32, -0.42, Math.sin(a) * 0.32]),
      mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.66, 32), metal, [Math.cos(a) * 0.32, -0.42, Math.sin(a) * 0.32]),
    );
  }
  poner("placa", grupo(placa), 0.2);
  poner("bateria", baterias, -0.3);

  const t2 = malla(90, 26);
  poner("cuerpo", grupo(
    mesh(new THREE.CylinderGeometry(1.02, 1.02, 2.06, 128, 1, true), mat(C.blanco, 0.75, 0, { side: THREE.DoubleSide, bumpMap: t2, bumpScale: 2.5 })),
    mesh(new THREE.TorusGeometry(1.01, 0.045, 20, 120), blanco, [0, 1.03, 0], [Math.PI / 2, 0, 0]),
    mesh(new THREE.TorusGeometry(1.01, 0.045, 20, 120), blanco, [0, -1.03, 0], [Math.PI / 2, 0, 0]),
    mesh(caja(0.36, 1.1, 0.08, 0.04), mat(C.naranja, 0.4), [0, 0, 1.02]),
    ...[-0.3, 0, 0.3].map((y) => mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.05, 40), blanco, [0, y, 1.07], [Math.PI / 2, 0, 0])),
  ), -1.75);
  poner("tapa", grupo(
    mesh(new THREE.CylinderGeometry(0.97, 0.97, 0.06, 96), mat(C.tinta, 0.5), [0, -1.1, 0]),
    mesh(new THREE.TorusGeometry(0.99, 0.05, 20, 120), mat(C.naranja, 0.35), [0, -1.1, 0], [Math.PI / 2, 0, 0]),
  ), -2.35);
  g.userData.piezas = piezas;
  return g;
}

export function audifonos() {
  const arco = new THREE.CatmullRomCurve3([[-1.2, -0.1], [-1.22, 0.55], [-0.85, 1.25], [0, 1.55], [0.85, 1.25], [1.22, 0.55], [1.2, -0.1]].map(([x, y]) => new THREE.Vector3(x, y, 0)));
  const arcoCojin = new THREE.CatmullRomCurve3([[-0.8, 1.16], [0, 1.43], [0.8, 1.16]].map(([x, y]) => new THREE.Vector3(x, y, 0)));
  const g = grupo(
    mesh(new THREE.TubeGeometry(arco, 120, 0.075, 20), mat(C.gris, 0.25, 0.9)),
    mesh(new THREE.TubeGeometry(arcoCojin, 80, 0.15, 24), mat(C.naranja, 0.6)),
  );
  for (const s of [-1, 1]) {
    const copa = grupo(
      mesh(lathe([[0, 0.3], [0.42, 0.29], [0.56, 0.22], [0.6, 0.08], [0.58, -0.06], [0, -0.06]]), mat(C.blanco, 0.35, 0, { clearcoat: 0.8 })),
      mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.02, 64), mat(C.gris, 0.25, 0.9), [0, 0.305, 0]),
      mesh(new THREE.TorusGeometry(0.42, 0.17, 28, 80), mat(0x26304f, 0.8), [0, -0.14, 0], [Math.PI / 2, 0, 0]),
    );
    copa.scale.set(1.2, 1, 1);
    copa.position.set(s * 1.16, -0.45, 0);
    copa.rotation.set(0, 0, -s * Math.PI / 2 + s * 0.08);
    g.add(copa);
  }
  g.rotation.set(0.12, -0.62, 0.06);
  return g;
}

export function reloj() {
  const cara = lienzo(512, 600, (x, w, h) => {
    x.fillStyle = "#0b1437"; x.fillRect(0, 0, w, h);
    x.fillStyle = "#fff"; x.font = "700 190px Arial"; x.textAlign = "center";
    x.fillText("10", 190, 250); x.fillText("42", 190, 430);
    x.lineWidth = 26; x.lineCap = "round";
    [["#ff5a1f", 1.6, 170], ["#8fb0ff", 1.1, 300], ["#fff", 0.7, 430]].forEach(([c, a, y]) => {
      x.strokeStyle = "#26356e"; x.beginPath(); x.arc(410, y, 40, 0, 7); x.stroke();
      x.strokeStyle = c; x.beginPath(); x.arc(410, y, 40, -1.57, -1.57 + a * 3); x.stroke();
    });
  });
  const g = grupo(
    mesh(caja(1.5, 1.75, 0.4, 0.19), mat(C.gris, 0.22, 0.95)),
    mesh(caja(1.34, 1.59, 0.1, 0.05), mat(0x05091c, 0.08, 0, { clearcoat: 1 }), [0, 0, 0.19]),
    mesh(new THREE.PlaneGeometry(1.2, 1.42), new THREE.MeshBasicMaterial({ map: cara, toneMapped: false }), [0, 0, 0.246]),
    mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.14, 48), mat(C.naranja, 0.3, 0.3), [0.8, 0.28, 0], [0, 0, Math.PI / 2]),
  );
  for (const s of [-1, 1]) {
    const f = new THREE.Shape();
    f.moveTo(0, 0.09); f.bezierCurveTo(0.7, 0.07, 1.25, -0.5, 1.35, -1.5);
    f.lineTo(1.2, -1.5); f.bezierCurveTo(1.1, -0.6, 0.6, -0.12, 0, -0.1); f.closePath();
    const correa = new THREE.ExtrudeGeometry(f, { depth: 1.04, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 4, curveSegments: 40 });
    correa.translate(0, 0, -0.52);
    const m = mesh(correa, mat(C.naranja, 0.65));
    const gg = grupo(m);
    m.rotation.set(Math.PI / 2, 0, 0); // el ancho queda en Y
    gg.rotation.z = s * Math.PI / 2;
    gg.position.set(0, s * 0.8, 0);
    g.add(gg);
    if (s < 0) m.scale.z = 1;
  }
  g.rotation.set(-0.28, -0.6, 0.12);
  return g;
}

export function teclado() {
  const g = grupo(mesh(caja(4.3, 0.34, 1.75, 0.14), mat(C.blanco, 0.4, 0, { clearcoat: 0.5 })));
  const filas = [[1,1,1,1,1,1,1,1,1,1,1,1,2], [1.5,1,1,1,1,1,1,1,1,1,1,1,1.5], [1.75,1,1,1,1,1,1,1,1,1,1,2.25], [2.25,1,1,1,1,1,1,1,1,1,2.75], [1.25,1.25,1.25,6.5,1.25,1.25,1.25]];
  const u = 4 / 14;
  filas.forEach((fila, f) => {
    let x = -2;
    fila.forEach((a, i) => {
      const especial = (f === 2 && i === fila.length - 1);
      const borde = i === 0 || i === fila.length - 1;
      const color = especial ? C.naranja : borde ? 0x26304f : f === 4 && i === 3 ? C.azul : 0xe6e9f2;
      g.add(mesh(caja(a * u - 0.03, 0.2, u - 0.03, 0.05), mat(color, 0.5), [x + a * u / 2, 0.24, -0.58 + f * u]));
      x += a * u;
    });
  });
  g.rotation.set(0.72, -0.42, 0.16);
  return g;
}

export function bateria() {
  const pant = lienzo(256, 128, (x) => {
    x.fillStyle = "#0b1437"; x.fillRect(0, 0, 256, 128);
    x.fillStyle = "#fff"; x.font = "700 84px Arial"; x.textAlign = "center"; x.fillText("86%", 128, 94);
  });
  const cable = new THREE.CatmullRomCurve3([[0.3, 1.25, 0], [0.3, 1.75, 0.1], [1.1, 1.9, 0.3], [1.45, 0.9, 0.4], [1.3, -0.3, 0.35], [1.7, -1.1, 0.2]].map((p) => new THREE.Vector3(...p)));
  const fin = cable.getPoint(1), dir = cable.getTangent(1);
  const punta = mesh(new THREE.CapsuleGeometry(0.1, 0.24, 8, 24), mat(C.blanco, 0.4), fin.toArray());
  punta.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
  const g = grupo(
    mesh(caja(1.5, 2.4, 0.55, 0.24), mat(C.azul, 0.38, 0, { clearcoat: 0.7 })),
    mesh(caja(1.06, 0.56, 0.06, 0.03), mat(0x05091c, 0.1, 0, { clearcoat: 1 }), [0, 0.68, 0.27]),
    mesh(new THREE.PlaneGeometry(0.9, 0.45), new THREE.MeshBasicMaterial({ map: pant, toneMapped: false }), [0, 0.68, 0.305]),
    ...[-0.5, -0.66, -0.82].map((y) => mesh(caja(0.9, 0.05, 0.04, 0.02), mat(0x8fb0ff, 0.5), [0, y, 0.28])),
    mesh(new THREE.TubeGeometry(cable, 120, 0.055, 16), mat(C.naranja, 0.6)),
    mesh(caja(0.3, 0.2, 0.2, 0.05), mat(C.blanco, 0.4), [0.3, 1.26, 0]),
    punta,
  );
  g.rotation.set(0.05, -0.5, 0.16);
  return g;
}
