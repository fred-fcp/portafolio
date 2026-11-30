/* Portafolio Fred — interacciones (sin dependencias) */
const $ = (s, c = document) => c.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
/* Flecha del Figma (Desktop - 2, "Siguiente proyecto") */
const FLECHA = `<svg viewBox="0 0 30 25" aria-hidden="true"><path fill="currentColor" d="M29.6334 13.3843L18.3838 24.6337C18.1492 24.8682 17.8311 25 17.4994 25C17.1677 25 16.8496 24.8682 16.6151 24.6337C16.3805 24.3992 16.2488 24.0811 16.2488 23.7494C16.2488 23.4177 16.3805 23.0996 16.6151 22.865L25.732 13.7499H1.24996C.918449 13.7499.600518 13.6182.366105 13.3838C.131692 13.1494 0 12.8315 0 12.5C0 12.1685.131692 11.8506.366105 11.6162C.600518 11.3818.918449 11.2501 1.24996 11.2501H25.732L16.6151 2.13495C16.3805 1.90041 16.2488 1.58231 16.2488 1.25063C16.2488.918939 16.3805.600837 16.6151.3663C16.8496.131762 17.1677 0 17.4994 0C17.8311 0 18.1492.131762 18.3838.3663L29.6334 11.6157C29.7496 11.7318 29.8418 11.8696 29.9047 12.0213C29.9676 12.1731 30 12.3357 30 12.5C30 12.6643 29.9676 12.8269 29.9047 12.9786C29.8418 13.1304 29.7496 13.2682 29.6334 13.3843Z"/></svg>`;

/* ---------- Header (igual al componente Header del Figma) ---------- */
$("#cabecera").outerHTML = `
<header class="cabecera">
  <div class="contenedor cabecera__fila">
    <a class="cabecera__logo" href="index.html#inicio" aria-label="Inicio"><img src="assets/figma/logo.svg" alt="Fred"></a>
    <button class="menu__boton" aria-expanded="false" aria-controls="menu">Menú
      <svg width="26" height="26" viewBox="0 0 28 28" fill="none"><path d="M4 9h20M4 19h14" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg></button>
    <nav class="menu" id="menu">
      <a href="index.html#proyectos">Proyectos</a>
      <a class="f-poppins" href="${CONTACTO.cv}" data-cv>cv</a>
      <a href="${CONTACTO.behance}" target="_blank" rel="noopener">Behance</a>
      <a href="index.html#sobre-mi">Sobre mí</a>
      <a class="boton boton--naranja" href="index.html#contacto" data-hover="¿Estás listo?">Escribime</a>
    </nav>
  </div>
</header>`;
const btnMenu = $(".menu__boton"), menu = $("#menu");
btnMenu.addEventListener("click", () => btnMenu.setAttribute("aria-expanded", menu.classList.toggle("abierto")));
menu.addEventListener("click", e => e.target.closest("a") && menu.classList.remove("abierto"));

/* ---------- Footer ---------- */
$("#pie").outerHTML = `
<footer class="pie">
  <div class="contenedor">
    <div class="pie__arriba">
      <div class="pie__cta">
        <p>Hagamos algo juntos</p>
        <a class="boton boton--naranja" href="mailto:${CONTACTO.mail}" data-hover="¿Estás listo?">Escribime</a>
      </div>
      <div><h4>Navegación</h4><ul>
        <li><a href="index.html#proyectos">Proyectos</a></li>
        <li><a href="index.html#sobre-mi">Sobre mí</a></li>
        <li><a href="${CONTACTO.cv}" data-cv>cv</a></li>
        <li><a href="${CONTACTO.behance}" target="_blank" rel="noopener">Behance</a></li></ul></div>
      <div><h4>Contacto</h4><ul>
        <li><a href="mailto:${CONTACTO.mail}">${CONTACTO.mail}</a></li>
        <li><a href="${CONTACTO.whatsapp}" target="_blank" rel="noopener">${CONTACTO.telefono}</a></li>
        <li><a href="${CONTACTO.instagramUrl}" target="_blank" rel="noopener">${CONTACTO.instagram}</a></li>
        <li><a href="${CONTACTO.linkedin}" target="_blank" rel="noopener">LinkedIn</a></li></ul></div>
    </div>
    <div class="pie__abajo">
      <span>© ${new Date().getFullYear()} Fred · Diseñador gráfico · Buenos Aires</span>
      <button type="button" data-arriba>Volver arriba ↑</button>
    </div>
  </div>
</footer>`;

