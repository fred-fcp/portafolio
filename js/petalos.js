/* Bombón Gala: lluvia de pétalos de rosa y frambuesas al abrir la página (una sola vez). */
(() => {
  if (new URLSearchParams(location.search).get("p") !== "bombon-gala") return;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const cv = document.createElement("canvas");
  cv.className = "lluvia";
  cv.setAttribute("aria-hidden", "true");
  Object.assign(cv.style, { position: "fixed", inset: "0", width: "100%", height: "100%", pointerEvents: "none", zIndex: "60" });
  document.body.appendChild(cv);
  const g = cv.getContext("2d");
  const dpr = Math.min(devicePixelRatio || 1, 2);
  let W = 0, H = 0;
  const medir = () => { W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0); };
  medir(); addEventListener("resize", medir);

  const azar = (a, b) => a + Math.random() * (b - a);
  const escala = Math.max(.75, Math.min(1.25, W / 1440 + .25));
  const ROSAS = [["#F7B6C3", "#E2557A"], ["#F4A0B4", "#C93A62"], ["#FBD0DA", "#E86E8E"]];

  /* Pétalo: forma de gota con degradé */
  const petalo = (t, s) => {
    const gr = g.createLinearGradient(0, -s, 0, s);
    gr.addColorStop(0, t[0]); gr.addColorStop(1, t[1]);
    g.fillStyle = gr;
    g.beginPath();
    g.moveTo(0, s);
    g.bezierCurveTo(s * .95, s * .35, s * .8, -s * .85, 0, -s * .7);
    g.bezierCurveTo(-s * .8, -s * .85, -s * .95, s * .35, 0, s);
    g.fill();
    g.strokeStyle = "rgba(255,255,255,.35)"; g.lineWidth = .8;
    g.beginPath(); g.moveTo(0, s * .8); g.quadraticCurveTo(s * .08, 0, 0, -s * .45); g.stroke();
  };

  /* Frambuesa: racimo de drupas + cáliz verde */
  const drupas = [];
  [[3, -.5], [4, -.27], [5, -.04], [4, .19], [3, .42], [2, .63]].forEach(([n, y]) => {
    for (let i = 0; i < n; i++) drupas.push([(i - (n - 1) / 2) * .24, y]);
  });
  const frambuesa = s => {
    for (const [x, y] of drupas) {
      const cx = x * s, cy = y * s, r = s * .17;
      const gr = g.createRadialGradient(cx - r * .35, cy - r * .35, r * .1, cx, cy, r);
      gr.addColorStop(0, "#FF6F8E"); gr.addColorStop(.55, "#D4264E"); gr.addColorStop(1, "#8E1233");
      g.fillStyle = gr; g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.fill();
    }
    /* cáliz: estrella verde arriba */
    g.fillStyle = "#3E7A2E";
    for (let i = 0; i < 6; i++) {
      g.save(); g.translate(0, -s * .68); g.rotate(i * Math.PI / 3); g.scale(1, .55);
      g.beginPath(); g.ellipse(0, -s * .17, s * .07, s * .19, 0, 0, Math.PI * 2); g.fill(); g.restore();
    }
    g.fillRect(-s * .03, -s * .98, s * .06, s * .25);
  };

  const piezas = [];
  const crear = (arriba) => {
    const fruta = Math.random() < .22;
    piezas.push({
      fruta, tono: ROSAS[Math.random() * ROSAS.length | 0],
      x: azar(-20, W + 20), y: arriba ? azar(-H * .9, -30) : -40,
      s: (fruta ? azar(14, 20) : azar(9, 15)) * escala,
      vy: fruta ? azar(150, 230) : azar(70, 130), vx: azar(-25, 25),
      fase: azar(0, 6.28), bal: fruta ? azar(.3, .8) : azar(1.2, 2.2), amp: fruta ? 6 : azar(18, 40),
      rot: azar(0, 6.28), vr: azar(-1.6, 1.6), giro: azar(1.5, 3.5)
    });
  };
  const N = Math.round(Math.min(70, Math.max(30, W / 22)));
  for (let i = 0; i < N; i++) crear(true);

  const DURA = 4.2, FIN = 1.4; // segundos lloviendo + desvanecido
  let t0 = null, prev = 0;
  const cuadro = ts => {
    if (t0 === null) { t0 = prev = ts; }
    const t = (ts - t0) / 1000, dt = Math.min(.05, (ts - prev) / 1000); prev = ts;
    if (t < DURA * .55 && Math.random() < .5) crear(false);
    g.clearRect(0, 0, W, H);
    g.globalAlpha = t > DURA ? Math.max(0, 1 - (t - DURA) / FIN) : 1;
    for (const p of piezas) {
      p.y += p.vy * dt; p.x += p.vx * dt; p.fase += p.bal * dt; p.rot += p.vr * dt;
      if (p.y > H + 40) continue;
      g.save();
      g.translate(p.x + Math.sin(p.fase) * p.amp, p.y);
      g.rotate(p.rot + (p.fruta ? 0 : Math.sin(p.fase) * .5));
      if (p.fruta) frambuesa(p.s);
      else { g.scale(Math.max(.15, Math.abs(Math.cos(t * p.giro + p.fase))), 1); petalo(p.tono, p.s); }
      g.restore();
    }
    if (t < DURA + FIN) requestAnimationFrame(cuadro);
    else { removeEventListener("resize", medir); cv.remove(); }
  };
  requestAnimationFrame(cuadro);
})();
