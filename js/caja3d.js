/* Caja 3D de Bombón Gala — Three.js. Las caras salen del troquel (dielines.ai) con sus medidas reales. */
import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js";

const el = document.getElementById("caja3d");
if (el) {
  const ruta = el.dataset.ruta;
  const [an, al, pr] = el.dataset.medidas.split(",").map(Number);
  const k = 1 / an; // ancho = 1 unidad
  const reducir = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  el.prepend(renderer.domElement);

  const escena = new THREE.Scene();
  const camara = new THREE.PerspectiveCamera(28, 1, 0.1, 20);
  escena.add(new THREE.HemisphereLight(0xffffff, 0xd8d2c8, 2.4));
  const luz = new THREE.DirectionalLight(0xffffff, 1.2);
  luz.position.set(1.5, 2, 2.5);
  escena.add(luz);

  /* Orden de caras de BoxGeometry: +x, -x, +y, -y, +z, -z */
  const carga = new THREE.TextureLoader();
  const maxAni = renderer.capabilities.getMaxAnisotropy();
  const mats = ["der", "izq", "arriba", "abajo", "frente", "atras"].map(n => {
    const t = carga.load(`${ruta}${n}.webp`, () => pintar());
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = maxAni;
    return new THREE.MeshStandardMaterial({ map: t, roughness: 0.6, metalness: 0 });
  });
  const caja = new THREE.Mesh(new THREE.BoxGeometry(an * k, al * k, pr * k), mats);
  const grupo = new THREE.Group();
  grupo.add(caja);
  escena.add(grupo);

  /* Sombra suave en el piso */
  const cv = document.createElement("canvas"); cv.width = cv.height = 128;
  const g = cv.getContext("2d"), gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, "rgba(40,20,10,.16)"); gr.addColorStop(1, "rgba(40,20,10,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  const sombra = new THREE.Mesh(new THREE.PlaneGeometry(1.25, 0.5), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(cv), transparent: true, depthWrite: false }));
  sombra.rotation.x = -Math.PI / 2;
  sombra.position.y = -al * k * 0.5 - 0.12;
  escena.add(sombra);

  /* Giro: arrastre con inercia + vuelta lenta sola */
  let rotY = 0.45, rotX = 0.24, velY = 0, arrastrando = false, px = 0, py = 0, quieto = 0;
  el.addEventListener("pointerdown", e => { arrastrando = true; px = e.clientX; py = e.clientY; el.setPointerCapture(e.pointerId); });
  el.addEventListener("pointermove", e => {
    if (!arrastrando) return;
    const dx = e.clientX - px, dy = e.clientY - py; px = e.clientX; py = e.clientY;
    velY = dx * 0.008; rotY += velY;
    rotX = Math.max(-0.9, Math.min(0.9, rotX + dy * 0.006));
    quieto = 0;
  });
  const soltar = () => { arrastrando = false; };
  el.addEventListener("pointerup", soltar);
  el.addEventListener("pointercancel", soltar);

  const ajustar = () => {
    const w = el.clientWidth, h = el.clientHeight;
    renderer.setSize(w, h, false);
    camara.aspect = w / h;
    camara.position.set(0, 0.05, innerWidth <= 900 ? 3.1 : 3.03);
    camara.lookAt(0, -0.02, 0);
    camara.updateProjectionMatrix();
    pintar();
  };
  const pintar = () => {
    grupo.rotation.set(rotX, rotY, 0);
    sombra.position.x = 0;
    renderer.render(escena, camara);
  };

  let visible = false;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(el);
  new ResizeObserver(ajustar).observe(el);
  renderer.setAnimationLoop(() => {
    if (!visible) return;
    if (!arrastrando) {
      velY *= 0.94; rotY += velY;
      quieto++;
      if (!reducir && quieto > 90) rotY += 0.004; // vuelve a girar sola tras soltarla
      rotX += (0.24 - rotX) * (quieto > 90 ? 0.02 : 0);
    }
    pintar();
  });
}