/* ---------- Home: título animado, categorías, bloques y contacto ---------- */
const titulo = $(".hero__titulo");
if (titulo) titulo.innerHTML = [..."PORTAFOLIO"].map((l, i) => `<span aria-hidden="true" style="--i:${i}">${l}</span>`).join("");

/* Proyectos (Figma Page 1): solapas de texto + bloques a todo el ancho con placeholder */
const cats = $("#categorias");
if (cats && typeof HOME_PROYECTOS !== "undefined") cats.innerHTML = HOME_PROYECTOS.filter(b => b.solapa).map(b => `<a href="#p-${b.id}">${esc(b.solapa)}</a>`).join("");

const bloques = $("#bloques");
if (bloques && typeof HOME_PROYECTOS !== "undefined") bloques.innerHTML = HOME_PROYECTOS.map(b => {
  const p = PROYECTOS.find(x => x.id === b.id);
  const estilo = `--alto:${b.alto}px;--top:${b.top}px;background:${b.fondo}`;
  if (!b.titulo || !p) return `<div class="bloque-proyecto bloque-proyecto--vacio" style="${estilo}" aria-hidden="true"></div>`;
  const portadas = p.portadas || (p.imagen ? [[p.imagen, p.posicion]] : []);
  return `<a class="bloque-proyecto${portadas.length ? " con-imagen" : b.fondo !== "#D9D9D9" ? " bloque-proyecto--color" : ""}" id="p-${b.id}" href="proyecto.html?p=${b.id}" data-nombre="${esc(p.nombre)}" style="${estilo}">
    ${portadas.map(([src, pos], i) => `<img class="imagen${i ? "" : " activa"}" src="${src}" alt="${i ? "" : "Portada de " + esc(p.nombre)}" loading="${i ? "lazy" : "eager"}" style="object-position:${pos || "center"}">`).join("")}
    <div class="contenedor"><h3 style="width:${b.ancho}px">${esc(b.titulo)}</h3><span class="boton ${b.boton === "negro" ? "boton--negro" : "boton--naranja"}">ver más</span></div>
  </a>`;
}).join("");

const cl = $("#contacto-lista");
if (cl) cl.innerHTML = `
  <a href="mailto:${CONTACTO.mail}"><img src="assets/figma/icono-mail.svg" alt="">${CONTACTO.mail}</a>
  <a href="${CONTACTO.whatsapp}" target="_blank" rel="noopener"><img src="assets/figma/icono-whatsapp.svg" alt="">${CONTACTO.telefono}</a>
  <a href="${CONTACTO.instagramUrl}" target="_blank" rel="noopener"><img src="assets/figma/icono-instagram.svg" alt="">${CONTACTO.instagram}</a>
  <a href="${CONTACTO.linkedin}" target="_blank" rel="noopener"><img src="assets/figma/icono-linkedin.svg" alt="">${CONTACTO.linkedinNombre}</a>`;

