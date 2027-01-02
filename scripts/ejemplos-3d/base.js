import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
export function preparar(canvas, opciones = {}) {
  const r = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, ...opciones });
  r.toneMapping = THREE.ACESFilmicToneMapping;
  r.toneMappingExposure = 1.12;
  const s = new THREE.Scene();
  const p = new THREE.PMREMGenerator(r);
  s.environment = p.fromScene(new RoomEnvironment(), 0.03).texture;
  s.environmentIntensity = 0.75;
  const l = new THREE.DirectionalLight(0xffffff, 2.2); l.position.set(3, 5, 5);
  const l2 = new THREE.DirectionalLight(0x9db4ff, 1.8); l2.position.set(-5, 1, -3);
  s.add(l, l2);
  return { r, s };
}
