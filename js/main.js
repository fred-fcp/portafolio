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
      <a class="f-poppins" href="${window.IDIOMA === "en" ? CONTACTO.cvEn : CONTACTO.cv}" target="_blank" rel="noopener" data-cv>cv</a>
      <a href="${CONTACTO.behance}" target="_blank" rel="noopener">Behance</a>
      <a href="index.html#sobre-mi">Sobre mí</a>
      <a class="boton boton--naranja" href="index.html#contacto" data-hover="¿Estás listo?">Escribime</a>
      <a class="idioma" href="?lang=${window.IDIOMA === "en" ? "es" : "en"}${location.search.includes("p=") ? "&p=" + new URLSearchParams(location.search).get("p") : ""}" hreflang="${window.IDIOMA === "en" ? "es" : "en"}" aria-label="${window.IDIOMA === "en" ? "Ver en español" : "View in English"}">${window.IDIOMA === "en" ? "ES" : "EN"}</a>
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
        <li><a href="${window.IDIOMA === "en" ? CONTACTO.cvEn : CONTACTO.cv}" target="_blank" rel="noopener" data-cv>CV</a></li>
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
    ${portadas.map(([src, pos], i) => /\.mp4$/.test(src)
      ? `<video class="imagen${i ? "" : " activa"}" src="${src}" autoplay muted loop playsinline preload="metadata" aria-label="Portada de ${esc(p.nombre)}" style="object-position:${pos || "center"}"></video>`
      : `<img class="imagen${i ? "" : " activa"}" src="${src}" alt="${i ? "" : "Portada de " + esc(p.nombre)}" loading="${i ? "lazy" : "eager"}" style="object-position:${pos || "center"}">`).join("")}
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
  if (p.id === "bombon-gala") caso.innerHTML = casoBombon(p, sig); else if (p.id === "raiz") caso.innerHTML = casoRaiz(p, sig); else if (p.id === "jardin-botanico") caso.innerHTML = casoJardin(p, sig); else if (p.id === "cruce-urbano") caso.innerHTML = casoCruce(p, sig); else if (p.id === "bookzine") caso.innerHTML = casoBookzine(p, sig); else caso.innerHTML = `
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
    ${p.aclaracion ? `<p style="margin-top:40px;font-size:16px">* ${esc(p.aclaracion)}</p>` : ""}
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
  ${filaSiguiente(p, sig)}`;
  /* Ficha del proyecto (tipo, rol y desafío): se inserta debajo del encabezado y corre hacia abajo lo que sigue */
  if (p.caso) insertarFicha(p.caso);
  /* Arriba de todo: volver al proyecto anterior (el primero no tiene) */
  const ant = PROYECTOS[idx - 1];
  if (ant) caso.insertAdjacentHTML("afterbegin", `<div class="anterior-fila"><a class="siguiente siguiente--ant" href="proyecto.html?p=${ant.id}" data-nombre="${esc(ant.nombre)}" aria-label="Proyecto anterior: ${esc(ant.nombre)}">${FLECHA}Proyecto anterior</a></div>`);
}

/* ---------- Links de CV ---------- */
/* El CV se abre en una pestaña nueva (desde ahí se puede ver o descargar) */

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
    tit.textContent = (window.T || (x => x))(p.titulo.replace(/<br>/g, " "));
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

/* Fila final: proyecto anterior (no en el primero) · nota de cátedra · siguiente proyecto */
function filaSiguiente(p, sig) {
  const i = PROYECTOS.indexOf(p), ant = i > 0 ? PROYECTOS[i - 1] : null;
  const anterior = ant ? `<a class="siguiente siguiente--ant" href="proyecto.html?p=${ant.id}" data-nombre="${esc(ant.nombre)}" aria-label="Proyecto anterior: ${esc(ant.nombre)}">${FLECHA}Proyecto anterior</a>` : "";
  return `<div class="siguiente-fila">${anterior}${notaCatedra(p)}<a class="siguiente" href="proyecto.html?p=${sig.id}" data-nombre="${esc(sig.nombre)}" aria-label="Siguiente proyecto: ${esc(sig.nombre)}">Siguiente proyecto${FLECHA}</a></div>`;
}

/* Nota de cátedra junto a "Siguiente proyecto" */
function procesoBloque(p) {
  const pr = p.evolucion; if (!pr) return "";
  return `<section class="proceso" aria-labelledby="proceso-t">
    <div class="proceso__cab"><h2 class="proceso__t" id="proceso-t">PROCESO</h2><p class="proceso__p">${esc(pr.texto)}</p></div>
    ${pr.grupos.map(([nombre, items, modo]) => `<div class="proceso__grupo${modo === "simple" ? " es-simple" : ""}">
      <h3 class="proceso__sub">${esc(nombre)}</h3>
      <ol class="proceso__tira" style="--n:${items.length}">${items.map(([src, pie, tipo = ""], i) => `<li class="proceso__paso${tipo.includes("final") ? " es-final" : ""}">
        <figure><div class="proceso__marco${tipo.includes("foto") ? " es-foto" : ""}"><img src="${src}" alt="${esc(pie)}" loading="lazy"></div>${modo === "simple" ? "" : `
        <figcaption><span>${String(i + 1).padStart(2, "0")}</span>${esc(pie)}</figcaption>`}</figure></li>`).join("")}</ol>
    </div>`).join("")}
  </section>`;
}

function notaCatedra(p) { return p.nota ? `<p class="siguiente-nota">${esc(p.nota)}</p>` : ""; }