/* ---------- Caso de estudio ---------- */
const caso = $("#caso");
if (caso) {
  const idx = Math.max(0, PROYECTOS.findIndex(p => p.id === new URLSearchParams(location.search).get("p")));
  const p = PROYECTOS[idx], sig = PROYECTOS[(idx + 1) % PROYECTOS.length];
  const ph = t => `<div class="placeholder">${esc(t)}</div>`;
  /* item de galería: ruta de imagen/video o texto de placeholder */
  const item = x => /\.(mp4|webm)$/.test(x) ? `<video src="${x}" autoplay muted loop playsinline></video>`
    : x.startsWith("assets/") ? `<img src="${x}" alt="" loading="lazy">` : ph(x);
  document.title = `${p.nombre} · Fred`;
  if (p.id === "bombon-gala") caso.innerHTML = casoBombon(p, sig); else caso.innerHTML = `
  <section class="contenedor caso__intro">
    <a class="boton volver" href="index.html#p-${p.id}">← Volver a proyectos</a>
    <p class="caso__rotulo">${esc(p.categoria)} · Proyecto académico · ${esc(p.catedra)}</p>
    <h1 class="caso__titulo">${esc(p.nombre)}</h1>
    <p style="max-width:52ch">${esc(p.resumen)}</p>
    <dl class="ficha">${Object.entries(p.ficha).map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
    ${p.enlaces ? `<div style="display:flex;gap:16px;flex-wrap:wrap">${p.enlaces.map(([t, u]) => `<a class="boton" href="${u}" target="_blank" rel="noopener">${esc(t)} ↗</a>`).join("")}</div>` : ""}
  </section>
  <div class="media-alta">${p.imagen ? `<img src="${p.imagen}" alt="Portada de ${esc(p.nombre)}" style="width:100%;height:100%;object-fit:cover;object-position:${p.posicion || "center"}">` : ph("Imagen principal · " + p.nombre)}</div>
  <section class="seccion contenedor">
    <div class="resumen">
      <div class="revelar"><b>01</b><h3>Proyecto</h3><p>${esc(p.desafio)}</p></div>
      <div class="revelar"><b>02</b><h3>La propuesta</h3><p>${esc(p.solucion)}</p></div>
    </div>
    ${p.nota ? `<p style="margin-top:40px;font-size:16px">* ${esc(p.nota)}</p>` : ""}
  </section>
  ${p.caja3d ? `<section class="seccion contenedor caja3d-sec" style="padding-top:0">
    <h2 class="titulo-mono">LA CAJA EN 3D</h2>
    <div class="caja3d" id="caja3d" data-ruta="${p.caja3d.ruta}" data-medidas="${p.caja3d.medidas.join(",")}"><p class="caja3d__ayuda">Arrastrala para girarla</p></div>
  </section>` : ""}
  <section class="seccion proceso" style="padding-top:0">
    <div class="contenedor">
      <h2 class="titulo-mono">PIEZAS</h2>
      ${p.cita ? `<blockquote class="cita revelar">“${esc(p.cita)}”</blockquote>` : ""}
      ${p.proceso.map(([t, d, imgs, modo]) => `<div class="bloque revelar${modo ? " bloque--" + modo : ""}"><div><h3>${esc(t)}</h3><p>${esc(d)}</p></div>${modo === "paleta"
        ? `<div class="paleta">${(p.paleta || []).map(([n, h]) => `<div><i style="background:${h}"></i>${n}<small>${h}</small></div>`).join("")}</div>`
        : `<div class="bloque__imgs">${imgs.map(item).join("")}</div>`}</div>`).join("")}
    </div>
  </section>
  <div class="siguiente-fila"><a class="siguiente" href="proyecto.html?p=${sig.id}" data-nombre="${esc(sig.nombre)}" aria-label="Siguiente proyecto: ${esc(sig.nombre)}">Siguiente proyecto${FLECHA}</a></div>`;
}

/* ---------- Links de CV ---------- */
document.querySelectorAll("[data-cv]").forEach(a => { if (CONTACTO.cv !== "#") a.download = ""; });

