// Escena pixel art 192×108 (×10 = 1920×1080): el personaje coral estudiando junto al ventanal.
// La usan la página de escucha (navegador) y la portada y el vídeo (Node + canvas en Chromium).
// dibujarEscena(ctx, variante, t)  ·  variante: 'dia' | 'noche' | 'lofi' | 'lluvia'
(function (raiz) {
  const W = 192, H = 108;
  const PAL = {
    dia:    { cielo: ['#7cc8f0', '#bfe6f7', '#ffe7c2'], pared: '#4a3d6e', paredC: '#5b4c84', paredO: '#3a2f58', mesa: '#a8683c', mesaO: '#6e3f22', suelo: '#2e2550', sueloC: '#3a3063', luz: 0, tejados: '#6a7fb0', astro: '#fff3b0' },
    noche:  { cielo: ['#0d1238', '#1d2560', '#33407e'], pared: '#211a3d', paredC: '#2a2250', paredO: '#160f2b', mesa: '#6e4a36', mesaO: '#432a1d', suelo: '#18122e', sueloC: '#201839', luz: 1, tejados: '#141a40', astro: '#f4f1d8' },
    lofi:   { cielo: ['#3a2a6e', '#b55a7a', '#ffb070'], pared: '#3b2b4f', paredC: '#4a3863', paredO: '#2a1d3a', mesa: '#8c5534', mesaO: '#5a3320', suelo: '#251a36', sueloC: '#302246', luz: 1, tejados: '#3a2550', astro: '#ffd9a0' },
  };
  PAL.lluvia = Object.assign({}, PAL.noche, { cielo: ['#141b33', '#222c4a', '#323e5e'], tejados: '#1a2038' });

  function azar(s) { return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }

  function dibujarEscena(o, variante, t) {
    const p = PAL[variante] || PAL.dia;
    const P = (x, y, w, h, c) => { o.fillStyle = c; o.fillRect(x | 0, y | 0, w, h); };
    const rnd = azar(7);
    // pared de baldosas
    P(0, 0, W, H, p.pared);
    for (let y = 0; y < 86; y += 8) for (let x = (y / 8) % 2 ? -6 : 0; x < W; x += 12) {
      P(x + 1, y + 1, 10, 6, p.paredC); P(x + 1, y + 7, 11, 1, p.paredO); P(x + 11, y + 1, 1, 7, p.paredO);
    }
    // ventanal en arco
    const vx = 92, vy = 8, vw = 84, vh = 70;
    P(vx - 3, vy + 8, vw + 6, vh - 5, '#1b1328');
    for (let i = 0; i < 12; i++) { const r = vw / 2 + 3, d = Math.round(r - Math.sqrt(Math.max(0, r * r - (12 - i) * (12 - i) * 3.2))); P(vx - 3 + d, vy - 4 + i, vw + 6 - 2 * d, 1, '#1b1328'); }
    // cielo con degradado por bandas (dithering de 16 bits)
    for (let y = vy - 2; y < vy + vh; y++) {
      const f = (y - vy) / vh, i = f < .5 ? 0 : 1, g = f < .5 ? f * 2 : (f - .5) * 2;
      for (let x = vx; x < vx + vw; x++) {
        const r = vw / 2, cx = vx + r, dy = vy + 10 - y;
        if (y < vy + 10 && (x - cx) * (x - cx) + dy * dy * 3.2 > r * r) continue;
        const usar = ((x + y) % 2 === 0 ? g + .12 : g - .12) > .5 ? p.cielo[i + 1] : p.cielo[i];
        P(x, y, 1, 1, usar);
      }
    }
    // astro: sol, luna o sol poniente
    const ax = variante === 'dia' ? 148 : variante === 'lofi' ? 118 : 154, ay = variante === 'dia' ? 24 : variante === 'lofi' ? 52 : 22;
    if (variante !== 'lluvia') {
      for (let dy = -6; dy <= 6; dy++) for (let dx = -6; dx <= 6; dx++) if (dx * dx + dy * dy <= 30) P(ax + dx, ay + dy, 1, 1, p.astro);
      if (variante === 'noche') for (let dy = -6; dy <= 6; dy++) for (let dx = -6; dx <= 6; dx++) if ((dx - 3) * (dx - 3) + (dy + 2) * (dy + 2) <= 22 && dx * dx + dy * dy <= 30) P(ax + dx, ay + dy, 1, 1, p.cielo[0]);
    }
    // estrellas que parpadean / nubes
    if (variante === 'noche' || variante === 'lofi') {
      for (let k = 0; k < 18; k++) { const x = vx + 4 + rnd() * (vw - 8), y = vy + 2 + rnd() * 36, ph = rnd() * 6;
        const on = Math.sin(t / 700 + ph * 3) > -.2; if (on) P(x, y, 1, 1, variante === 'lofi' ? '#ffe6c8' : '#fff6ea');
        if (Math.sin(t / 900 + ph * 5) > .93) { P(x - 1, y, 3, 1, '#fff6ea'); P(x, y - 1, 1, 3, '#fff6ea'); } }
    }
    if (variante === 'dia') {
      for (const [cx, cy, s] of [[106, 30, 1], [128, 18, .8], [160, 44, 1.1]]) {
        const x = (cx - vx + t / 900 * s) % (vw + 30) + vx - 15;
        P(x, cy, 16 * s, 3, '#ffffff'); P(x + 3, cy - 2, 9 * s, 2, '#ffffff'); P(x + 2, cy + 3, 14 * s, 1, '#d8eefa');
      }
    }
    // tejados de la ciudad al fondo
    for (let x = vx; x < vx + vw; x += 1) {
      const h = 6 + Math.floor((Math.sin(x * .37) + Math.sin(x * .13) + 2) * 3) + ((x % 17) < 5 ? 5 : 0);
      P(x, vy + vh - h, 1, h, p.tejados);
    }
    if (p.luz) for (let k = 0; k < 9; k++) { const x = vx + 5 + ((k * 37) % (vw - 10)), y = vy + vh - 5 - (k * 7) % 9;
      if (Math.sin(t / 1500 + k * 2.1) > -.6) P(x, y, 2, 2, '#ffd75e'); }
    // lluvia en el cristal
    if (variante === 'lluvia') {
      for (let k = 0; k < 60; k++) { const sx = vx + (k * 53) % vw, v = 40 + (k % 7) * 9;
        const y = vy + ((k * 31 + t / 1000 * v) % (vh + 10)) - 6;
        if (y > vy - 2 && y < vy + vh - 3) P(sx, y, 1, 3, 'rgba(190,210,255,.55)'); }
      for (let k = 0; k < 12; k++) { const x = vx + 3 + (k * 29) % (vw - 6), y = vy + 14 + (k * 17) % 46; P(x, y, 1, 2, 'rgba(220,235,255,.7)'); }
    }
    // parteluces del ventanal
    P(vx + vw / 2 - 1, vy - 4, 2, vh + 4, '#1b1328'); P(vx, vy + 34, vw, 2, '#1b1328');
    P(vx - 5, vy + vh, vw + 10, 4, '#8a7aa8'); P(vx - 5, vy + vh, vw + 10, 1, '#b6a8d0');
    // luz cálida de la lámpara
    if (p.luz) {
      o.save(); o.globalAlpha = .16 + .02 * Math.sin(t / 400);
      for (let r = 46; r > 0; r -= 6) { o.globalAlpha = .045; o.fillStyle = '#ffcf7a'; o.beginPath(); o.arc(30, 58, r, 0, Math.PI * 2); o.fill(); }
      o.restore();
    }
    // suelo
    P(0, 86, W, 22, p.suelo);
    for (let x = 0; x < W; x += 16) { P(x, 86, 1, 22, p.sueloC); }
    P(0, 94, W, 1, p.sueloC); P(0, 102, W, 1, p.sueloC);
    // estantería
    P(4, 20, 34, 3, p.mesaO); P(4, 38, 34, 3, p.mesaO);
    const LIB = ['#e8764f', '#5ef2c5', '#ffd75e', '#a98cff', '#ff8f9c', '#4be3ff'];
    for (let k = 0, x = 6; k < 8; k++) { const h = 9 + (k * 5) % 6; P(x, 20 - h, 3, h, LIB[k % 6]); P(x, 20 - h, 1, h, 'rgba(255,255,255,.25)'); x += 4; }
    for (let k = 0, x = 7; k < 5; k++) { const h = 8 + (k * 3) % 7; P(x, 38 - h, 4, h, LIB[(k + 2) % 6]); x += 5; }
    P(32, 33, 4, 5, '#5a8f5a'); P(31, 31, 2, 2, '#7ec07e'); P(34, 30, 2, 3, '#7ec07e');
    // mesa
    P(14, 70, 150, 4, p.mesa); P(14, 70, 150, 1, '#d18a55'); P(14, 74, 150, 2, p.mesaO);
    P(20, 76, 4, 12, p.mesaO); P(154, 76, 4, 12, p.mesaO);
    // lámpara
    P(27, 66, 8, 4, '#2b2140'); P(30, 50, 2, 16, '#2b2140'); P(24, 44, 14, 7, '#e8764f'); P(24, 44, 14, 1, '#ffa784');
    if (p.luz) P(26, 51, 10, 1, '#fff3b0');
    // libros y taza
    P(40, 64, 20, 3, '#5ef2c5'); P(41, 61, 18, 3, '#a98cff'); P(42, 58, 16, 3, '#ffd75e');
    P(124, 62, 7, 8, '#f8f0e3'); P(131, 64, 2, 4, '#f8f0e3'); P(125, 63, 5, 1, '#8b5a3c');
    for (let k = 0; k < 3; k++) { const y = 58 - ((t / 90 + k * 6) % 16), x = 126 + k * 2 + Math.round(Math.sin((t / 300) + k + y * .4)); P(x, y, 1, 2, 'rgba(255,255,255,.45)'); }
    // libro abierto delante del personaje
    P(82, 66, 26, 4, '#f8f0e3'); P(94, 66, 2, 4, '#c8b89a'); for (let k = 0; k < 3; k++) { P(84, 67 + k, 8, 1, '#c8b89a'); P(98, 67 + k, 8, 1, '#c8b89a'); }
    // personaje coral (sprite del juego a ×2) asomando tras la mesa
    const pj = (x, y, w, h, c) => P(70 + x * 2, 40 + y * 2, w * 2, h * 2, c);
    const oc = '#e8764f', hl = '#ffa784', d = '#b0502f', k = '#1b1328', w = '#fff6ea', ch = '#ff8f9c';
    const glow = Math.floor(t / 600) % 2 ? '#ffd75e' : '#fff3b0';
    const parp = (t % 4200) < 140;
    const bob = Math.round(Math.sin(t / 900)) ;
    const y0 = bob * .5;
    pj(7, 0 + y0, 2, 2, glow); pj(8, 2 + y0, 1, 2, d);
    pj(4, 4 + y0, 8, 1, oc); pj(3, 5 + y0, 10, 10, oc);
    pj(4, 5 + y0, 3, 1, hl); pj(4, 6 + y0, 1, 2, hl); pj(12, 6 + y0, 1, 8, d);
    if (parp) { pj(5, 9 + y0, 2, 1, k); pj(9, 9 + y0, 2, 1, k); }
    else { pj(5, 8 + y0, 2, 2, k); pj(9, 8 + y0, 2, 2, k); pj(5, 8 + y0, 1, 1, w); pj(9, 8 + y0, 1, 1, w); }
    pj(4, 11 + y0, 1, 1, ch); pj(11, 11 + y0, 1, 1, ch);
    // la mesa tapa la parte de abajo
    P(14, 70, 150, 4, p.mesa); P(14, 70, 150, 1, '#d18a55');
    P(82, 66, 26, 4, '#f8f0e3'); P(94, 66, 2, 4, '#c8b89a');
    // manitas sujetando el libro
    P(80, 66, 4, 3, oc); P(106, 66, 4, 3, oc);
    // notas musicales que flotan
    for (let k = 0; k < 2; k++) {
      const f = ((t / 4000) + k * .5) % 1, x = 112 + k * 10 + Math.sin(f * 6 + k) * 3, y = 54 - f * 30;
      o.globalAlpha = Math.sin(f * Math.PI) * .8;
      P(x, y, 2, 2, '#ffd75e'); P(x + 2, y - 5, 1, 6, '#ffd75e'); P(x + 2, y - 5, 2, 1, '#ffd75e');
      o.globalAlpha = 1;
    }
  }
  const api = { dibujarEscena, W, H };
  if (typeof module !== 'undefined') module.exports = api; else raiz.Escena = api;
})(this);