/* ---------- Página del Bookzine: libro 3D + sumario + recorrido editorial ---------- */
function casoBookzine(p, sig) {
  const B = "assets/proyectos/bookzine/", pg = n => `${B}p${String(n).padStart(2, "0")}.webp`, mini = n => `${B}t/p${String(n).padStart(2, "0")}.webp`;
  const pos = (x, y, w) => `style="--x:${x};--y:${y}${w ? ";--w:" + w : ""}"`;
  /* Sumario: [número, título, autor, hojas abiertas para mostrar esa doble página, página de vista previa] */
  const SUMARIO = [
    ["01", "El espacio resistente de las letras", "Ale Firszt · Editorial", 1, 2],
    ["07", "Principios fundamentales de la tipografía", "Stanley Morison", 3, 6],
    ["18", "Contenido fotográfico", "Chema Madoz", 9, 18],
    ["24", "Arca de Noé tipográfica", "Miscelánea de signos y glifos", 12, 23],
    ["32", "Alicia en el país de las maravillas", "Lewis Carroll · Una merienda de locos", 16, 32]
  ];
  const DOBLES = [[5, 6, "Principios fundamentales de la tipografía"], [17, 18, "Chema Madoz"], [23, 24, "Arca de Noé tipográfica"], [25, 26, "Acentos diacríticos y símbolos monetarios"], [27, 28, "Accesorios de puntuación"], [31, 32, "Alicia en el país de las maravillas"], [35, 36, "Una merienda de locos"]];
  const COLORES = [["Bordó", "#4E0832"], ["Violeta", "#672A7E"], ["Oliva", "#A59E3C"], ["Amarillo", "#FDE194"], ["Crema", "#FDF8DF"]];
  return `
  <section class="bg bz" aria-label="${p.nombre}">
    <div class="bg__lienzo" style="--alto:330">
      <h1 class="bg__el bg__t" ${pos(193, 76)}>BOOKZINE</h1>
      <div class="bg__el bg__apps bz__apps" ${pos(1010, 75)}>
        <img src="assets/figma/app-indesign.svg" alt="InDesign"><img src="assets/figma/app-illustrator.svg" alt="Illustrator"><img src="assets/figma/app-photoshop.svg" alt="Photoshop">
      </div>
      <p class="bg__el bg__p" ${pos(193, 167, 600)}>Revista de <b>tipografía, cultura y diseño</b>. Cuarenta páginas que recorren los principios de la tipografía, una miscelánea de signos, la fotografía de Chema Madoz y una merienda de locos en el país de las maravillas.</p>
    </div>

    <div class="bz__escena" id="bookzine3d" data-ruta="${B}t/" data-hd="${B}" tabindex="0" aria-label="Bookzine en 3D. Pasá las páginas con clic, arrastrando o con las flechas del teclado.">
      <p class="bz__ayuda">Arrastrá la esquina o hacé clic para pasar de página</p>
      <div class="bz__lienzo"></div>
      <div class="bz__plano" aria-hidden="true"></div>
      <div class="bz__ctrl">
        <button type="button" data-bz="ant" aria-label="Página anterior">${FLECHA}</button>
        <span class="bz__contador" aria-live="polite">Tapa</span>
        <button type="button" data-bz="sig" aria-label="Página siguiente">${FLECHA}</button>
        <input class="bz__barra" type="range" min="0" max="20" value="0" step="1" aria-label="Ir a la página">
        <button type="button" class="bz__ampliar" data-bz="ampliar">Ampliar</button>
      </div>
    </div>

    <div class="bz__bloque">
      <h2 class="bg__t">SUMARIO</h2>
      <ol class="bz__sumario">${SUMARIO.map(([n, t, a, hoja, prev]) => `
        <li><button type="button" data-hoja="${hoja}" data-prev="${B}t/p${String(prev).padStart(2, "0")}.webp"><span class="bz__num">${n}</span><span class="bz__tit">${t}</span><span class="bz__aut">${a}</span>${FLECHA}</button></li>`).join("")}
      </ol>
      <img class="bz__preview" alt="" aria-hidden="true">
    </div>

    <div class="bz__recorrido">
      <div class="bz__pista">
        <div class="bz__intro"><h2 class="bg__t">DOBLE<br>PÁGINA</h2><p class="bg__p">Una grilla clásica que se rompe con ilustración, glifos a gran escala y la fotografía de Chema Madoz. Cada sección tiene su propio clima de color.</p></div>
        ${DOBLES.map(([a, b, t]) => `<figure class="bz__doble"><div>${[a, b].map((n, k) => `<img src="${mini(n)}" data-hd="${pg(n)}" width="708" height="1000" alt="${t}, página ${k ? "derecha" : "izquierda"}" loading="lazy" decoding="async">`).join("")}</div><figcaption>${t}</figcaption></figure>`).join("")}
      </div>
    </div>

    <div class="bz__grilla">
      <div class="bz__grilla-txt">
        <p class="bz__rotulo">Proceso</p>
        <h2 class="bg__t">LA GRILLA</h2>
        <p class="bg__p">Debajo de cada página hay una <b>grilla modular</b> que sostiene el hilo común entre secciones muy distintas. Arrastrá la línea para ver cómo se apoya el diseño sobre ella.</p>
        <dl class="bz__specs">
          <div><dt>Formato</dt><dd>A4 · doble página A3</dd></div>
          <div><dt>Columnas</dt><dd>10 por página</dd></div>
          <div><dt>Medianil</dt><dd>12 pt</dd></div>
          <div><dt>Módulo</dt><dd>7P7p de alto, con línea de base</dd></div>
          <div><dt>Márgenes</dt><dd>Sup. 4P8p · Inf. 5P10p · Ext. 4P8p · Lomo 2P4p</dd></div>
        </dl>
        <div class="bz__grilla-tabs" role="tablist" aria-label="Elegir doble página">${[[5, 6, "Principios"], [17, 18, "Chema Madoz"], [23, 24, "Arca de Noé"], [31, 32, "Alicia"]].map(([a, b, t], i) => `<button type="button" role="tab" aria-selected="${!i}" data-a="${mini(a)}" data-b="${mini(b)}">${t}</button>`).join("")}</div>
      </div>
      <div class="bz__comparar" style="--corte:55%">
        <div class="bz__comparar-pags"><img src="${mini(5)}" width="708" height="1000" alt="Doble página del Bookzine, izquierda" loading="lazy" decoding="async"><img src="${mini(6)}" width="708" height="1000" alt="Doble página del Bookzine, derecha" loading="lazy" decoding="async"></div>
        <img class="bz__comparar-grilla" src="${B}grilla.webp" width="2546" height="1800" alt="" aria-hidden="true" loading="lazy">
        <input class="bz__comparar-barra" type="range" min="0" max="100" value="55" aria-label="Mostrar más o menos grilla">
        <span class="bz__comparar-linea" aria-hidden="true"></span>
      </div>
    </div>

    <div class="bz__tapas">
      <figure><img src="${pg(0)}" width="1273" height="1800" alt="Tapa del Bookzine" loading="lazy" decoding="async"><figcaption>Tapa</figcaption></figure>
      <div class="bz__tapas-txt"><h2 class="bg__t">TAPA Y<br>CONTRATAPA</h2><p class="bg__p">El logotipo <b>dibujado a mano</b> sobre el bordó de la marca y, atrás, el espécimen de la tipografía que recorre toda la revista.</p></div>
      <figure><img src="${pg(39)}" width="1273" height="1800" alt="Contratapa del Bookzine con el espécimen tipográfico" loading="lazy" decoding="async"><figcaption>Contratapa</figcaption></figure>
    </div>

    <div class="bz__paleta">${COLORES.map(([n, c]) => `<div style="--c:${c}"><span>${n}</span><small>${c}</small></div>`).join("")}</div>

    <div class="bz__staff"><h2 class="bg__t">EQUIPO</h2><p class="bg__p"><b>Diseño editorial y maquetación:</b> Fred Cedeño y Valentina Alario.<br>Edición 2026 · FADU, UBA.</p></div>
  </section>
  ${filaSiguiente(p, sig)}`;
}

