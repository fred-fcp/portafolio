/* Portafolio Fred — animaciones (GSAP + ScrollTrigger + Lenis)
   Estética "stop motion": movimientos por cuadros (ease steps) y un leve temblor continuo. */
(() => {
  const reducir = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hayGsap = window.gsap && window.ScrollTrigger;
  const cabecera = document.querySelector(".cabecera");
  const alturaCab = () => (cabecera ? cabecera.offsetHeight : 0) + (document.querySelector(".barra-proyectos")?.offsetHeight || 0) + 8;

  /* ---------- Scroll suave (como gsap.com/scroll) ---------- */
  let lenis = null;
  if (window.Lenis && !reducir) {
    lenis = new Lenis({ duration: 1.15, easing: t => 1 - Math.pow(1 - t, 4), smoothWheel: true });
    window.lenis = lenis;
    if (hayGsap) {
      gsap.registerPlugin(ScrollTrigger);
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(t => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    } else {
      const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    }
  } else if (hayGsap) gsap.registerPlugin(ScrollTrigger);

  /* Links internos (#seccion): bajan suave y dejan lugar para el header */
  const irA = hash => {
    const el = document.querySelector(hash);
    if (!el) return false;
    if (lenis) lenis.scrollTo(el, { offset: -alturaCab() });
    else scrollTo({ top: el.getBoundingClientRect().top + scrollY - alturaCab(), behavior: reducir ? "auto" : "smooth" });
    return true;
  };
  document.addEventListener("click", e => {
    const a = e.target.closest("a[href*='#']");
    if (!a || a.hasAttribute("data-nombre")) return;
    const url = new URL(a.href, location.href);
    if (url.pathname !== location.pathname || !url.hash) return;
    if (irA(url.hash)) { e.preventDefault(); history.replaceState(null, "", url.hash); }
  });
  /* Botón "Volver arriba" del footer */
  document.querySelectorAll("[data-arriba]").forEach(b => b.addEventListener("click", () => {
    if (lenis) lenis.scrollTo(0, { duration: 1.4 }); else scrollTo({ top: 0, behavior: reducir ? "auto" : "smooth" });
  }));
  if (location.hash) addEventListener("load", () => setTimeout(() => irA(location.hash), 80));

  /* ---------- Header: se esconde al bajar y vuelve al subir (no tapa las secciones) ---------- */
  let ultimo = 0;
  const alScroll = y => {
    if (!cabecera) return;
    const menuAbierto = document.querySelector(".menu.abierto");
    const oculta = y > ultimo && y > 160 && !menuAbierto;
    cabecera.classList.toggle("oculta", oculta);
    document.body.classList.toggle("cab-oculta", oculta);
    ultimo = y;
  };
  if (lenis) lenis.on("scroll", ({ scroll }) => alScroll(scroll));
  else addEventListener("scroll", () => alScroll(scrollY), { passive: true });

  /* ---------- Filtro de proyectos: altura del header, sombra al pegarse y proyecto activo ---------- */
  const barra = document.querySelector(".barra-proyectos");
  if (barra) {
    const medir = () => document.documentElement.style.setProperty("--alto-cab", (cabecera ? cabecera.offsetHeight : 0) + "px");
    medir(); addEventListener("resize", medir);
    const links = [...barra.querySelectorAll("a")];
    const activar = id => links.forEach(a => a.classList.toggle("activo", a.getAttribute("href") === "#" + id));
    const vistos = new Map();
    const io2 = new IntersectionObserver(es => {
      es.forEach(e => vistos.set(e.target.id, e.isIntersecting ? e.intersectionRatio : 0));
      const [id, r] = [...vistos].sort((a, b) => b[1] - a[1])[0] || [];
      activar(r > 0 ? id : null);
    }, { threshold: [0, .25, .5, .75, 1] });
    document.querySelectorAll(".bloque-proyecto[id]").forEach(b => io2.observe(b));
    const pegada = () => barra.classList.toggle("pegada", barra.getBoundingClientRect().top <= (cabecera ? cabecera.offsetHeight : 0) + 1);
    if (lenis) lenis.on("scroll", pegada); else addEventListener("scroll", pegada, { passive: true });
  }

  /* ---------- Carrusel de portadas en cada proyecto ---------- */
  document.querySelectorAll(".bloque-proyecto").forEach((b, n) => {
    const imgs = b.querySelectorAll(".imagen");
    if (imgs.length < 2 || reducir) return;
    let i = 0;
    setTimeout(() => setInterval(() => {
      imgs[i].classList.remove("activa");
      i = (i + 1) % imgs.length;
      imgs[i].classList.add("activa");
    }, 3200), n * 650);
  });

  if (!hayGsap || reducir) return;

  /* ---------- Hero: el collage se arma solo, cuadro por cuadro ---------- */
  const c = sel => document.querySelector(".collage " + sel);
  if (c(".capa")) {
    const tl = gsap.timeline({ paused: true, delay: .1, defaults: { ease: "steps(4)" } });
    (window.loaderListo || Promise.resolve()).then(() => tl.play());
    tl.from(c(".capa--circulo"), { scale: 0, rotation: -120, duration: .35 })
      .from(c(".capa--foto"), { yPercent: 40, opacity: 0, rotation: 8, duration: .35 }, "-=.2")
      .from(c(".capa--textura"), { opacity: 0, scale: .6, duration: .25, ease: "steps(3)" }, "-=.15")
      .from(c(".capa--ojo"), { xPercent: -120, rotation: -25, opacity: 0, duration: .3 }, "-=.1")
      .fromTo(c(".capa--mancha"), { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: .4, ease: "steps(6)" }, "-=.15")
      .from(c(".capa--estrella"), { scale: 0, rotation: 200, duration: .3 }, "-=.25")
      .from(c(".capa--monito"), { yPercent: 80, opacity: 0, rotation: -30, duration: .3 }, "-=.15")
      .add(() => {
        /* Después: se queda vivo con un temblor "stop motion" (12 cuadros por segundo) */
        const vivo = (el, props, dur) => gsap.to(el, { ...props, duration: dur, ease: "steps(3)", repeat: -1, yoyo: true });
        vivo(c(".capa--mancha"), { rotation: 1.6, scaleX: 1.02, transformOrigin: "10% 50%" }, .5);
        vivo(c(".capa--circulo"), { scale: 1.025, rotation: 3 }, .75);
        vivo(c(".capa--textura"), { x: 3, y: -2, opacity: .85 }, .42);
        vivo(c(".capa--monito"), { y: -6, rotation: -4 }, .6);
        vivo(c(".capa--ojo"), { rotation: -1.5, x: -2 }, .9);
        gsap.to(c(".capa--estrella"), { rotation: "+=360", duration: 9, ease: "steps(36)", repeat: -1 });
      });
  }

  /* ---------- Títulos (SplitText): letra por letra a saltos ---------- */
  if (window.SplitText) {
    gsap.registerPlugin(SplitText);
    const conTitulos = document.querySelectorAll(".titulo-mono, .datos h3, .hero__sub, .caso__titulo, .resumen h3, .bloque h3, .bg__t");
    conTitulos.forEach(t => t.closest(".revelar")?.classList.add("visible"));
    document.fonts.ready.then(() => {
      conTitulos.forEach(t => {
        const s = SplitText.create(t, { type: "words,chars", mask: "chars", wordsClass: "palabra" });   // las palabras no se parten al pasar de línea
        gsap.from(s.chars, {
          yPercent: 110, rotation: () => gsap.utils.random(-12, 12), duration: .45, ease: "steps(4)",
          stagger: .025, scrollTrigger: { trigger: t, start: "top 88%", end: "bottom top", toggleActions: "restart none restart none" }
        });
      });
    });
  }

  /* ---------- Imágenes: aparecen a saltos cada vez que entran en pantalla (bajando o subiendo) ---------- */
  const repetir = { start: "top 92%", end: "bottom 8%", toggleActions: "restart none restart none" };
  gsap.utils.toArray(".bg img.bg__el:not(.cu__mancha), .cu__corte:not(.cu__manchas img), .cu__vid, .cu__post, .bg a.rz__capsula, .bg__apps img, .bg__dieline, .bg__fotos img, .media-alta, .bloque__imgs > *").forEach(el => {
    gsap.fromTo(el, { autoAlpha: 0, y: 70, scale: .96 },
      { autoAlpha: 1, y: 0, scale: 1, duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: el, ...repetir } });
  });

  /* Logo Bombón Gala: se dibuja el contorno de cada letra y después se rellena */
  document.querySelectorAll(".bg__logo[data-svg]").forEach(async caja => {
    const txt = await fetch(caja.dataset.svg).then(r => r.text()).catch(() => null);
    if (!txt) return;
    caja.innerHTML = txt;
    const svg = caja.querySelector("svg");
    const fila = el => (el.getBBox().y > 90 ? 1 : 0), bx = el => el.getBBox().x;
    const letras = [...svg.querySelectorAll("path, polygon")].sort((a, b) => fila(a) - fila(b) || bx(a) - bx(b));
    const largo = el => el.getTotalLength ? el.getTotalLength() : 400;
    gsap.timeline({ scrollTrigger: { trigger: caja, ...repetir } })
      .fromTo(letras, { fillOpacity: 0, stroke: "#4c0b20", strokeWidth: .9, strokeDasharray: el => largo(el), strokeDashoffset: el => largo(el) },
        { strokeDashoffset: 0, duration: .5, ease: "power1.inOut", stagger: .03 })
      .to(letras, { fillOpacity: 1, duration: .3, ease: "power1.out", stagger: .025 }, "-=.25")
      .to(letras, { strokeWidth: 0, duration: .2 }, "-=.15");
  });
  /* Cruce Urbano: la web completa sale como una sábana desde abajo del dispositivo */
  gsap.utils.toArray(".cu__sabana img").forEach(img => {
    gsap.fromTo(img, { yPercent: -100 }, { yPercent: 0, ease: "none", scrollTrigger: { trigger: img.parentElement, start: "top 75%", end: "top 5%", scrub: .8 } });
  });
  /* Celular del feed: entra girando en 3D desde el costado (se repite al volver) */
  gsap.utils.toArray(".cu__feed-caja").forEach(el => {
    gsap.fromTo(el, { autoAlpha: 0, x: -90, rotationY: -38, rotationZ: -6, transformPerspective: 1100 },
      { autoAlpha: 1, x: 0, rotationY: 0, rotationZ: 0, duration: 1.3, ease: "power3.out", scrollTrigger: { trigger: el, ...repetir } });
  });
  /* Bookzine: dobles páginas en recorrido horizontal (la sección queda fija mientras avanzan) */
  const pista = document.querySelector(".bz__pista");
  if (pista) gsap.matchMedia().add("(min-width: 901px)", () => {
    const largo = () => pista.scrollWidth - innerWidth;
    gsap.to(pista, { x: () => -largo(), ease: "none", scrollTrigger: { trigger: ".bz__recorrido", pin: true, start: "top top", end: () => "+=" + largo(), scrub: .8, invalidateOnRefresh: true } });
  });
  gsap.utils.toArray(".bz__sumario li, .bz__paleta > div").forEach((el, i) => {
    gsap.fromTo(el, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: .8, delay: (i % 5) * .07, ease: "power3.out", scrollTrigger: { trigger: el, ...repetir } });
  });
  gsap.utils.toArray(".bz__tapas figure").forEach((el, i) => {
    gsap.fromTo(el, { autoAlpha: 0, y: 90, rotation: i ? 6 : -6 }, { autoAlpha: 1, y: 0, rotation: i ? 2 : -2, duration: 1.2, ease: "power3.out", scrollTrigger: { trigger: el, ...repetir } });
  });
  /* Responsive Rule: al cambiar el ancho de la ventana (rotar el celular, achicar el navegador) se recalcula todo
     lo que depende del ancho, con una espera de 200 ms, sin recargar la página */
  let anchoPrevio = innerWidth, espera;
  addEventListener("resize", () => {
    clearTimeout(espera);
    espera = setTimeout(() => {
      const cruzo = (anchoPrevio <= 900) !== (innerWidth <= 900); anchoPrevio = innerWidth;
      ScrollTrigger.refresh();
      if (cruzo) dispatchEvent(new CustomEvent("cambio-de-vista", { detail: { movil: innerWidth <= 900 } }));
    }, 200);
  }, { passive: true });
  /* Las imágenes cargan tarde: recalcular dónde empieza cada animación cuando terminan de cargar */
  let recalculo;
  const recalcular = () => { clearTimeout(recalculo); recalculo = setTimeout(() => ScrollTrigger.refresh(), 200); };
  addEventListener("load", recalcular);
  document.querySelectorAll(".bg img:not([height])").forEach(im => { if (!im.complete) im.addEventListener("load", recalcular, { once: true }); });   // las que ya tienen medidas no mueven nada
  /* Bloques de proyectos de la home: se destapan de abajo hacia arriba */
  gsap.utils.toArray(".bloque-proyecto").forEach(el => {
    gsap.fromTo(el, { clipPath: "inset(18% 0% 0% 0%)", y: 50, autoAlpha: 0 },
      { clipPath: "inset(0% 0% 0% 0%)", y: 0, autoAlpha: 1, duration: 1, ease: "power3.out", scrollTrigger: { trigger: el, ...repetir } });
  });

  /* ---------- Línea de categorías que se dibuja ---------- */
  const cats = document.querySelector(".categorias");
  if (cats) gsap.fromTo(cats, { "--trazo": 0 }, { "--trazo": 1, duration: .9, ease: "steps(8)", scrollTrigger: { trigger: cats, start: "top 90%" } });

  /* ---------- Sobre mí: círculo y foto aparecen como pop-up desde abajo ---------- */
  const circulo = document.querySelector(".sobre__circulo"), foto = document.querySelector(".sobre__foto");
  if (circulo && foto) {
    gsap.timeline({ scrollTrigger: { trigger: ".sobre", start: "top 80%", end: "bottom top", toggleActions: "restart none restart none" }, defaults: { ease: "steps(6)" } })
      .from(circulo, { scale: .2, yPercent: 60, opacity: 0, duration: .35 })
      .from(foto, { yPercent: 45, opacity: 0, rotation: -6, duration: .4 }, "-=.2")
      .to(foto, { rotation: 1.5, duration: .12, ease: "steps(2)", yoyo: true, repeat: 3 });
  }
})();