/* ---------- Transición con cortina al abrir un proyecto ---------- */
const cortina = $(".cortina");
if (sessionStorage.getItem("cortina")) { sessionStorage.removeItem("cortina"); cortina.classList.add("sale"); }
document.addEventListener("click", e => {
  const a = e.target.closest("a[data-nombre]");
  if (!a || e.metaKey || e.ctrlKey || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  e.preventDefault();
  cortina.classList.remove("sale");
  cortina.firstElementChild.textContent = a.dataset.nombre;
  requestAnimationFrame(() => cortina.classList.add("entra"));
  sessionStorage.setItem("cortina", "1");
  setTimeout(() => (location.href = a.href), 750);
});
addEventListener("pageshow", e => e.persisted && cortina.classList.remove("entra", "sale"));

/* ---------- Aparición al hacer scroll ---------- */
const io = new IntersectionObserver(es => es.forEach(en => en.isIntersecting && (en.target.classList.add("visible"), io.unobserve(en.target))), { threshold: .15 });
document.querySelectorAll(".revelar").forEach(el => io.observe(el));

/* ---------- Carpeta de proyectos con solapas ---------- */
const carpeta = $("#carpeta");
if (carpeta && typeof CARPETA !== "undefined") {
  const X = [0, 143, 323, 519], W = [245, 245, 245, 345];   // posiciones de las solapas en Figma
  const solapas = $(".carpeta__solapas", carpeta), panel = $(".carpeta__panel", carpeta);
  solapas.innerHTML = CARPETA.map((c, i) => `<button class="solapa" role="tab" id="sol-${c.id}" aria-controls="panel-carpeta" style="--c:${c.color};left:${X[i]}px;width:${W[i]}px"><span>${esc(c.solapa)}</span></button>`).join("");
  panel.id = "panel-carpeta";
  panel.innerHTML = `<div class="carpeta__imgs"></div><h3 class="carpeta__titulo"></h3><a class="boton boton--negro" href="#">ver más</a>`;
  const botones = [...solapas.children];
  const activar = (n, animar = true) => {
    const c = CARPETA[n], p = PROYECTOS.find(x => x.id === c.id);
    /* orden de apilado: la activa arriba; las demás se apilan hacia ella */
    const z = botones.map((_, i) => i === n ? 10 : i < n ? 1 + i : 9 - i);
    /* geometría: si una solapa queda arriba de la anterior, se corre para no tapar su etiqueta (como en Figma) */
    const L = [...X], A = [...W], ult = X.length - 1;
    botones.forEach((b, i) => {
      b.style.zIndex = z[i]; b.style.setProperty("--z", z[i]);
      b.classList.toggle("activa", i === n); b.setAttribute("aria-selected", i === n);
      const span = b.firstElementChild, lw = span.offsetWidth;
      const vl = i > 0 && z[i - 1] > z[i] ? L[i - 1] + A[i - 1] : L[i];   // borde izquierdo visible
      let izq;
      if (i < ult && z[i + 1] > z[i]) {            // la de la derecha la tapa: etiqueta a la izquierda
        izq = vl + 36;
        const necesita = izq + lw + 10;
        if (necesita > L[i + 1]) { A[i + 1] -= necesita - L[i + 1]; L[i + 1] = necesita; }
      } else izq = vl + (L[i] + A[i] - vl - lw) / 2; // centrada en lo visible
      b.style.left = L[i] + "px"; b.style.width = A[i] + "px";
      span.style.left = Math.max(12, izq - L[i]) + "px";
    });
    panel.style.setProperty("--p", c.panel);
    panel.setAttribute("aria-labelledby", "sol-" + c.id);
    const url = `proyecto.html?p=${c.id}`;
    const imgs = $(".carpeta__imgs", panel), tit = $(".carpeta__titulo", panel), ver = $(".boton", panel);
    imgs.innerHTML = c.imgs.map((src, k) => `<a href="${url}" data-nombre="${esc(p.nombre)}" style="--k:${k}" tabindex="-1"><img src="assets/proyectos/${src}.webp" alt="${esc(p.nombre)} · imagen ${k + 1}"></a>`).join("");
    tit.innerHTML = p.titulo.replace(/<br>/g, " ");
    if (animar) { tit.style.animation = "none"; tit.offsetWidth; tit.style.animation = ""; }
    ver.href = url; ver.dataset.nombre = p.nombre;
  };
  botones.forEach((b, i) => b.addEventListener("click", () => activar(i)));
  document.fonts.ready.then(() => activar(0, false));
  activar(0, false);
}

/* ---------- Botones: estructura de capas para el efecto de hover ---------- */
document.querySelectorAll(".boton").forEach(b => {
  if (b.querySelector(".boton__txt")) return;
  const t = b.textContent.trim();
  b.innerHTML = `<span class="boton__bg" aria-hidden="true"><span class="boton__capas"><span class="boton__capa boton__capa--1"></span><span class="boton__capa boton__capa--2"></span><span class="boton__capa boton__capa--3"></span></span></span><span class="boton__txt"><span class="boton__txt-a">${t}</span><span class="boton__txt-b" aria-hidden="true">${b.dataset.hover || t}</span></span>`;
});

/* ---------- Página de Bombón Gala (Figma Page 1 · Desktop - 2) ---------- */
function casoBombon(p, sig) {
  const B = "assets/proyectos/bombon/";
  const pos = (x, y, w, h) => `style="--x:${x};--y:${y}${w ? ";--w:" + w : ""}${h ? ";--h:" + h : ""}"`;
  const colores = [["BORDÓ", "#6B1E2E", "#F3EAD8"], ["CHOCOLATE", "#4A2C22", "#F3EAD8"], ["MARFIL", "#F3EAD8"], ["FRAMBUESA", "#D9476A"], ["LAVANDA", "#B7A3D6"], ["PISTACHO", "#9DB96A"]];
  return `
  <section class="bg" aria-label="${p.nombre}">
    <div class="bg__lienzo">
      <div class="bg__fondo" style="--y:466;--h:1385"></div>
      <div class="bg__fondo" style="--y:3271;--h:692"></div>
      <img class="bg__el bg__hero" ${pos(236, 58, 680, 501)} src="${B}hero.webp" alt="Bombón Gala sabor frambuesa">
      <h1 class="bg__el bg__t bg__nombre" ${pos(885, 102)}>BOMBÓN GALA</h1>
      <p class="bg__el bg__p" ${pos(890, 171, 331)}>Packaging premium para un bombón helado con ingredientes de los valles de Serbia, una experiencia sensorial que se destaca en góndola.</p>
      <div class="bg__el bg__apps" ${pos(890, 335)}>
        <img src="assets/figma/app-illustrator.svg" alt="Illustrator"><img src="assets/figma/app-photoshop.svg" alt="Photoshop"><img class="bg__gemini" src="assets/figma/app-gemini.svg" alt="Gemini">
      </div>

      <div class="bg__el bg__logo" ${pos(401, 664, 500, 247)} data-svg="${B}logo-gala.svg" role="img" aria-label="Logo Bombón Gala"><img src="${B}logo-gala.svg" alt=""></div>
      <div class="bg__el bg__bloque" ${pos(951, 707, 250)}><h2 class="bg__t">LOGO</h2><p class="bg__p">Un logotipo con serifa clásica que transmite tradición y exclusividad.</p></div>

      <div class="bg__el bg__fila" ${pos(359, 1091)}><h2 class="bg__t" style="width:calc(257 * var(--u))">PROYECTO</h2>
        <p class="bg__p" style="width:calc(474 * var(--u))">Diseñar el envase de un <b>producto nuevo de categoría premium</b> que tiene que diferenciarse en la góndola de la cadena de frío frente a otros de su misma categoría. Un gusto premium para adultos, que justifique su lugar en el sector gourmet.</p></div>
      <div class="bg__el bg__caja3d" id="caja3d" ${pos(294, 1279, 892, 725)} data-ruta="${p.caja3d.ruta}" data-medidas="${p.caja3d.medidas.join(",")}" role="img" aria-label="Caja de Bombón Gala en 3D, se puede girar arrastrando"></div>

      <div class="bg__el bg__fila" ${pos(327, 2109)}><h2 class="bg__t" style="width:calc(297 * var(--u))">PROPUESTA</h2>
        <p class="bg__p" style="width:calc(491 * var(--u))">Un <b>producto con historia</b>, ingredientes recolectados en los valles de Serbia, ilustraciones de su arquitectura junto al bombón y una paleta cálida que <b class="semi">transmite tradición y cercanía</b>. No se vende solo un bombón, se vende una experiencia sensorial.</p></div>

      <div class="bg__el bg__paleta" style="--y:2408">${colores.map(([n, c, t]) => `<div style="--c:${c}${t ? ";color:" + t : ""}">${n}<small>${c}</small></div>`).join("")}</div>

      <img class="bg__el" ${pos(171, 2891, 658, 528)} src="${B}caja-lavanda.webp" alt="Caja sabor lavanda y miel" loading="lazy">
      <img class="bg__el" ${pos(681, 2925, 588, 447)} src="${B}bombon-lavanda.webp" alt="Bombón lavanda y miel" loading="lazy">
      <div class="bg__el bg__fila bg__fila--var" ${pos(381, 3407)}><h2 class="bg__t" style="width:calc(314 * var(--u))">VARIANTES DE SABOR</h2>
        <p class="bg__p" style="width:calc(357 * var(--u))">Lavanda y Miel / Pistacho Intense, como variantes. <b>Misma estructura</b><span class="nar">, un </span><b>color e ilustración</b> por sabor para <b>reconocerlos al instante.</b></p></div>
      <img class="bg__el" ${pos(135, 3535, 694, 529)} src="${B}caja-pistacho.webp" alt="Caja sabor pistacho intense" loading="lazy">
      <img class="bg__el" ${pos(667, 3596, 565, 468)} src="${B}bombon-pistacho.webp" alt="Bombón pistacho intense" loading="lazy">

      <h2 class="bg__el bg__t" ${pos(606, 4194)}>DIELINE</h2>
      <div class="bg__el bg__dieline" ${pos(233, 4243, 984, 1130)}><img src="${B}dieline.webp" alt="Dieline desplegado de la caja" loading="lazy"></div>

      <div class="bg__el bg__fotos" style="--y:5454">
        <img src="${B}gondola-afiche.webp" alt="Afiche de Bombón Gala en la vidriera del supermercado" loading="lazy">
        <img src="${B}gondola-persona.webp" alt="Persona eligiendo Bombón Gala en la heladera" loading="lazy">
      </div>
    </div>
  </section>
  <div class="siguiente-fila"><a class="siguiente" href="proyecto.html?p=${sig.id}" data-nombre="${esc(sig.nombre)}" aria-label="Siguiente proyecto: ${esc(sig.nombre)}">Siguiente proyecto${FLECHA}</a></div>`;
}

/* Dieline: lupa sobre la imagen y recuadro con el zoom al lado del cursor */
document.querySelectorAll(".bg__dieline").forEach(d => {
  const img = d.querySelector("img"), Z = 3;
  const lupa = document.createElement("div"); lupa.className = "bg__lupa"; d.append(lupa);
  const panel = document.createElement("div"); panel.className = "bg__zoom"; panel.setAttribute("aria-hidden", "true"); document.body.append(panel);
  panel.style.backgroundImage = `url("${img.currentSrc || img.src}")`;
  const mover = e => {
    const r = d.getBoundingClientRect(), P = panel.offsetWidth, L = P / Z;
    lupa.style.width = lupa.style.height = L + "px";
    const x = Math.min(Math.max(e.clientX - r.left - L / 2, 0), r.width - L);
    const y = Math.min(Math.max(e.clientY - r.top - L / 2, 0), r.height - L);
    lupa.style.transform = `translate(${x}px, ${y}px)`;
    panel.style.backgroundSize = `${r.width * Z}px ${r.height * Z}px`;
    panel.style.backgroundPosition = `${-x * Z}px ${-y * Z}px`;
    /* el recuadro va al costado libre del cursor, sin taparlo */
    const g = L / 2 + 24, izq = e.clientX + g + P < innerWidth ? e.clientX + g : e.clientX - g - P;
    panel.style.left = izq + "px";
    panel.style.top = Math.min(Math.max(e.clientY - P / 2, 90), innerHeight - P - 20) + "px";
  };
  d.addEventListener("pointerenter", e => { if (e.pointerType !== "mouse") return; d.classList.add("zoom"); panel.classList.add("ver"); mover(e); });
  d.addEventListener("pointermove", e => { if (e.pointerType === "mouse") mover(e); });
  d.addEventListener("pointerleave", () => { d.classList.remove("zoom"); panel.classList.remove("ver"); });
});
