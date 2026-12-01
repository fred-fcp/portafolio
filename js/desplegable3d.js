/* Desplegable de Cruce Urbano en 3D (A2, 6 columnas × 2 filas).
   Cerrado se ve la portada; primero se abre hacia abajo y después en acordeón hacia los costados.
   Frente: cronograma. Dorso: el afiche (vertical, impreso girado en la hoja). */
import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js";

const el = document.getElementById("desplegable3d");
const sinWebGL = () => { try { const c = document.createElement("canvas"); return !(c.getContext("webgl2") || c.getContext("webgl")); } catch { return true; } };
if (el && sinWebGL()) {                                                   // respaldo: sin 3D se muestra el cronograma plano
  el.insertAdjacentHTML("afterbegin", `<img src="${el.dataset.frente}" alt="Cronograma desplegado de Cruce Urbano" style="display:block;width:min(1050px,92%);height:auto;margin:0 auto">`);
  el.querySelector(".cu__controles").remove(); el.style.cursor = "default";
} else if (el) { try {
  const COLS = 6, W = 594 / 420, H = 1, cw = W / COLS, rh = H / 2, CASI = 0.985, PROF = 0.08;
  const reducir = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  el.prepend(renderer.domElement);
  const escena = new THREE.Scene(), camara = new THREE.PerspectiveCamera(30, 1, 0.05, 30);
  escena.add(new THREE.HemisphereLight(0xffffff, 0xcfd6e6, 2.3));
  const luz = new THREE.DirectionalLight(0xffffff, 1.1); luz.position.set(1.2, 1.6, 3); escena.add(luz);
  const maxAni = renderer.capabilities.getMaxAnisotropy(), laminas = [], normal = new THREE.Vector3();

  /* Texturas: frente tal cual; dorso = afiche girado para entrar en la hoja horizontal */
  const tex = t => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = maxAni; return t; };
  const frente = tex(new THREE.TextureLoader().load(el.dataset.frente, () => pintar()));
  const dorsos = [], afiche = new Image();
  afiche.onload = () => {
    const lienzo = document.createElement("canvas");
    lienzo.width = afiche.height; lienzo.height = afiche.width;          // queda horizontal
    const g = lienzo.getContext("2d"); g.translate(0, lienzo.height); g.rotate(-Math.PI / 2); g.drawImage(afiche, 0, 0);
    const t = tex(new THREE.CanvasTexture(lienzo));
    dorsos.forEach(m => { m.map = t; m.color.set(0xffffff); m.needsUpdate = true; }); pintar();
  };
  afiche.src = el.dataset.dorso;

  /* Un panel = lámina de frente + lámina de dorso (con su recorte de la imagen) */
  const lamina = (map, u0, u1, v0, v1) => {
    const geo = new THREE.PlaneGeometry(cw, rh), uv = geo.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) ? u1 : u0, uv.getY(i) ? v1 : v0);
    const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map })); laminas.push(m); return m;   // sin luces: los colores quedan iguales al archivo
  };
  const panel = (c, fila) => {
    const g = new THREE.Group(), v0 = fila ? 0 : 0.5, v1 = v0 + 0.5;
    const f = lamina(frente, c / COLS, (c + 1) / COLS, v0, v1);
    const d = lamina(null, (COLS - 1 - c) / COLS, (COLS - c) / COLS, v0, v1); d.rotation.y = Math.PI;
    d.material.color.set(0x1d3b8f); dorsos.push(d.material);
    g.add(f, d); g.position.set(cw / 2, fila ? -rh / 2 : rh / 2, 0);
    return g;
  };
  /* Cadena en acordeón: cada columna cuelga de la bisagra derecha de la anterior */
  const cadena = fila => {
    const cols = [];
    let padre = null;
    for (let c = 0; c < COLS; c++) {
      const col = new THREE.Group(); col.add(panel(c, fila));
      if (padre) { col.position.x = cw; padre.add(col); }
      cols.push(col); padre = col;
    }
    return cols;
  };
  const interior = new THREE.Group(), giro = new THREE.Group();
  const arriba = cadena(0), abajo = cadena(1);
  const bisagra = new THREE.Group(); bisagra.position.z = -PROF;          // la fila de abajo se dobla por detrás de la pila
  abajo[0].position.z = PROF; bisagra.add(abajo[0]);
  interior.add(arriba[0], bisagra); giro.add(interior); escena.add(giro);

  /* Estado: t = 0 cerrado · 1 abierto */
  let t = 0, meta = 0, rotY = 0.35, rotX = -0.12, rotZ = 0, mY = rotY, mX = rotX, mZ = 0, arrastra = false, px = 0, py = 0, quieto = 0, verAfiche = false;
  const suave = x => x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x);
  const caja = new THREE.Box3(), centro = new THREE.Vector3();
  const aplicar = () => {
    const filas = 1 - suave(t / 0.42), acordeon = 1 - suave((t - 0.48) / 0.52);
    for (let c = 1; c < COLS; c++) {
      const a = (c % 2 ? 1 : -1) * Math.PI * CASI * acordeon;
      arriba[c].rotation.y = a; abajo[c].rotation.y = a;
    }
    bisagra.rotation.x = Math.PI * CASI * filas;
    interior.position.set(0, 0, 0); giro.rotation.set(0, 0, 0); giro.updateMatrixWorld(true);
    caja.setFromObject(interior).getCenter(centro); interior.position.copy(centro).negate();
    giro.rotation.set(rotX, rotY, rotZ, "YXZ"); giro.updateMatrixWorld(true);
    /* Pliegues visibles: cada lámina se oscurece según cuánto se aleja de mirar al frente (de frente = color exacto) */
    laminas.forEach(m => {
      if (!m.material.map) return;
      normal.set(0, 0, 1).transformDirection(m.matrixWorld);
      m.material.color.setScalar(0.62 + 0.38 * Math.pow(Math.max(0, normal.z), 0.7));
    });
  };
  const ajustar = () => {
    const w = el.clientWidth, h = el.clientHeight; if (!w || !h) return;
    renderer.setSize(w, h, false); camara.aspect = w / h;
    camara.updateProjectionMatrix(); pintar();
  };
  const encuadre = () => {                                               // la cámara se acerca con el desplegable cerrado
    const tan = Math.tan(THREE.MathUtils.degToRad(camara.fov / 2)), tam = 0.85 + 1.05 * suave(t);
    camara.position.set(0, 0, Math.max(tam / (2 * tan * camara.aspect), tam / (2 * tan))); camara.lookAt(0, 0, 0);
  };
  const pintar = () => { aplicar(); encuadre(); renderer.render(escena, camara); };

  /* Arrastrar para girar */
  el.addEventListener("pointerdown", e => { if (e.target.closest("button")) return; arrastra = true; px = e.clientX; py = e.clientY; el.setPointerCapture(e.pointerId); });
  el.addEventListener("pointermove", e => {
    if (!arrastra) return;
    mY += (e.clientX - px) * 0.008; mX = Math.max(-1.1, Math.min(1.1, mX + (e.clientY - py) * 0.006));
    px = e.clientX; py = e.clientY; quieto = 0; verAfiche = false;
  });
  const soltar = () => { arrastra = false; };
  el.addEventListener("pointerup", soltar); el.addEventListener("pointercancel", soltar);
  /* Control manual del plegado */
  const barra = el.querySelector(".cu__pliegue input");
  let manual = false;
  if (barra) barra.addEventListener("input", () => { manual = true; meta = t = barra.value / 100; verAfiche = false; mZ = 0; quieto = 0; });
  /* Botones */
  el.querySelectorAll("[data-accion]").forEach(b => b.addEventListener("click", () => {
    const a = b.dataset.accion; quieto = 0;
    if (a === "plegar") { meta = 0; verAfiche = false; mZ = 0; mY = 0.35; mX = -0.12; }
    if (a === "desplegar") { meta = 1; verAfiche = false; mZ = 0; mY = 0; mX = -0.08; }
    if (a === "afiche") { meta = 1; verAfiche = true; mY = Math.PI; mX = 0; mZ = Math.PI / 2; }
  }));

  let visible = false, primera = true, antes = 0;
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible && primera) { primera = false; setTimeout(() => { meta = 1; mY = 0; mX = -0.08; }, reducir ? 0 : 700); }
  }, { threshold: 0.3 }).observe(el);
  new ResizeObserver(ajustar).observe(el);
  renderer.setAnimationLoop(ms => {
    const dt = Math.min(0.05, (ms - antes) / 1000 || 0); antes = ms;
    if (!visible) return;
    t += Math.sign(meta - t) * Math.min(Math.abs(meta - t), dt / (reducir ? 0.01 : 3));
    if (barra && document.activeElement !== barra) barra.value = Math.round(t * 100);
    if (!arrastra) {
      quieto++;
      const vaiven = !reducir && !verAfiche && quieto > 120 && t > 0.99 ? Math.sin(ms / 2200) * 0.22 : 0;
      rotY += (mY + vaiven - rotY) * 0.06; rotX += (mX - rotX) * 0.06; rotZ += (mZ - rotZ) * 0.06;
    } else { rotY = mY; rotX = mX; }
    pintar();
  });
} catch (err) {                                                        // si algo falla, se ve el cronograma plano y el error queda en la consola
  console.error("Desplegable 3D:", err);
  el.querySelector("canvas")?.remove(); el.querySelector(".cu__controles")?.remove();
  el.insertAdjacentHTML("afterbegin", `<img src="${el.dataset.frente}" alt="Cronograma desplegado de Cruce Urbano" style="display:block;width:min(1050px,92%);height:auto;margin:0 auto">`);
} }