/* ---------- Página de Cruce Urbano (Figma Page 1 · Desktop - 5) ----------
   Tramos con medidas de Figma (lienzo) + imágenes al corte que ocupan todo el ancho (flujo normal) */
function casoCruce(p, sig) {
  const B = "assets/proyectos/cruce/", IG = "https://www.instagram.com/cruce.urbano1/";
  const pos = (x, y, w, h) => `style="--x:${x};--y:${y}${w ? ";--w:" + w : ""}${h ? ";--h:" + h : ""}"`;
  const img = (x, y, w, h, src, alt, extra = "") => `<img class="bg__el ${extra}" ${pos(x, y, w, h)} src="${B}${src}.webp" alt="${alt}" loading="lazy">`;
  const MED = { chupete: [2200, 1498], mancha: [1600, 233], valla: [1400, 1057], mupi: [1600, 1067], bondi: [2200, 1267], "afiche-calle": [2600, 1451], "photo-op": [2048, 1943], merch: [2600, 2626] };
  const corte = (src, alt, extra = "") => `<img class="cu__corte ${extra}" src="${B}${src}.webp" width="${MED[src][0]}" height="${MED[src][1]}" alt="${alt}" loading="lazy">`;   // medidas reales: el alto queda reservado antes de cargar
  const ICO = {
    play: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>`,
    pausa: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>`,
    mudo: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16 9l5 6M21 9l-5 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
    sonido: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`
  };
  const controles = `<div class="cu__ctrl"><button class="cu__play" type="button" aria-label="Pausar">${ICO.pausa}</button><input class="cu__barra" type="range" min="0" max="1000" value="0" step="1" aria-label="Posición del video"><span class="cu__tiempo">0:00 / 0:00</span><button class="cu__mute" type="button" aria-label="Activar sonido">${ICO.mudo}</button></div>`;
  const video = (cls, src, label, x, y, w, h) => `<figure class="bg__el cu__vid ${cls}" ${pos(x, y, w, h)}><video src="${B}${src}.mp4" poster="${B}${src}.jpg" muted loop playsinline preload="metadata" aria-label="${label}"></video><figcaption>${label}</figcaption>${controles}</figure>`;
  const feed = [1, 2, 3, 8, 9, 4, 10, 11, 12];
  const grilla = [[636, 833], [813, 833], [990, 833], [636, 1069], [813, 1069], [991, 1070], [636, 1309], [813, 1309], [991, 1310]];
  window.CU_ICO = ICO;
  return `
  <section class="bg cu" aria-label="${p.nombre}">
    <div class="bg__lienzo" style="--alto:397">
      <h1 class="bg__el bg__t cu__titulo" ${pos(193, 76)}>EVENTO EFÍMERO<br>CRUCE URBANO</h1>
      <div class="bg__el bg__apps cu__apps" ${pos(851, 75)}>
        <img src="assets/figma/app-illustrator.svg" alt="Illustrator"><img src="assets/figma/app-photoshop.svg" alt="Photoshop"><img src="assets/figma/app-after-effects.svg" alt="After Effects"><img src="assets/figma/app-figma.svg" alt="Figma"><img src="assets/figma/app-claude.svg" alt="Claude">
      </div>
      <p class="bg__el bg__p" ${pos(193, 214, 471)}>Sistema gráfico audaz y callejero para un torneo de básquet 3x3, skate y fútbol urbano en Villa Crespo, del 14 al 17 de noviembre.</p>
    </div>

    <figure class="cu__vid cu__logo"><video src="${B}logo-horizontal.mp4" poster="${B}logo-horizontal.jpg" muted loop playsinline preload="auto" aria-label="Logo animado de Cruce Urbano, versión horizontal"></video><button class="cu__mute cu__mute--logo" type="button" aria-label="Activar sonido">${ICO.mudo}</button></figure>

    ${corte("chupete", "Afiche vial de Cruce Urbano en la vía pública")}
    <div class="cu__manchas" aria-hidden="true">${corte("mancha", "")}${corte("mancha", "", "cu__espejo")}</div>
    <div class="cu__fila">${corte("valla", "Valla publicitaria de Cruce Urbano", "cu__valla")}${corte("mupi", "Mupi de Cruce Urbano en la calle", "cu__mupi")}</div>
    ${corte("bondi", "Colectivo ploteado con la gráfica de Cruce Urbano", "cu__bondi")}

    <div class="bg__lienzo" style="--alto:1146">
      <h2 class="bg__el bg__t" ${pos(193, 79)}>Desplegable + Aficheta</h2>
      <p class="bg__el bg__p" ${pos(193, 166)}>Formato A2</p>
      <div class="bg__el cu__desplegable" id="desplegable3d" style="--y:216;--h:900" data-frente="${B}cronograma.webp" data-dorso="${B}afiche.webp" role="img" aria-label="Desplegable de Cruce Urbano en 3D: se pliega y despliega, y se puede girar arrastrando">
        <div class="cu__controles"><button type="button" data-accion="plegar">Plegar</button><label class="cu__pliegue"><span class="sr">Plegado del desplegable</span><input type="range" min="0" max="100" value="0" step="1"></label><button type="button" data-accion="desplegar">Desplegar</button><button type="button" data-accion="afiche">Ver afiche</button><button type="button" class="cu__completo" data-zoom="${B}cronograma-hd.webp">Ver completo</button></div>
      </div>
    </div>
    ${corte("afiche-calle", "Afiche de Cruce Urbano pegado en la calle junto a una cancha")}

    <div class="bg__lienzo" style="--alto:3182">
      <h2 class="bg__el bg__t" ${pos(191, 63)}>Streaming Overlays</h2>
      <p class="bg__el bg__p" ${pos(194, 130)}>El evento se transmitió en vivo</p>
      ${img(915, 256, 414, 233, "overlay-3", "Overlay de transmisión con entrevistas")}
      ${img(106, 256, 414, 233, "overlay-1", "Overlay de inicio de transmisión")}
      ${img(360, 124, 712, 534, "overlay-mac", "Transmisión en vivo del evento en una notebook")}

      <h2 class="bg__el bg__t" ${pos(191, 698)}>Redes sociales</h2>
      <p class="bg__el cu__etiqueta" ${pos(189, 759)}>Feed</p>
      <a class="bg__el cu__etiqueta cu__ig-link" ${pos(944, 763)} href="${IG}" target="_blank" rel="noopener" aria-label="Instagram de Cruce Urbano: cruce.urbano1"><svg class="cu__ig-ico" viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="2.5" width="19" height="19" rx="5.5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4.3" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.4" cy="6.6" r="1.3" fill="currentColor"/></svg>Cruce.urbano1 ${FLECHA}</a>
      <div class="bg__el cu__feed-caja" ${pos(152, 805, 430, 738)}><img class="cu__feed" src="${B}feed-mockup.webp" alt="Perfil de Instagram de @cruce.urbano1 en un celular" loading="lazy"></div>
      ${feed.map((n, i) => `<a class="bg__el cu__post" ${pos(grilla[i][0], grilla[i][1], 176, 234)} href="${IG}" target="_blank" rel="noopener" aria-label="Ver en Instagram"><img src="${B}redes/redes-${String(n).padStart(2, "0")}.webp" alt="Publicación de @cruce.urbano1" loading="lazy"></a>`).join("")}

      <p class="bg__el cu__etiqueta" ${pos(189, 1606)}>Reels</p>
      ${video("cu__reel", "reel-teaser", "Teaser", 145, 1656, 365, 649)}
      ${video("cu__reel", "reel-promo", "Promocional", 527, 1656, 365, 649)}
      ${video("cu__reel", "reel-logo", "Logo animado", 908, 1656, 365, 649)}
      ${video("cu__reel cu__reel--h", "reel-espera", "Video de espera", 145, 2345, 1128, 635)}

      <h2 class="bg__el bg__t" ${pos(195, 3088)}>Photo Opportunity</h2>
    </div>
    ${corte("photo-op", "Photo opportunity de Cruce Urbano en el evento", "cu__pantalla")}

    <div class="bg__lienzo" style="--alto:2170">
      <h2 class="bg__el bg__t" ${pos(381, 82)}>Web / Mobile</h2>
      <div class="bg__el cu__sabana" ${pos(374, 270, 454, 1662)}><img src="${B}web-desktop.webp" alt="Web de Cruce Urbano completa, versión escritorio" loading="lazy"></div>
      <div class="bg__el cu__sabana cu__sabana--m" ${pos(930, 240, 127, 1692)}><img src="${B}web-mobile.webp" alt="Web de Cruce Urbano completa, versión celular" loading="lazy"></div>
      ${img(326, 82, 532, 452, "web-mac", "Web de Cruce Urbano en una notebook", "cu__device")}
      ${img(910, 150, 181, 342, "web-phone", "Web de Cruce Urbano en un celular", "cu__device")}

      <h2 class="bg__el bg__t" ${pos(636, 2050)}>Merch</h2>
    </div>
    ${corte("merch", "Merch de Cruce Urbano: remera, gorra, tote bag, skate y más")}
  </section>
  ${procesoBloque(p)}
  ${filaSiguiente(p, sig)}`;
}

/* ---------- Página de App Jardín Botánico (Figma Page 1 · Desktop - 4) ---------- */
function casoJardin(p, sig) {
  const B = "assets/proyectos/jardin-app/";
  const PROTO = (p.enlaces || []).find(e => /figma/.test(e[1]))?.[1] || "#";
  const proto = `<a class="boton boton--naranja rz__boton jb__boton" href="${PROTO}" target="_blank" rel="noopener" data-hover="Probá la app">Ver prototipo</a>`;
  const pos = (x, y, w) => `style="--x:${x};--y:${y}${w ? ";--w:" + w : ""}"`;
  /* Ilustraciones que se mueven: posición en % de la diapositiva (salen del PDF original) */
  const FLORES = {"1":[{"src":"flor-158.webp","x":80.155,"y":37.234,"w":25.862,"h":59.6,"flip":false},{"src":"flor-151.webp","x":73.193,"y":56.104,"w":21.152,"h":45.383,"flip":false},{"src":"flor-157.webp","x":-7.736,"y":35.714,"w":32.493,"h":66.718,"flip":false},{"src":"flor-150.webp","x":10.737,"y":64.564,"w":16.057,"h":39.65,"flip":false}],"5":[{"src":"flor-152.webp","x":79.769,"y":9.885,"w":9.322,"h":25.432,"flip":true}],"6":[{"src":"flor-150.webp","x":1.432,"y":24.934,"w":16.057,"h":39.65,"flip":false},{"src":"flor-158.webp","x":61.055,"y":4.115,"w":23.958,"h":55.212,"flip":false},{"frente":"slide-06-frente.webp"}],"13":[{"src":"flor-70.webp","x":13.637,"y":33.215,"w":22.914,"h":48.209,"flip":false},{"src":"flor-71.webp","x":38.886,"y":4.791,"w":22.228,"h":87.644,"flip":false}],"17":[{"src":"flor-150.webp","x":38.259,"y":61.84,"w":17.104,"h":42.237,"flip":false},{"src":"flor-151.webp","x":20.178,"y":55.733,"w":22.532,"h":48.344,"flip":false},{"src":"flor-150.webp","x":57.377,"y":60.347,"w":17.104,"h":42.237,"flip":true},{"src":"flor-152.webp","x":47.848,"y":53.911,"w":19.057,"h":51.988,"flip":false}],"18":[{"src":"flor-157.webp","x":-1.692,"y":51.671,"w":23.923,"h":49.121,"flip":false},{"src":"flor-150.webp","x":12.88,"y":66.534,"w":16.057,"h":39.65,"flip":false},{"src":"flor-158.webp","x":79.192,"y":50.973,"w":23.958,"h":55.212,"flip":false},{"src":"flor-151.webp","x":69.16,"y":59.824,"w":21.152,"h":45.383,"flip":false}]};
  const LISTA = [1, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18]; // la 3 (hipótesis repetida) no va
  const slides = LISTA.map((n, i) => {
    const carga = i < 2 ? "eager" : "lazy";
    const flores = (FLORES[n] || []).map((f, k) => f.frente ? `<img class="jb__frente" src="${B}${f.frente}" alt="" aria-hidden="true" loading="${carga}">` : `<img class="jb__flor${n === 13 ? " jb__flor--flota" : ""}" src="${B}${f.src}" alt="" aria-hidden="true" loading="${carga}" style="left:${f.x}%;top:${f.y}%;width:${f.w}%;height:${f.h}%;--s:${f.flip ? -1 : 1};--dur:${(5.2 + ((n * 3 + k * 7) % 5) * .6).toFixed(1)}s;--del:-${((n + k * 3) % 5) * .9}s">`).join("");
    return `<div class="jb__slide"><img src="${B}slide-${String(n).padStart(2, "0")}.webp" width="2880" height="1620" alt="Presentación App Jardín Botánico, diapositiva ${i + 1} de ${LISTA.length}" loading="${carga}" decoding="async">${flores}</div>`;
  }).join("");
  return `
  <section class="bg jb" aria-label="${p.nombre}">
    <div class="bg__lienzo" style="--alto:319">
      <h1 class="bg__el bg__t" ${pos(195, 76)}>APP JARDÍN BOTÁNICO</h1>
      <div class="bg__el bg__apps jb__apps" ${pos(1010, 76)}>
        <img src="assets/figma/app-illustrator.svg" alt="Illustrator"><img src="assets/figma/app-photoshop.svg" alt="Photoshop"><img src="assets/figma/app-figma.svg" alt="Figma">
      </div>
      <div class="bg__el" ${pos(1010, 166)}>${proto}</div>
      <p class="bg__el bg__p" ${pos(195, 167, 585)}>Una app que <b>centraliza mapa, recorridos, agenda y fichas de las plantas</b>, con una capa lúdica de figuritas coleccionables para que la visita sea una experiencia. El diferencial, reducir el tiempo de búsqueda y la pérdida de actividades.</p>
    </div>
    <div class="jb__slides">${slides}</div>
    <div class="jb__rol jb__rol--solo">
      <div class="jb__rol-in">
        ${proto}
      </div>
    </div>
  </section>
  ${filaSiguiente(p, sig)}`;
}

/* ---------- Página de Raíz (Figma Page 1 · Desktop - 3) ---------- */
function casoRaiz(p, sig) {
  const B = "assets/proyectos/raiz/", WEB = "https://fred-fcp.github.io/Tp2-Web/";
  const pos = (x, y, w, h) => `style="--x:${x};--y:${y}${w ? ";--w:" + w : ""}${h ? ";--h:" + h : ""}"`;
  const boton = `<a class="boton boton--naranja rz__boton" href="${WEB}" target="_blank" rel="noopener" data-hover="Entrá al Atlas">Explorar Raíz</a>`;
  return `
  <section class="bg rz" aria-label="${p.nombre}">
    <div class="bg__lienzo" style="--alto:3240">
      <h1 class="bg__el bg__t" ${pos(195, 64)}>RAÍZ</h1>
      <div class="bg__el bg__apps rz__apps" ${pos(1022, 64)}>
        <img src="assets/figma/app-claude.svg" alt="Claude"><img src="assets/figma/app-photoshop.svg" alt="Photoshop"><img class="rz__gemini" src="assets/figma/app-gemini.svg" alt="Gemini">
      </div>

      <div class="bg__el rz__franja" style="--y:948;--h:307" aria-hidden="true"></div>
      <img class="bg__el rz__herramientas" ${pos(-48, 948, 1528, 621)} src="${B}herramientas.webp" alt="Herramientas de restauración de muebles" loading="lazy">
      <div class="bg__el rz__naranja" style="--y:181;--h:853" aria-hidden="true"></div>
      <a class="bg__el rz__hero" ${pos(135, 240, 1173, 736)} href="${WEB}" target="_blank" rel="noopener" aria-label="Abrir la web de Raíz (se abre en otra pestaña)"><video src="${B}hero-raiz.mp4" poster="${B}hero-raiz-poster.webp" autoplay muted loop playsinline preload="auto" aria-hidden="true"></video></a>

      <a class="bg__el rz__capsula" ${pos(191, 1540, 506, 674)} href="${WEB}" target="_blank" rel="noopener" aria-label="Abrir la web de Raíz (se abre en otra pestaña)"><img src="${B}capsula.webp" alt="Cápsula 01 de la web de Raíz" loading="lazy"></a>
      <div class="bg__el rz__texto" ${pos(751, 1569, 450)}>
        <h2 class="bg__t">PROYECTO</h2>
        <p class="bg__p">La restauración de piezas históricas hoy pide un enfoque moderno. <b>El cliente quería dejar atrás la imagen del taller de los 90</b>, lleno de polvo y barnices oscuros, con una web fresca que comunique la nueva vida de los muebles.</p>
        <p class="bg__p">Web para una academia de restauración integral de muebles. El contraste entre la pieza antigua y una intervención fresca y moderna.</p>
        ${boton}
      </div>

      <div class="bg__el rz__propuesta" style="--y:2249;--h:746">
        <img src="${B}propuesta-fondo.webp" alt="" loading="lazy">
        <div class="rz__propuesta-txt">
          <h2 class="bg__t">PROPUESTA</h2>
          <p class="bg__p">Una <b>interfaz oscura y elegante</b> donde el mueble antiguo convive con acentos vibrantes y tipografía contemporánea. La página de detalle explica el Servicio de Restauración Integral, que incluye diagnóstico, reparación estructural y rediseño estético.</p>
          ${boton}
        </div>
      </div>

      <div class="bg__el rz__verde" style="--y:2968;--h:272">
        <div class="rz__verde-in">
          <div class="rz__verde-t"><a class="rz__verde-link" href="${WEB}" target="_blank" rel="noopener" data-movil aria-label="Responsive: abrir la web de Raíz en tamaño celular">RESPONSIVE${FLECHA}</a><a class="rz__verde-link" href="${WEB}ui-library.html" target="_blank" rel="noopener" aria-label="Abrir la biblioteca UI de Raíz">BIBLIOTECA UI${FLECHA}</a></div>
          <p class="bg__p">Este proyecto es <b>responsive</b> y cuenta con una <b>biblioteca UI</b> donde se muestra el sistema de diseño usado.</p>
        </div>
      </div>
    </div>
  </section>
  ${filaSiguiente(p, sig)}`;
}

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
        <p class="bg__p" style="width:calc(357 * var(--u))">Dos variantes: Lavanda y Miel, y Pistacho Intense. <b>Misma estructura</b><span class="nar">, un </span><b>color e ilustración</b> por sabor para <b>reconocerlos al instante.</b></p></div>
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
  ${procesoBloque(p)}
  ${filaSiguiente(p, sig)}`;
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

/* ---------- Cruce Urbano: reproductor de videos y pestañas de AR ---------- */
const mmss = t => isFinite(t) ? `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}` : "0:00";
document.querySelectorAll(".cu__vid").forEach(fig => {
  const v = fig.querySelector("video"), I = window.CU_ICO;
  const play = fig.querySelector(".cu__play"), barra = fig.querySelector(".cu__barra"), tiempo = fig.querySelector(".cu__tiempo"), mute = fig.querySelector(".cu__mute");
  let manual = false;                                   // si la persona pausa, no se reanuda sola al volver a verlo
  new IntersectionObserver(([e]) => { if (e.isIntersecting && !manual) v.play().catch(() => {}); else if (!e.isIntersecting) v.pause(); }, { threshold: .35 }).observe(fig);
  const icono = () => { if (play) { play.innerHTML = v.paused ? I.play : I.pausa; play.setAttribute("aria-label", window.T(v.paused ? "Reproducir" : "Pausar")); } };
  v.addEventListener("play", icono); v.addEventListener("pause", icono);
  if (play) play.addEventListener("click", () => { manual = !v.paused; v.paused ? v.play() : v.pause(); });
  if (barra) {
    const mover = () => { if (v.duration) barra.value = v.currentTime / v.duration * 1000; tiempo.textContent = `${mmss(v.currentTime)} / ${mmss(v.duration)}`; barra.style.setProperty("--p", barra.value / 10 + "%"); };
    v.addEventListener("timeupdate", mover); v.addEventListener("loadedmetadata", mover);
    barra.addEventListener("input", () => { if (v.duration) v.currentTime = barra.value / 1000 * v.duration; mover(); });
  }
  mute.addEventListener("click", () => {
    const activar = v.muted;
    if (activar) document.querySelectorAll(".cu__vid").forEach(o => { const ov = o.querySelector("video"), ob = o.querySelector(".cu__mute"); if (ov !== v && !ov.muted) { ov.muted = true; ob.innerHTML = I.mudo; ob.setAttribute("aria-label", window.T("Activar sonido")); } });
    v.muted = !activar; if (activar) v.play().catch(() => {});
    mute.innerHTML = activar ? I.sonido : I.mudo; mute.setAttribute("aria-label", window.T(activar ? "Silenciar" : "Activar sonido"));
  });
});


/* ---------- Visor: clic en una imagen del proyecto para verla completa ---------- */
window.abrirVisor = (srcs, alt, volver) => {
  const v = document.createElement("div"); v.className = "visor"; v.setAttribute("role", "dialog"); v.setAttribute("aria-label", alt || "Imagen ampliada");
  v.innerHTML = `<div class="visor__imgs${srcs.length > 1 ? " visor__imgs--doble" : ""}">${srcs.map(s => `<img src="${s}" alt="">`).join("")}</div><button type="button" aria-label="Cerrar">✕</button>`;
  const cerrar = () => { v.classList.remove("ver"); setTimeout(() => v.remove(), 250); removeEventListener("keydown", tecla); volver && volver.focus(); };
  const tecla = e => { if (e.key === "Escape") cerrar(); };
  v.addEventListener("click", cerrar); addEventListener("keydown", tecla);
  document.body.appendChild(v); requestAnimationFrame(() => v.classList.add("ver")); v.querySelector("button").focus();
};
document.querySelectorAll(".cu img.cu__corte:not(.cu__manchas img), .cu img.bg__el, .cu .cu__fila img, .bz__tapas img, .proceso__grupo:not(.es-simple) img").forEach(im => {
  im.classList.add("ampliable"); im.tabIndex = 0; im.setAttribute("role", "button");
  const abrir = () => window.abrirVisor([im.currentSrc || im.src], im.alt, im);
  im.addEventListener("click", abrir); im.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); abrir(); } });
});
document.querySelectorAll(".bz__doble").forEach(f => {
  f.classList.add("ampliable"); f.tabIndex = 0; f.setAttribute("role", "button");
  const abrir = () => window.abrirVisor([...f.querySelectorAll("img")].map(i => i.dataset.hd || i.currentSrc || i.src), f.querySelector("figcaption").textContent, f);
  f.addEventListener("click", abrir); f.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); abrir(); } });
});

