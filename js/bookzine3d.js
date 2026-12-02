/* Bookzine en 3D: 40 páginas (20 hojas) que se pasan con clic, arrastrando, con flechas o el teclado.
   Cada hoja es una lámina con curvatura real al girar (como papel), frente y dorso con su página.
   Rendimiento: dibuja solo cuando algo cambia, actualiza solo las hojas que se mueven, decodifica
   las páginas fuera del hilo principal (ImageBitmap) y las sube a la GPU antes de que hagan falta. */
import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js";

const el = document.getElementById("bookzine3d");
const respaldo = () => {                                                      // sin 3D: tapa y primeras páginas planas
  el.classList.add("bz__sin3d");
  el.querySelector(".bz__plano").innerHTML = [0, 1, 2].map(n => `<img src="${el.dataset.ruta}p${String(n).padStart(2, "0")}.webp" alt="">`).join("");
};
const sinWebGL = () => { try { const c = document.createElement("canvas"); return !(c.getContext("webgl2") || c.getContext("webgl")); } catch { return true; } };
if (el && sinWebGL()) respaldo();
else if (el) { try {
  const RUTA = el.dataset.ruta, PAGS = 40, HOJAS = PAGS / 2, W = 1273 / 1800, H = 1, SEG = 28, ESP = 0.0016;
  const reducir = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const lienzo = el.querySelector(".bz__lienzo");

  /* Calidad según el equipo: con render por software (sin placa de video) se baja la resolución */
  const prueba = document.createElement("canvas").getContext("webgl"), info = prueba && prueba.getExtension("WEBGL_debug_renderer_info");
  const lento = info ? /swiftshader|basic render|llvmpipe|software/i.test(prueba.getParameter(info.UNMASKED_RENDERER_WEBGL)) : false;
  const renderer = new THREE.WebGLRenderer({ antialias: !lento, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(lento ? 1 : Math.min(devicePixelRatio, 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  lienzo.appendChild(renderer.domElement);
  const escena = new THREE.Scene(), camara = new THREE.PerspectiveCamera(26, 1, 0.05, 30);
  const libro = new THREE.Group(), giro = new THREE.Group(); giro.add(libro); escena.add(giro);
  const maxAni = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  let sucio = true;                                                            // hay que volver a dibujar

  /* Páginas: se decodifican en segundo plano y se suben a la GPU apenas llegan */
  const materiales = [], pedidas = new Set(), cola = [];
  const bitmaps = "createImageBitmap" in window;
  const textura = n => {
    if (n < 0 || n >= PAGS || pedidas.has(n)) return; pedidas.add(n);
    const url = `${RUTA}p${String(n).padStart(2, "0")}.webp`;
    const listo = t => {
      t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = maxAni; t.generateMipmaps = true;
      if (n % 2) { t.wrapS = THREE.RepeatWrapping; t.repeat.x = -1; t.offset.x = 1; }   // dorso: espejado para leerse bien
      const m = materiales[n]; m.map = t; m.color.set(0xffffff); m.needsUpdate = true;
      renderer.initTexture(t); sucio = true;
    };
    if (bitmaps) fetch(url).then(r => r.blob()).then(b => createImageBitmap(b, { imageOrientation: "flipY" }))
      .then(bmp => { const t = new THREE.Texture(bmp); t.flipY = false; t.needsUpdate = true; listo(t); }).catch(() => {});
    else new THREE.TextureLoader().load(url, listo);
  };
  /* Precarga tranquila del resto de las páginas, de a una, cuando el navegador está libre */
  const ocioso = window.requestIdleCallback || (f => setTimeout(f, 120));
  const precargar = () => { const n = cola.shift(); if (n === undefined) return; textura(n); ocioso(precargar, { timeout: 1500 }); };

  /* Hojas: geometría con columnas para poder curvarla */
  const hojas = [];
  for (let i = 0; i < HOJAS; i++) {
    const geo = new THREE.PlaneGeometry(W, H, SEG, 1); geo.translate(W / 2, 0, 0);
    geo.setAttribute("color", new THREE.Float32BufferAttribute(new Float32Array(geo.attributes.position.count * 3).fill(1), 3));
    geo.attributes.position.setUsage(THREE.DynamicDrawUsage); geo.attributes.color.setUsage(THREE.DynamicDrawUsage);
    const mf = new THREE.MeshBasicMaterial({ color: 0xf6efd6, vertexColors: true, side: THREE.FrontSide });
    const md = new THREE.MeshBasicMaterial({ color: 0xf6efd6, vertexColors: true, side: THREE.BackSide });
    materiales[2 * i] = mf; materiales[2 * i + 1] = md;
    const g = new THREE.Group(), a = new THREE.Mesh(geo, mf), b = new THREE.Mesh(geo, md);
    a.frustumCulled = b.frustumCulled = false; g.add(a, b); libro.add(g);
    const col = new Int16Array(geo.attributes.position.count);
    for (let v = 0; v < col.length; v++) col[v] = Math.round(((geo.attributes.position.array[v * 3]) / W) * SEG);
    hojas.push({ g, geo, col, p: 0, meta: 0, ult: -1 });
  }
  /* Sombra del lomo */
  const cv = document.createElement("canvas"); cv.width = 256; cv.height = 4;
  const cg = cv.getContext("2d"), gr = cg.createLinearGradient(0, 0, 256, 0);
  gr.addColorStop(0, "rgba(40,10,30,0)"); gr.addColorStop(0.5, "rgba(40,10,30,.28)"); gr.addColorStop(1, "rgba(40,10,30,0)");
  cg.fillStyle = gr; cg.fillRect(0, 0, 256, 4);
  const lomo = new THREE.Mesh(new THREE.PlaneGeometry(0.16, H), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(cv), transparent: true, depthWrite: false, opacity: 0 }));
  lomo.position.z = (HOJAS + 1) * ESP; libro.add(lomo);

  /* Curvar una hoja (solo si cambió): p = 0 apoyada a la derecha · 1 apoyada a la izquierda */
  const xs = new Float32Array(SEG + 1), zs = new Float32Array(SEG + 1), ks = new Float32Array(SEG + 1);
  const curvar = (h, i) => {
    const plano = h.p === 0 || h.p === 1;
    if (h.p !== h.ult) {
      const th = Math.PI * h.p, curva = Math.sin(th) * 0.85, pos = h.geo.attributes.position.array, col = h.geo.attributes.color.array;
      let x = 0, z = 0;
      for (let j = 0; j <= SEG; j++) {
        const s = j / SEG, ang = th - curva * s * s;
        if (j) { x += Math.cos(ang) * W / SEG; z += Math.sin(ang) * W / SEG; }
        xs[j] = x; zs[j] = z; ks[j] = plano ? 1 : 0.72 + 0.28 * Math.abs(Math.cos(ang));
      }
      for (let v = 0; v < h.col.length; v++) { const j = h.col[v]; pos[v * 3] = xs[j]; pos[v * 3 + 2] = zs[j]; col[v * 3] = col[v * 3 + 1] = col[v * 3 + 2] = ks[j]; }
      h.geo.attributes.position.needsUpdate = true; h.geo.attributes.color.needsUpdate = true; h.ult = h.p;
    }
    h.g.position.z = h.p < 0.5 ? (HOJAS - i) * ESP : i * ESP;
    h.g.renderOrder = plano ? 0 : 999;
  };

  /* Estado */
  let abiertas = 0, offX = -W / 2, rotX = 0, rotY = 0, mX = 0, mY = 0, visible = false, antes = 0;
  const ui = { cont: el.querySelector(".bz__contador"), barra: el.querySelector(".bz__barra"), ant: el.querySelector("[data-bz=ant]"), sig: el.querySelector("[data-bz=sig]") };
  const rotulo = () => abiertas === 0 ? "Tapa" : abiertas === HOJAS ? "Contratapa" : `Páginas ${2 * abiertas} – ${2 * abiertas + 1} de ${PAGS}`;
  const ir = n => {
    abiertas = Math.max(0, Math.min(HOJAS, n));
    hojas.forEach((h, i) => { h.meta = i < abiertas ? 1 : 0; });
    for (let k = 2 * abiertas - 3; k <= 2 * abiertas + 4; k++) textura(k);      // primero las que se ven y las próximas
    ui.cont.textContent = (window.T || (x => x))(rotulo()); ui.barra.value = abiertas;
    ui.ant.disabled = abiertas === 0; ui.sig.disabled = abiertas === HOJAS; sucio = true;
  };
  window.bookzineIr = n => ir(n);

  /* Arrastrar una hoja, o clic en una mitad para pasar */
  let arr = null, rect = null;
  lienzo.addEventListener("pointerdown", e => {
    rect = lienzo.getBoundingClientRect();
    const der = e.clientX > rect.left + rect.width / 2, i = der ? abiertas : abiertas - 1;
    if (i < 0 || i >= HOJAS) return;
    arr = { i, der, x0: e.clientX, ancho: rect.width * 0.32, movio: false }; lienzo.setPointerCapture(e.pointerId);
  });
  lienzo.addEventListener("pointermove", e => {
    if (e.pointerType === "mouse") {                                          // inclinación suave siguiendo el mouse
      rect = rect || lienzo.getBoundingClientRect();
      mY = ((e.clientX - rect.left) / rect.width - 0.5) * 0.16; mX = ((e.clientY - rect.top) / rect.height - 0.5) * 0.1; sucio = true;
    }
    if (!arr) return;
    const dx = e.clientX - arr.x0; if (Math.abs(dx) > 6) arr.movio = true;
    const h = hojas[arr.i], q = Math.max(0, Math.min(1, (arr.der ? -dx : dx) / arr.ancho));
    h.meta = h.p = arr.der ? q : 1 - q; sucio = true;
  }, { passive: true });
  const soltar = () => {
    if (!arr) return;
    const h = hojas[arr.i];
    if (!arr.movio) ir(arr.der ? abiertas + 1 : abiertas - 1);
    else if (arr.der) ir(h.p > 0.3 ? abiertas + 1 : abiertas); else ir(h.p < 0.7 ? abiertas - 1 : abiertas);
    arr = null;
  };
  lienzo.addEventListener("pointerup", soltar); lienzo.addEventListener("pointercancel", soltar);
  lienzo.addEventListener("pointerleave", () => { mX = mY = 0; rect = null; sucio = true; });
  addEventListener("scroll", () => { rect = null; }, { passive: true });
  ui.ant.addEventListener("click", () => ir(abiertas - 1));
  ui.sig.addEventListener("click", () => ir(abiertas + 1));
  ui.barra.addEventListener("input", () => ir(+ui.barra.value));
  el.addEventListener("keydown", e => { if (e.key === "ArrowRight") { ir(abiertas + 1); e.preventDefault(); } if (e.key === "ArrowLeft") { ir(abiertas - 1); e.preventDefault(); } });
  el.querySelector("[data-bz=ampliar]").addEventListener("click", () => {
    const izq = abiertas > 0 ? 2 * abiertas - 1 : null, der = abiertas < HOJAS ? 2 * abiertas : null;
    window.abrirVisor && window.abrirVisor([izq, der].filter(n => n !== null).map(n => `${el.dataset.hd}p${String(n).padStart(2, "0")}.webp`), (window.T || (x => x))("Bookzine, " + rotulo()));
  });

  const ajustar = () => {
    const w = lienzo.clientWidth, h = lienzo.clientHeight; if (!w || !h) return;
    renderer.setSize(w, h, false); camara.aspect = w / h; camara.updateProjectionMatrix();
    const tan = Math.tan(THREE.MathUtils.degToRad(camara.fov / 2)), ancho = 2 * W * 1.22, alto = H * 1.3;
    camara.position.set(0, 0, Math.max(alto / (2 * tan), ancho / (2 * tan * camara.aspect))); camara.lookAt(0, 0, 0);
    rect = null; sucio = true;
  };
  new ResizeObserver(ajustar).observe(lienzo);
  let arranco = false;
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting; if (visible) sucio = true;
    if (visible && !arranco) {                                                // la precarga empieza recién cuando el libro está cerca
      arranco = true;
      for (let n = 0; n < PAGS; n++) cola.push(n);
      ocioso(precargar, { timeout: 2000 });
    }
  }, { rootMargin: "300px" }).observe(el);
  ir(0);

  const cerca = (a, b) => Math.abs(a - b) < 1e-4;
  renderer.setAnimationLoop(ms => {
    const dt = Math.min(0.05, (ms - antes) / 1000 || 0); antes = ms;
    if (!visible) return;
    let mueve = false;
    for (let i = 0; i < HOJAS; i++) {
      const h = hojas[i];
      if (!(arr && arr.i === i) && h.p !== h.meta) {
        const d = h.meta - h.p, paso = dt / (reducir ? 0.01 : 0.85) * (1 + Math.abs(abiertas - i) * 0.15) * (0.35 + 1.3 * Math.sin(Math.PI * Math.min(1, Math.max(0.05, h.p))));
        h.p = Math.abs(d) <= paso ? h.meta : h.p + Math.sign(d) * paso; mueve = true;
      }
      if (h.p !== h.ult) { curvar(h, i); mueve = true; }
    }
    const metaX = abiertas === 0 ? -W / 2 : abiertas === HOJAS ? W / 2 : 0, metaL = abiertas > 0 && abiertas < HOJAS ? 1 : 0;
    if (!cerca(offX, metaX)) { offX += (metaX - offX) * Math.min(1, dt * 4); mueve = true; } else offX = metaX;
    if (!cerca(lomo.material.opacity, metaL)) { lomo.material.opacity += (metaL - lomo.material.opacity) * Math.min(1, dt * 5); mueve = true; }
    if (!cerca(rotX, mX) || !cerca(rotY, mY)) { rotX += (mX - rotX) * Math.min(1, dt * 3); rotY += (mY - rotY) * Math.min(1, dt * 3); mueve = true; }
    if (!mueve && !sucio && !arr) return;                                      // nada cambió: no se dibuja
    hojas.forEach((h, i) => { if (h.ult < 0) curvar(h, i); });
    libro.position.x = offX; giro.rotation.set(-0.06 + rotX, rotY, 0);
    renderer.render(escena, camara); sucio = false;
  });
} catch (err) {
  console.error("Bookzine 3D:", err); respaldo();
} }
