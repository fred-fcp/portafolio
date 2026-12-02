/* Contador de visitas propio (privado): anota cada visita en la planilla de Google de Fred.
   Anónimo: sin cookies ni datos personales. Guarda página, proyecto, etiqueta ?ref=, de dónde llegó,
   dispositivo, idioma, zona horaria (país/ciudad aproximados) y segundos que la página estuvo realmente a la vista.
   - No cuenta en local (localhost) ni a robots.
   - Para no contarte a vos mismo: entrá una vez con ?yo=1 (se recuerda en ese navegador; ?yo=0 lo desactiva). */
(() => {
  const URL_PLANILLA = "https://script.google.com/macros/s/AKfycbzb43kVqih2lh5t5nS79YUWzV-ipKOBu9TESsJiYA2IfI-7QJi5L2KnsfMVrDh7oKTl/exec";
  const q = new URLSearchParams(location.search);
  const guardado = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch { return null; } };
  const sesionGuardado = (k, v) => { try { if (v === undefined) return sessionStorage.getItem(k); sessionStorage.setItem(k, v); } catch { return null; } };

  if (q.get("yo") === "1") guardado("noContar", "1");
  if (q.get("yo") === "0") guardado("noContar", "0");
  if (guardado("noContar") === "1") return;
  if (/^(localhost|127\.|\[::1\])/.test(location.hostname) || location.protocol === "file:") return;
  const ua = navigator.userAgent || "";
  if (navigator.webdriver || /bot\b|bot\/|crawl|spider|slurp|headless|lighthouse|pagespeed|facebookexternalhit|whatsapp\/|embedly|vkshare|w3c_validator/i.test(ua)) return;

  /* Sesión y etiqueta ?ref= (se mantiene mientras recorre el sitio) */
  let sesion = sesionGuardado("sesion");
  if (!sesion) { sesion = Math.random().toString(36).slice(2, 10); sesionGuardado("sesion", sesion); }
  if (q.get("ref")) sesionGuardado("ref", q.get("ref").slice(0, 60));
  const ref = sesionGuardado("ref") || "";
  let origen = "directo";
  try { const r = document.referrer && new URL(document.referrer); if (r && r.hostname !== location.hostname) origen = r.hostname.replace(/^www\./, ""); else if (r) origen = "interno"; } catch {}
  const ancho = innerWidth, tactil = matchMedia("(pointer: coarse)").matches;
  const dispositivo = ancho <= 760 ? "celular" : tactil && ancho <= 1180 ? "tablet" : "compu";
  let zona = ""; try { zona = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch {}   // zona horaria de la compu: da país y ciudad aproximados, sin pedir permiso ni consultar a nadie
  const proyecto = q.get("p") || (/404/.test(document.title) ? "404" : "inicio");

  /* Tiempo a la vista: solo cuenta mientras la pestaña está visible */
  let acumulado = 0, desde = document.visibilityState === "visible" ? performance.now() : null, enviadas = 0;
  const enviar = () => {
    if (desde !== null) { acumulado += performance.now() - desde; desde = null; }
    const segundos = Math.round(acumulado / 1000);
    if (segundos < 2) return;                                                   // menos de 2 s: rebote o robot
    const datos = JSON.stringify({ tipo: enviadas ? "regreso" : "vista", pagina: location.pathname.replace(/^\/portafolio/, "") || "/", proyecto, ref, origen, dispositivo, idioma: document.documentElement.lang || "es", segundos, sesion, ancho, zona });
    const blob = new Blob([datos], { type: "text/plain;charset=UTF-8" });
    if (!(navigator.sendBeacon && navigator.sendBeacon(URL_PLANILLA, blob))) fetch(URL_PLANILLA, { method: "POST", body: datos, keepalive: true, mode: "no-cors" }).catch(() => {});
    enviadas++; acumulado = 0;
    if (document.visibilityState === "visible") desde = performance.now();   // sigue contando si la página sigue abierta
  };
  /* Aviso temprano a los 5 s: algunos navegadores de apps (Instagram, LinkedIn…) cierran sin avisar y la visita se perdía */
  setTimeout(() => { if (document.visibilityState === "visible") enviar(); }, 5000);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") enviar(); else desde = performance.now();
  });
  addEventListener("pagehide", enviar);
})();