/* ---------- Bookzine: sumario con vista previa que sigue al mouse y salto a la página en el libro 3D ---------- */
document.querySelectorAll(".bz__bloque").forEach(blq => {
  const prev = blq.querySelector(".bz__preview");
  blq.querySelectorAll(".bz__sumario button").forEach(b => {
    b.addEventListener("pointerenter", () => { prev.src = b.dataset.prev; prev.classList.add("ver"); });
    b.addEventListener("pointerleave", () => prev.classList.remove("ver"));
    b.addEventListener("click", () => {
      const esc3d = document.getElementById("bookzine3d");
      (window.lenis ? window.lenis.scrollTo(esc3d, { offset: -40, duration: 1.2 }) : esc3d.scrollIntoView({ behavior: "smooth", block: "center" }));
      setTimeout(() => window.bookzineIr && window.bookzineIr(+b.dataset.hoja), 700);
    });
  });
  blq.addEventListener("pointermove", e => { const r = blq.getBoundingClientRect(); prev.style.transform = `translate(${e.clientX - r.left + 28}px, ${e.clientY - r.top - 140}px) rotate(-4deg)`; });
});

/* ---------- Ficha del caso: se ubica en el lienzo a la altura indicada y desplaza todo lo que está debajo ---------- */
function insertarFicha(c) {
  const lienzo = document.querySelector("#caso .bg__lienzo"); if (!lienzo) return;
  const ALTO = 230, num = (el, v) => parseFloat(el.style.getPropertyValue(v));
  [...lienzo.children].forEach(el => {
    const y = num(el, "--y"), h = num(el, "--h");
    if (isNaN(y)) return;
    if (y >= c.y) el.style.setProperty("--y", y + ALTO);
    else if (!isNaN(h) && y + h > c.y) el.style.setProperty("--h", h + ALTO);          // fondos que cruzan la ficha se estiran
  });
  lienzo.style.setProperty("--alto", (num(lienzo, "--alto") || 6114) + ALTO);
  const f = document.createElement("dl"); f.className = "bg__el ficha" + (c.rol ? "" : " ficha--dos"); f.style.setProperty("--y", c.y + 30);
  f.innerHTML = `<div><dt>Proyecto</dt><dd>${esc(c.tipo)}</dd></div>${c.rol ? `<div><dt>Mi rol</dt><dd>${esc(c.rol)}</dd></div>` : ""}<div><dt>Desafío</dt><dd>${esc(c.desafio)}</dd></div>`;
  /* En mobile queda en el orden de lectura: justo después del último elemento del encabezado (sin contar fondos) */
  const enc = [...lienzo.children].filter(el => !el.classList.contains("bg__fondo") && num(el, "--y") < c.y).pop();
  if (enc) enc.after(f); else lienzo.prepend(f);
}

/* ---------- Bookzine · la grilla: comparador arrastrable y cambio de doble página ---------- */
document.querySelectorAll(".bz__grilla").forEach(g => {
  const cmp = g.querySelector(".bz__comparar"), barra = g.querySelector(".bz__comparar-barra"), pags = g.querySelectorAll(".bz__comparar-pags img");
  barra.addEventListener("input", () => cmp.style.setProperty("--corte", barra.value + "%"));
  g.querySelectorAll(".bz__grilla-tabs button").forEach(b => b.addEventListener("click", () => {
    pags[0].src = b.dataset.a; pags[1].src = b.dataset.b;
    g.querySelectorAll(".bz__grilla-tabs button").forEach(o => o.setAttribute("aria-selected", String(o === b)));
  }));
});

/* ---------- Raíz · Responsive: la web real dentro de un celular (390 × 844), navegable ---------- */
document.querySelectorAll("a[data-movil]").forEach(a => a.addEventListener("click", e => {
  e.preventDefault();
  const T = window.T || (x => x);
  const v = document.createElement("div"); v.className = "movil-visor"; v.setAttribute("role", "dialog"); v.setAttribute("aria-label", T("Web de Raíz en un celular"));
  v.innerHTML = `<div class="movil-visor__tel"><span class="movil-visor__isla" aria-hidden="true"></span><iframe src="${a.href}" title="${T("Web de Raíz en versión celular")}"></iframe></div>
    <div class="movil-visor__info"><p>${T("Así se ve Raíz en un celular. Podés recorrerla y hacer scroll adentro del teléfono.")}</p><a href="${a.href}" target="_blank" rel="noopener">${T("Abrir en una pestaña nueva")} ↗</a></div>
    <button type="button" class="movil-visor__cerrar" aria-label="${T("Cerrar")}">✕</button>`;
  const ajustar = () => v.style.setProperty("--k", Math.min(1, (innerHeight * .86) / 868, (innerWidth * .9) / 414));
  const tecla = ev => { if (ev.key === "Escape") cerrar(); };
  const cerrar = () => { v.classList.remove("ver"); setTimeout(() => v.remove(), 250); removeEventListener("keydown", tecla); removeEventListener("resize", ajustar); document.documentElement.style.overflow = ""; window.lenis && window.lenis.start(); a.focus(); };
  v.addEventListener("click", ev => { if (ev.target === v || ev.target.closest(".movil-visor__cerrar")) cerrar(); });
  addEventListener("keydown", tecla); addEventListener("resize", ajustar); ajustar();
  document.documentElement.style.overflow = "hidden"; window.lenis && window.lenis.stop();
  document.body.appendChild(v); requestAnimationFrame(() => v.classList.add("ver")); v.querySelector(".movil-visor__cerrar").focus();
}));

/* ---------- Cruce Urbano · celular del feed: se inclina en 3D siguiendo el mouse ---------- */
document.querySelectorAll(".cu__feed-caja").forEach(caja => {
  const im = caja.querySelector("img");
  caja.addEventListener("pointermove", e => {
    const r = caja.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    im.style.transform = `rotateY(${x * 18}deg) rotateX(${-y * 14}deg) translateZ(30px)`;
  });
  caja.addEventListener("pointerleave", () => { im.style.transform = ""; });
});

/* ---------- Visor con zoom: rueda o pellizco para acercar, arrastrar para moverse ---------- */
window.abrirZoom = (src, titulo, volver) => {
  const T = window.T || (x => x);
  const v = document.createElement("div"); v.className = "zoom-visor"; v.setAttribute("role", "dialog"); v.setAttribute("aria-label", titulo);
  v.innerHTML = `<div class="zoom-visor__lienzo"><img src="${src}" alt="${titulo}" draggable="false"></div>
    <div class="zoom-visor__ctrl"><button type="button" data-z="-" aria-label="${T("Alejar")}">−</button><button type="button" data-z="0" aria-label="${T("Ajustar a la pantalla")}">⤢</button><button type="button" data-z="+" aria-label="${T("Acercar")}">+</button></div>
    <p class="zoom-visor__ayuda">${T("Rueda del mouse o pellizco para hacer zoom · arrastrá para moverte")}</p>
    <button type="button" class="zoom-visor__cerrar" aria-label="${T("Cerrar")}">✕</button>`;
  const lz = v.querySelector(".zoom-visor__lienzo"), im = v.querySelector("img");
  let k = 1, base = 1, x = 0, y = 0;
  const pintar = () => { im.style.transform = `translate(${x}px, ${y}px) scale(${k * base})`; };
  const encajar = () => {
    if (!im.naturalWidth) return;
    const W = lz.clientWidth, H = lz.clientHeight;
    base = Math.min(W / im.naturalWidth, H / im.naturalHeight) * 0.94; k = 1;
    x = (W - im.naturalWidth * base) / 2; y = (H - im.naturalHeight * base) / 2; pintar();
  };
  const zoom = (f, cx = lz.clientWidth / 2, cy = lz.clientHeight / 2) => {
    const nk = Math.max(1, Math.min(16, k * f)), r = nk / k;
    if (nk === 1) return encajar();
    x = cx - (cx - x) * r; y = cy - (cy - y) * r; k = nk; pintar();
  };
  im.addEventListener("load", encajar);
  lz.addEventListener("wheel", e => { e.preventDefault(); const b = lz.getBoundingClientRect(); zoom(e.deltaY < 0 ? 1.18 : 1 / 1.18, e.clientX - b.left, e.clientY - b.top); }, { passive: false });
  const dedos = new Map(); let d0 = 0;
  lz.addEventListener("pointerdown", e => { lz.setPointerCapture(e.pointerId); dedos.set(e.pointerId, [e.clientX, e.clientY]); });
  lz.addEventListener("pointermove", e => {
    if (!dedos.has(e.pointerId)) return;
    const [px, py] = dedos.get(e.pointerId); dedos.set(e.pointerId, [e.clientX, e.clientY]);
    if (dedos.size === 2) {
      const [a, b] = [...dedos.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]), r = lz.getBoundingClientRect();
      if (d0) zoom(d / d0, (a[0] + b[0]) / 2 - r.left, (a[1] + b[1]) / 2 - r.top);
      d0 = d;
    } else { x += e.clientX - px; y += e.clientY - py; pintar(); }
  });
  const fin = e => { dedos.delete(e.pointerId); if (dedos.size < 2) d0 = 0; };
  lz.addEventListener("pointerup", fin); lz.addEventListener("pointercancel", fin);
  lz.addEventListener("dblclick", e => { const b = lz.getBoundingClientRect(); k > 1.5 ? encajar() : zoom(3, e.clientX - b.left, e.clientY - b.top); });
  v.querySelectorAll("[data-z]").forEach(b => b.addEventListener("click", () => b.dataset.z === "0" ? encajar() : zoom(b.dataset.z === "+" ? 1.5 : 1 / 1.5)));
  const tecla = e => { if (e.key === "Escape") cerrar(); if (e.key === "+" || e.key === "=") zoom(1.3); if (e.key === "-") zoom(1 / 1.3); };
  const cerrar = () => {
    v.classList.remove("ver"); setTimeout(() => v.remove(), 250);
    removeEventListener("keydown", tecla); removeEventListener("resize", encajar);
    document.documentElement.style.overflow = ""; window.lenis && window.lenis.start(); volver && volver.focus();
  };
  v.querySelector(".zoom-visor__cerrar").addEventListener("click", cerrar);
  addEventListener("keydown", tecla); addEventListener("resize", encajar);
  document.documentElement.style.overflow = "hidden"; window.lenis && window.lenis.stop();
  document.body.appendChild(v); requestAnimationFrame(() => { v.classList.add("ver"); encajar(); });
};
document.querySelectorAll("[data-zoom]").forEach(b => b.addEventListener("click", e => {
  e.stopPropagation();
  window.abrirZoom(b.dataset.zoom, (window.T || (x => x))("Cronograma completo de Cruce Urbano"), b);
}));

/* ---------- Idioma: si se eligió inglés, se traduce todo lo que se dibujó ---------- */
window.traducir && window.traducir();
