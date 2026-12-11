// La rana pescadora · escenas pixel art a 192×108 (×10 = 1920×1080).
// Dibuja en un búfer RGBA propio: funciona en Node (vídeo) y en el navegador (página).
//
//   const L = new Lienzo();  dibujar(L, estado, t);  L.px  → Uint8ClampedArray RGBA
//   estado = { escena, titulo, peces, ultimoPez, basura: [tipos], captura: { tipo, t } | null, tBarco,
//              tCancion (s desde que empezó la canción),
//              mezcla: { escena, f } (transición opcional a otra escena, f de 0 a 1) }
(function (raiz) {
  'use strict';
  const W = 192, H = 108, HORIZ = 50;
  let TONO = 0; // hora del día de la escena actual

  // ── búfer ────────────────────────────────────────────────────────────────
  const cache = {};
  function rgb(c) {
    if (cache[c]) return cache[c];
    const n = parseInt(c.slice(1), 16);
    return (cache[c] = [(n >> 16) & 255, (n >> 8) & 255, n & 255]);
  }
  class Lienzo {
    constructor() { this.px = new Uint8ClampedArray(W * H * 4); }
    P(x, y, w, h, c, a = 1) {
      x = Math.round(x); y = Math.round(y);
      const x0 = Math.max(0, x), y0 = Math.max(0, y), x1 = Math.min(W, x + w), y1 = Math.min(H, y + h);
      if (x1 <= x0 || y1 <= y0) return;
      const [r, g, b] = rgb(c), px = this.px;
      for (let j = y0; j < y1; j++) for (let i = x0; i < x1; i++) {
        const k = (j * W + i) * 4;
        if (a >= 1) { px[k] = r; px[k + 1] = g; px[k + 2] = b; }
        else { px[k] += (r - px[k]) * a; px[k + 1] += (g - px[k + 1]) * a; px[k + 2] += (b - px[k + 2]) * a; }
        px[k + 3] = 255;
      }
    }
    get(x, y) { const k = (y * W + x) * 4; return [this.px[k], this.px[k + 1], this.px[k + 2]]; }
    set(x, y, r, g, b) { const k = (y * W + x) * 4; this.px[k] = r; this.px[k + 1] = g; this.px[k + 2] = b; this.px[k + 3] = 255; }
    linea(x0, y0, x1, y1, c, a = 1) {
      const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
      for (let i = 0; i <= n; i++) this.P(x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n, 1, 1, c, a);
    }
    disco(cx, cy, r, c, a = 1) {
      for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) if (x * x + y * y <= r * r + r * .8) this.P(cx + x, cy + y, 1, 1, c, a);
    }
    anillo(cx, cy, rx, ry, c, a = 1) {
      const n = Math.ceil(rx * 6);
      for (let i = 0; i < n; i++) { const an = i / n * Math.PI * 2; this.P(cx + Math.cos(an) * rx, cy + Math.sin(an) * ry, 1, 1, c, a); }
    }
  }

  // ── fuente pixel 5×7 de anchura variable ────────────────────────────────────
  const G = {
    A: '01110/10001/10001/11111/10001/10001/10001', B: '11110/10001/10001/11110/10001/10001/11110',
    C: '01111/10000/10000/10000/10000/10000/01111', D: '11110/10001/10001/10001/10001/10001/11110',
    E: '11111/10000/10000/11110/10000/10000/11111', F: '11111/10000/10000/11110/10000/10000/10000',
    G: '01111/10000/10000/10011/10001/10001/01111', H: '10001/10001/10001/11111/10001/10001/10001',
    I: '111/010/010/010/010/010/111', J: '00111/00010/00010/00010/00010/10010/01100',
    K: '10001/10010/10100/11000/10100/10010/10001', L: '10000/10000/10000/10000/10000/10000/11111',
    M: '10001/11011/10101/10101/10001/10001/10001', N: '10001/11001/10101/10011/10001/10001/10001',
    O: '01110/10001/10001/10001/10001/10001/01110', P: '11110/10001/10001/11110/10000/10000/10000',
    Q: '01110/10001/10001/10001/10101/10010/01101', R: '11110/10001/10001/11110/10100/10010/10001',
    S: '01111/10000/10000/01110/00001/00001/11110', T: '11111/00100/00100/00100/00100/00100/00100',
    U: '10001/10001/10001/10001/10001/10001/01110', V: '10001/10001/10001/10001/10001/01010/00100',
    W: '10001/10001/10001/10101/10101/10101/01010', X: '10001/10001/01010/00100/01010/10001/10001',
    Y: '10001/10001/01010/00100/00100/00100/00100', Z: '11111/00001/00010/00100/01000/10000/11111',
    0: '01110/10011/10101/10101/11001/10001/01110', 1: '010/110/010/010/010/010/111',
    2: '01110/10001/00001/00110/01000/10000/11111', 3: '11110/00001/00001/01110/00001/00001/11110',
    4: '00010/00110/01010/10010/11111/00010/00010', 5: '11111/10000/11110/00001/00001/10001/01110',
    6: '00110/01000/10000/11110/10001/10001/01110', 7: '11111/00001/00010/00100/01000/01000/01000',
    8: '01110/10001/10001/01110/10001/10001/01110', 9: '01110/10001/10001/01111/00001/00010/01100',
    ' ': '000/000/000/000/000/000/000', '.': '0/0/0/0/0/0/1', ',': '00/00/00/00/00/01/10', "'": '1/1/0/0/0/0/0',
    '-': '000/000/000/111/000/000/000', ':': '0/0/1/0/1/0/0', '!': '1/1/1/1/1/0/1', '?': '01110/10001/00001/00110/00100/00000/00100',
    '¡': '1/0/1/1/1/1/1', '¿': '00100/00000/00100/01100/10000/10001/01110', '·': '0/0/0/1/0/0/0',
    'x': '00000/00000/10001/01010/00100/01010/10001', '♪': '00110/00101/00100/00100/01100/11100/01000',
    '(': '01/10/10/10/10/10/01', ')': '10/01/01/01/01/01/10', '/': '00001/00010/00010/00100/01000/01000/10000',
    '&': '01100/10010/10100/01000/10101/10010/01101',
  };
  const ACENTO = { 'Á': 'A', 'É': 'E', 'Í': 'I', 'Ó': 'O', 'Ú': 'U', 'Ü': 'U', 'Ñ': 'N' };
  function glifo(ch) { const g = G[ch] || G['?']; return g.split('/'); }
  function anchoTexto(s) { let w = 0; for (const ch of s.toUpperCase()) w += glifo(ACENTO[ch] || (ch === '×' ? 'x' : ch))[0].length + 1; return w - 1; }
  function texto(L, s, x, y, c, sombra, alfa = 1) {
    for (const ch0 of s.toUpperCase()) {
      const ch = ch0 === '×' ? 'x' : ch0, base = ACENTO[ch] || ch, filas = glifo(base), w = filas[0].length;
      const pinta = (dx, dy, col) => {
        filas.forEach((f, j) => { for (let i = 0; i < w; i++) if (f[i] === '1') L.P(x + i + dx, y + j + dy, 1, 1, col, alfa); });
        if (ACENTO[ch]) {
          const m = x + dx + Math.floor(w / 2);
          if (ch === 'Ñ') { L.P(m - 2, y + dy - 2, 2, 1, col); L.P(m, y + dy - 3, 2, 1, col); }
          else if (ch === 'Ü') { L.P(m - 1, y + dy - 2, 1, 1, col); L.P(m + 1, y + dy - 2, 1, 1, col); }
          else { L.P(m, y + dy - 2, 1, 1, col); L.P(m + 1, y + dy - 3, 1, 1, col); }
        }
      };
      if (sombra) pinta(1, 1, sombra);
      pinta(0, 0, c);
      x += w + 1;
    }
  }

  // ── utilidades ───────────────────────────────────────────────────────────────
  function azar(s) { return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
  const mezclaCol = (a, b, f) => { const A = rgb(a), B = rgb(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * f).toString(16).padStart(2, '0')).join(''); };
  const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(v => (v + .5) / 16);

  function cielo(L, cols, hasta) {
    for (let y = 0; y < hasta; y++) {
      const f = y / hasta * (cols.length - 1), i = Math.min(cols.length - 2, Math.floor(f)), g = f - i;
      for (let x = 0; x < W; x++) L.P(x, y, 1, 1, g > BAYER[(y % 4) * 4 + (x % 4)] ? cols[i + 1] : cols[i]);
    }
  }
  function montes(L, base, alto, col, semilla, rug) {
    for (let x = 0; x < W; x++) {
      const h = alto * (.55 + .25 * Math.sin(x * .031 + semilla) + .2 * Math.sin(x * .087 + semilla * 2)) + (rug ? Math.sin(x * .6 + semilla) : 0);
      L.P(x, base - h, 1, h + 1, col);
    }
  }
  // agua: refleja lo que hay sobre el horizonte, con ondas, y la tiñe
  function agua(L, tinte, fuerza, t, ondas = 1) {
    for (let y = HORIZ; y < H; y++) {
      const d = y - HORIZ, src = HORIZ - 1 - Math.floor(d * .9);
      const off = Math.round(Math.sin(y * .7 + t * 2.2) * ondas * (.5 + d / 60));
      const [tr, tg, tb] = rgb(tinte), f = fuerza + d / (H - HORIZ) * .25;
      for (let x = 0; x < W; x++) {
        let r = 0, g = 0, b = 0;
        if (src >= 0) { const xs = Math.min(W - 1, Math.max(0, x + off));[r, g, b] = L.get(xs, src); }
        L.set(x, y, r + (tr - r) * f, g + (tg - g) * f, b + (tb - b) * f);
      }
    }
    // destellos que se mueven
    const rnd = azar(99);
    for (let k = 0; k < 26; k++) {
      const y = HORIZ + 2 + Math.floor(rnd() * (H - HORIZ - 4)), x = (rnd() * W + t * (4 + rnd() * 6)) % W;
      if (Math.sin(t * 1.3 + k) > .2) L.P(x, y, 2 + Math.floor(rnd() * 4), 1, '#ffffff', .18);
    }
  }
  function torii(L, x, y, col, osc, alfa = 1) {
    L.P(x, y, 30, 3, col, alfa); L.P(x - 2, y - 1, 34, 2, col, alfa); L.P(x - 2, y - 2, 4, 1, col, alfa); L.P(x + 28, y - 2, 4, 1, col, alfa);
    L.P(x + 3, y + 6, 24, 2, col, alfa); L.P(x + 14, y + 3, 2, 3, col, alfa);
    L.P(x + 5, y + 3, 3, 26, col, alfa); L.P(x + 22, y + 3, 3, 26, col, alfa);
    L.P(x - 2, y - 2, 34, 1, osc, alfa);
  }
  function linterna(L, x, y, luz) {
    L.P(x + 1, y, 6, 2, '#6e6a78'); L.P(x, y + 2, 8, 2, '#8c8896'); L.P(x + 2, y + 4, 4, 4, '#8c8896');
    L.P(x + 3, y + 5, 2, 2, luz ? '#ffd06a' : '#4a4652'); L.P(x + 1, y + 8, 6, 2, '#6e6a78'); L.P(x + 2, y + 10, 4, 6, '#7c7886');
    if (luz) L.disco(x + 4, y + 6, 6, '#ffcf6a', .08);
  }
  function nenufares(L, t, col, flor) {
    for (const [x, y, r] of [[18, 92, 5], [36, 100, 4], [150, 96, 6], [170, 88, 4], [128, 104, 5]]) {
      const dy = Math.round(Math.sin(t * .8 + x) * .5);
      for (let j = -Math.ceil(r / 2); j <= Math.ceil(r / 2); j++) { const w = Math.round(Math.sqrt(Math.max(0, r * r - j * j * 4)) * 2); L.P(x - w / 2, y + j + dy, w, 1, col); }
      L.P(x, y - 1 + dy, 3, 1, mezclaCol(col, '#000000', .35));
      if (flor && x % 2 === 0) { L.P(x - 1, y - 3 + dy, 3, 2, flor); L.P(x, y - 4 + dy, 1, 1, '#ffffff'); }
    }
  }
  function lluvia(L, t, col, n, vel) {
    const rnd = azar(5);
    for (let k = 0; k < n; k++) {
      const x0 = rnd() * (W + 40), v = vel * (.8 + rnd() * .4), y = ((rnd() * H + t * v) % (H + 10)) - 6;
      const x = (x0 - (y + 6) * .25) % W;
      L.P(x, y, 1, 3, col, .55);
    }
    // gotas que caen en el agua
    for (let k = 0; k < 10; k++) {
      const ph = (t * .9 + k * .37) % 1, rr = azar(k * 7 + Math.floor(t * .9 + k * .37));
      const x = 8 + rr() * (W - 16), y = HORIZ + 6 + rr() * (H - HORIZ - 10);
      L.anillo(x, y, 1 + ph * 5, .5 + ph * 1.6, col, .5 * (1 - ph));
    }
  }

  // ── fondos ─────────────────────────────────────────────────────────────────────
  const ESCENAS = {
    estanque(L, t) {
      cielo(L, ['#8fc6ee', '#cfe6f0', '#ffe2c0', '#ffd3a8'], HORIZ);
      { const sy = 18 + Math.abs(TONO) * 22; L.disco(150, sy, 7, TONO > .3 ? '#ffb070' : '#fff4cf'); L.disco(150, sy, 11, '#fff4cf', .12); }
      for (const [x0, y, s] of [[20, 12, 1], [90, 22, .7], [120, 8, .9]]) { const x = (x0 + t * 1.2 * s) % (W + 40) - 20; L.P(x, y, 18 * s, 3, '#ffffff', .85); L.P(x + 4, y - 2, 10 * s, 2, '#ffffff', .85); }
      montes(L, HORIZ, 22, '#9fb0d6', 1.3); montes(L, HORIZ, 13, '#7f93c0', 4.1);
      L.P(0, HORIZ - 4, W, 4, '#5f8a6a'); // orilla lejana
      for (let x = 2; x < W; x += 7) L.P(x, HORIZ - 6 - (x * 7 % 4), 4, 3, '#4f7a5a');
      torii(L, 140, 20, '#d64a3a', '#8e2c25');
      // pino a la izquierda
      L.P(10, 14, 3, 36, '#5a3a2a');
      for (const [x, y, w] of [[0, 12, 26], [3, 6, 20], [6, 1, 14]]) { L.P(x, y, w, 5, '#2f5e46'); L.P(x + 2, y, w - 4, 1, '#3f7a5a'); }
      agua(L, '#3f7fa0', .35, t);
      nenufares(L, t, '#4f9a5a', '#ff9fc0');
    },
    lluvia(L, t) {
      cielo(L, ['#5b6680', '#7d879c', '#9aa2b2'], HORIZ);
      montes(L, HORIZ, 20, '#6f7a92', 1.3); montes(L, HORIZ, 12, '#5d6882', 4.1);
      L.P(0, HORIZ - 4, W, 4, '#465a52');
      torii(L, 140, 20, '#a8453c', '#6e2a25');
      L.P(10, 14, 3, 36, '#3e2c26');
      for (const [x, y, w] of [[0, 12, 26], [3, 6, 20], [6, 1, 14]]) L.P(x, y, w, 5, '#2b4a3e');
      agua(L, '#3c5266', .45, t, .6);
      nenufares(L, t, '#3f7a52', null);
    },
    neon(L, t) {
      cielo(L, ['#0b0820', '#1d1040', '#3a1a5a'], HORIZ);
      // ciudad
      const rnd = azar(42);
      for (let x = 0; x < W;) {
        const w = 8 + Math.floor(rnd() * 14), h = 14 + Math.floor(rnd() * 30), y = HORIZ - h;
        L.P(x, y, w, h, rnd() < .5 ? '#140c2a' : '#1c1236');
        for (let wy = y + 3; wy < HORIZ - 2; wy += 3) for (let wx = x + 2; wx < x + w - 2; wx += 3)
          if (rnd() < .35) L.P(wx, wy, 1, 1, rnd() < .5 ? '#ffcf6a' : '#7fe8ff', Math.sin(t * .5 + wx * wy) > -.7 ? .9 : .2);
        if (rnd() < .45) { const nc = ['#ff4fa3', '#3ff0ff', '#b46bff', '#ffd35a'][Math.floor(rnd() * 4)], sy = y + 3 + Math.floor(rnd() * 6);
          const parp = Math.sin(t * (2 + rnd() * 3) + x) > -.85 ? 1 : .25;
          L.P(x + 1, sy, 2, Math.min(12, h - 6), nc, parp); L.P(x - 1, sy - 1, 6, Math.min(14, h - 4), nc, .12 * parp); }
        x += w + Math.floor(rnd() * 3);
      }
      // carteles grandes
      const p1 = Math.sin(t * 3.1) > -.9 ? 1 : .3;
      L.P(40, 18, 22, 8, '#ff4fa3', .18 * p1); L.P(42, 20, 18, 4, '#ff4fa3', p1); L.P(44, 21, 14, 2, '#ffd0e6', p1);
      L.P(100, 12, 6, 20, '#3ff0ff', .18); L.P(101, 13, 4, 18, '#3ff0ff'); for (let k = 0; k < 4; k++) L.P(102, 15 + k * 4, 2, 2, '#0b0820');
      L.P(0, HORIZ - 3, W, 3, '#120a24');
      // torii de neón
      torii(L, 140, 20, '#3ff0ff', '#bffaff', .9);
      L.P(136, 16, 40, 16, '#3ff0ff', .06);
      agua(L, '#120a30', .25, t, 1.2);
      lluvia(L, t, '#9fdcff', 70, 80);
      nenufares(L, t, '#245a5a', '#ff4fa3');
    },
    sakura(L, t) {
      cielo(L, ['#bcd8f2', '#f6dcea', '#ffe8f0'], HORIZ);
      montes(L, HORIZ, 20, '#b8b8dc', 1.3); montes(L, HORIZ, 12, '#a0a2cc', 4.1);
      L.P(0, HORIZ - 4, W, 4, '#7a9a7a');
      torii(L, 140, 20, '#d64a3a', '#8e2c25');
      L.P(12, 10, 4, 40, '#5a3a3a'); L.linea(14, 22, 30, 10, '#5a3a3a');
      for (const [x, y, r] of [[10, 8, 10], [26, 6, 9], [36, 14, 6], [2, 18, 7]]) { L.disco(x, y, r, '#f7a8c8'); L.disco(x - 2, y - 2, r - 4, '#ffd0e2'); }
      agua(L, '#6f9fbf', .3, t);
      nenufares(L, t, '#5aa060', '#ffffff');
      const rnd = azar(3);
      for (let k = 0; k < 24; k++) { const v = 6 + rnd() * 8, x = (rnd() * W + t * v * 1.5) % W, y = (rnd() * H + t * v) % H; L.P(x, y, 2, 1, '#ffc0d8'); }
    },
    farolillos(L, t) {
      cielo(L, ['#0e1430', '#1c2550', '#2a3466'], HORIZ);
      const rnd = azar(8);
      for (let k = 0; k < 30; k++) { const x = rnd() * W, y = rnd() * 36; if (Math.sin(t + k * 3) > -.4) L.P(x, y, 1, 1, '#fff6ea'); }
      montes(L, HORIZ, 18, '#1a2244', 1.3); L.P(0, HORIZ - 4, W, 4, '#141a30');
      torii(L, 140, 20, '#7a2a30', '#4a1a20');
      L.linea(0, 14, 96, 22, '#2a2a3a'); L.linea(96, 22, 192, 12, '#2a2a3a');
      for (let k = 0; k < 9; k++) { const x = 8 + k * 21, y = (k < 5 ? 14 + k * 1.7 : 22 - (k - 4) * 2) + 1;
        L.P(x - 3, y + 1, 7, 6, '#e8503a'); L.P(x - 2, y + 2, 5, 4, '#ff9a5a'); L.disco(x, y + 4, 6, '#ffb060', .1 + .03 * Math.sin(t * 3 + k)); }
      agua(L, '#0e1838', .3, t);
      nenufares(L, t, '#1f4a40', null);
      for (let k = 0; k < 14; k++) { const r2 = azar(k + 50), x = (r2() * W + Math.sin(t * .4 + k) * 10) % W, y = 40 + r2() * 60 + Math.sin(t * .7 + k * 2) * 4;
        if (Math.sin(t * 1.7 + k * 1.3) > 0) L.P(x, y, 1, 1, '#d8ff7a'); }
    },
    // Ruinas de un santuario en el bosque: torii roto con musgo, escalones, linternas viejas y bambú
    ruinas(L, t) {
      cielo(L, ['#a8d0e8', '#d8ead8', '#f0ecd0'], HORIZ);
      { const sy = 16 + Math.abs(TONO) * 22; L.disco(40, sy, 6, TONO > .3 ? '#ffb070' : '#fff6d8'); L.disco(40, sy, 10, '#fff6d8', .12); }
      montes(L, HORIZ, 24, '#9cb8a8', 2.2); montes(L, HORIZ, 15, '#7fa08c', 5.3);
      // escalones de piedra que suben al santuario (al fondo)
      for (let k = 0; k < 6; k++) { const w = 26 - k * 3, y = HORIZ - 4 - k * 3; L.P(96 - w / 2, y, w, 3, k % 2 ? '#a8a49a' : '#9a968c'); L.P(96 - w / 2, y, w, 1, '#c4c0b4'); L.P(96 - w / 2 + 2, y, 3, 1, '#6f9a5a'); }
      L.P(0, HORIZ - 4, W, 4, '#4f7a52');
      for (let x = 1; x < W; x += 5) L.P(x, HORIZ - 6 - (x * 3 % 4), 3, 3, '#3f6a44');
      // torii viejo: desconchado, con musgo y enredaderas; a su lado, un pilar caído en la orilla
      const tc = '#a24a3a', mu = '#6aa04e';
      torii(L, 140, 20, tc, '#6e3226');
      for (const [x, y, w] of [[138, 18, 7], [151, 18, 5], [163, 19, 6], [145, 24, 3], [162, 24, 3], [145, 36, 3], [162, 42, 3], [145, 46, 3]]) L.P(x, y, w, 2, mu);
      for (const [x, l] of [[141, 7], [150, 4], [157, 9], [168, 5]]) { const sw = Math.round(Math.sin(t * .7 + x) * .6); L.P(x + sw, 22, 1, l, '#4f8a3e'); L.P(x + sw, 22 + l, 1, 1, '#7fc05a'); }
      L.P(176, HORIZ - 5, 14, 3, tc); L.P(176, HORIZ - 5, 14, 1, '#6e3226'); L.P(178, HORIZ - 6, 6, 1, mu);
      // linternas de piedra apagadas, con musgo
      for (const lx of [112, 180]) { linterna(L, lx, HORIZ - 18, false); L.P(lx, HORIZ - 18, 5, 1, mu); L.P(lx + 4, HORIZ - 10, 3, 1, mu); }
      // bambú a la izquierda, que se mece
      for (const [bx, h, f] of [[4, 50, 0], [10, 46, 1.3], [16, 52, 2.1], [24, 40, .7]]) {
        const sw = Math.round(Math.sin(t * .6 + f) * 1.2);
        L.P(bx + sw, HORIZ - h, 2, h, '#5f9a4a'); for (let y = HORIZ - h + 6; y < HORIZ; y += 8) L.P(bx + sw, y, 2, 1, '#3f6a34');
        for (let k = 0; k < 3; k++) L.linea(bx + sw + 1, HORIZ - h + 4 + k * 9, bx + sw + 7 + k, HORIZ - h + 2 + k * 9, '#4f8a3e');
      }
      agua(L, '#4f8a78', .38, t);
      nenufares(L, t, '#4f9a5a', '#ffffff');
      // hojas que caen
      const rnd = azar(13);
      for (let k = 0; k < 8; k++) { const v = 4 + rnd() * 5, x = (rnd() * W + t * v + Math.sin(t + k) * 6) % W, y = (rnd() * H + t * v * .8) % H; L.P(x, y, 2, 1, k % 2 ? '#a8c86a' : '#d8b85a'); }
    },
    // Bosque de noche con luciérnagas: troncos altos, luna, juncos y luces que flotan sobre el agua
    luciernagas(L, t) {
      cielo(L, ['#08122a', '#122242', '#1c3050'], HORIZ);
      L.disco(150, 14, 6, '#f6f0d8'); L.disco(153, 12, 5, '#122242'); L.disco(150, 14, 11, '#f6f0d8', .06); // luna creciente
      const rs = azar(17);
      for (let k = 0; k < 24; k++) { const x = rs() * W, y = rs() * 30; if (Math.sin(t * .8 + k * 2.3) > -.3) L.P(x, y, 1, 1, '#e8eeff', .8); }
      montes(L, HORIZ, 16, '#0f1c30', 3.1);
      // árboles: troncos y copas oscuras a los lados
      for (const [x, w, c] of [[0, 7, '#0a1420'], [14, 5, '#0d1826'], [172, 8, '#0a1420'], [186, 6, '#0d1826'], [120, 4, '#101c2c']]) L.P(x, 0, w, HORIZ, c);
      for (const [x, y, r] of [[4, 4, 14], [18, 10, 11], [176, 6, 15], [124, 12, 9], [100, 2, 8]]) L.disco(x, y, r, '#0b1a22');
      L.P(0, HORIZ - 3, W, 3, '#0c1a1c');
      // juncos en primer plano
      for (let x = 150; x < W; x += 3) { const h = 10 + (x * 7 % 9), sw = Math.round(Math.sin(t * .9 + x) * 1); L.P(x + sw, H - h, 1, h, '#16302a'); if (x % 9 === 0) L.P(x + sw, H - h - 3, 1, 3, '#3a2a1a'); }
      agua(L, '#0a1a2c', .3, t, .7);
      nenufares(L, t, '#173a30', null);
      // luciérnagas: cada una con su camino lento y su parpadeo; se reflejan en el agua
      for (let k = 0; k < 34; k++) {
        const r2 = azar(k * 31 + 7), x0 = r2() * W, y0 = 8 + r2() * 80, v = .15 + r2() * .25, ph = r2() * 6.28;
        const x = (x0 + Math.sin(t * v + ph) * 14 + t * 1.5 * (r2() - .5)) % W, y = y0 + Math.sin(t * v * 1.7 + ph * 2) * 6;
        const luz = .5 + .5 * Math.sin(t * (1.2 + r2()) + ph);
        if (luz < .25) continue;
        L.disco(x, y, 2, '#d8ff7a', .12 * luz); L.P(x, y, 1, 1, '#f0ffb0', luz);
        if (y < HORIZ) { const ry = 2 * HORIZ - y; if (ry < H) L.P(x, ry, 1, 1, '#d8ff7a', .4 * luz); }
      }
    },
  };

  // ── capturas: peces y basura ─────────────────────────────────────────────────
  // est.captura = { tipo, t }  (t = segundos desde que picó)
  //   0–1,2 el flotador se hunde · 1,2–2,4 la pieza vuela · 1,4–4,4 cartel · peces: alegría · basura: tristeza
  const PIEZAS = {
    naranja: { pez: 1, c: '#ff9a5a', a: '#ff7a3a', n: 'Orange fish' },
    azul:    { pez: 1, c: '#5ab0ff', a: '#3a7fd0', n: 'Blue fish' },
    plata:   { pez: 1, c: '#d8dce8', a: '#9aa2b8', n: 'Silver fish' },
    rosa:    { pez: 1, c: '#ff9fc0', a: '#e0608a', n: 'Pink fish' },
    koi:     { pez: 1, c: '#ffd75e', a: '#ff8a3a', n: 'Golden koi!', raro: 1 },
    bota:    { n: 'An old boot...' },
    lata:    { n: 'A tin can...' },
    rueda:   { n: 'A tire...' },
    chip:    { n: 'A broken chip...' },
  };
  function pieza(L, tipo, px, py, borde) {
    const p = PIEZAS[tipo];
    if (p.pez) {
      const g = p.raro ? 1 : 0;
      L.P(px - 3 - g, py - g, 7 + g * 2, 3 + g, p.c); L.P(px + 4 + g, py - 1 - g, 2, 5 + g * 2, p.a); L.P(px - 2 - g, py, 1, 1, borde);
      if (p.raro) { L.P(px - 1, py - 1, 2, 1, '#ff8a3a'); L.P(px + 2, py + 1, 2, 1, '#ffffff'); }
    } else if (tipo === 'bota') { L.P(px - 1, py - 4, 4, 6, '#6a4a3a'); L.P(px - 1, py + 1, 7, 2, '#6a4a3a'); L.P(px - 1, py + 2, 7, 1, '#3a2a20'); }
    else if (tipo === 'lata') { L.P(px - 2, py - 3, 4, 6, '#b8bcc8'); L.P(px - 2, py - 1, 4, 2, '#d64a3a'); L.P(px - 2, py - 3, 4, 1, '#ffffff'); }
    else if (tipo === 'rueda') { L.anillo(px, py, 3, 3, '#2a2a30'); L.anillo(px, py, 2, 2, '#3a3a44'); L.P(px, py, 1, 1, '#8a8a96'); }
    else if (tipo === 'chip') { L.P(px - 3, py - 2, 6, 5, '#2a6a4a'); for (let k = 0; k < 3; k++) { L.P(px - 4, py - 1 + k * 2 - 1, 1, 1, '#d8c060'); L.P(px + 3, py - 1 + k * 2 - 1, 1, 1, '#d8c060'); } L.P(px - 1, py - 1, 2, 2, '#3ff0ff'); }
  }

  // ── el barquito que pasa ─────────────────────────────────────────────────────────
  const DUR_BARCO = 18; // = DUR.barco
  function barcoX(tb) { return W + 24 - (W + 60) * (tb / DUR_BARCO); }
  function barco(L, tb, t, escena) {
    if (tb == null || tb < 0 || tb > DUR_BARCO) return;
    const x = Math.round(barcoX(tb)), y = HORIZ + 7 + Math.round(Math.sin(t * 1.8) * .5);
    const neon = escena === 'neon', casco = neon ? '#2a2a44' : '#7a4a2a', borde = neon ? '#ff4fa3' : '#4a2a18';
    // reflejo y estela
    L.P(x - 9, y + 4, 22, 2, '#000000', .18);
    for (let k = 0; k < 4; k++) L.P(x + 14 + k * 4, y + 3 + (k % 2), 3, 1, '#ffffff', .25 - k * .05);
    // casco
    L.P(x - 10, y, 22, 3, casco); L.P(x - 8, y + 3, 18, 1, casco); L.P(x - 10, y, 22, 1, borde);
    if (neon) L.P(x - 9, y + 4, 20, 1, '#3ff0ff', .8);
    // barquero: patito con sombrero de paja, que rema y saluda
    const saluda = x < 140 && x > 30;
    const bx = x - 1, by = y - 7;
    L.P(bx, by, 6, 6, '#fff6ea'); L.P(bx + 5, by + 2, 3, 2, '#ffb03b'); L.P(bx + 3, by + 1, 1, 1, '#1b1328');
    L.P(bx - 2, by - 2, 10, 1, neon ? '#5a4a6a' : '#e6c27a'); L.P(bx, by - 3, 6, 1, neon ? '#5a4a6a' : '#e6c27a'); L.P(bx + 2, by - 4, 2, 1, neon ? '#5a4a6a' : '#e6c27a');
    if (saluda) { const ar = Math.sin(t * 9) > 0 ? -1 : 0; L.P(bx - 3, by + 1 + ar, 2, 2, '#fff6ea'); L.P(bx - 4, by - 1 + ar, 2, 2, '#fff6ea'); }
    else L.linea(bx + 7, by + 3, bx + 13, y + 5, '#6a4228'); // remo
    if (escena === 'farolillos' || neon) { L.P(x + 8, y - 8, 1, 8, '#4a3a2a'); L.P(x + 7, y - 11, 3, 3, neon ? '#3ff0ff' : '#ff9a5a'); L.disco(x + 8, y - 10, 4, neon ? '#3ff0ff' : '#ffb060', .15); }
  }

  // montaña de basura: filas de 6, 5, 4, 3, 2, 1 piezas, cada una sobre la anterior
  function montonPos(k, x, y) {
    let fila = 0, cap = 6, i = k;
    while (i >= cap && cap > 1) { i -= cap; fila++; cap--; }
    if (cap === 1) { fila += i; i = 0; }
    return [x - 48 + fila * 2.5 + i * 5, y - 2 - fila * 4];
  }

  // ── sucesos del cielo: globo y ovni ──────────────────────────────────────────────
  const DUR = { barco: 18, mosca: 6, ovni: 8, globo: 34, sueno: 9.5, estrella: 4 };
  function globo(L, tg, t) {
    if (tg == null || tg > DUR.globo) return;
    const x = -16 + (W + 32) * tg / DUR.globo, y = 30 + Math.sin(t * .6) * 2;
    L.disco(x, y, 7, '#e04a3a'); for (const dx of [-4, 0, 4]) L.P(x + dx - 1, y - 6, 2, 13, '#ffd75e'); L.P(x - 7, y - 1, 14, 2, '#ffd75e');
    L.P(x - 3, y - 6, 2, 3, '#ffffff', .4);
    L.linea(x - 4, y + 5, x - 2, y + 11, '#5a3a2a'); L.linea(x + 4, y + 5, x + 2, y + 11, '#5a3a2a');
    L.P(x - 3, y + 11, 6, 4, '#8a5a38'); L.P(x - 3, y + 11, 6, 1, '#b07a4c');
  }
  function ovni(L, to, t) {
    if (to == null || to > DUR.ovni) return;
    let x, y;
    if (to < 2.5) { x = -14 + (124 + 14) * (to / 2.5); y = 12 + (to / 2.5) * 8; }
    else if (to < 5.5) { x = 124 + Math.sin(t * 3) * 2; y = 20 + Math.sin(t * 5) * 1; }
    else { const f = (to - 5.5) / 2.5; x = 124 + f * f * 120; y = 20 - f * f * 40; }
    if (to > 2.8 && to < 5.3 && Math.sin(t * 25) > -.6)
      for (let k = 0; k < 26; k++) L.P(x - 2 - k * .35, y + 3 + k, 5 + k * .7, 1, '#bfffb0', .18);
    L.P(x - 7, y, 15, 3, '#8a90a8'); L.P(x - 7, y, 15, 1, '#c8cce0'); L.P(x - 3, y - 3, 7, 3, '#7fe8ff'); L.P(x - 2, y - 3, 2, 1, '#ffffff');
    for (let k = 0; k < 4; k++) L.P(x - 6 + k * 4, y + 3, 1, 1, Math.floor(t * 8 + k) % 2 ? '#ffd75e' : '#ff4fa3');
  }
  // estrella fugaz: cruza el cielo en ~1 s; la rana la mira y pide un deseo (corazoncito)
  function estrella(L, te) {
    if (te == null || te > DUR.estrella) return;
    if (te < 1.1) {
      const f = te / 1.1, x = 70 + f * 70, y = 20 + f * 10;
      for (let k = 0; k < 14; k++) L.P(x - k * 1.8, y - k * .32, 1, 1, '#fff6ea', (1 - k / 14) * (f < .85 ? 1 : (1 - f) / .15));
      L.P(x, y, 2, 1, '#ffffff');
    }
  }
  // la mosca: llega zumbando y la lengua la atrapa (3,5–3,9 s)
  function mosca(L, tm, x, y, t) {
    if (tm == null || tm >= 3.9) return null;
    const bx = x + 9, by = y - 13;
    let mx, my;
    if (tm < 3.5) { const f = tm / 3.5; mx = W + 4 + (bx + 26 - W - 4) * f + Math.sin(t * 7) * 4; my = 34 + (by - 6 - 34) * f + Math.sin(t * 11) * 3; }
    else { const f = (tm - 3.5) / .4, f2 = f < .5 ? 1 : 2 - f * 2; mx = bx + 26 * f2; my = by - 6 * f2; }
    L.P(mx, my, 2, 1, '#1b1328'); if (Math.floor(t * 30) % 2) L.P(mx, my - 1, 2, 1, '#d8e8ff', .8);
    return [mx, my];
  }

  // ── la rana ───────────────────────────────────────────────────────────────────
  const EXTRA = {};   // planos añadidos (aventura): { f(L, t), y } — Pip en tierra, sin muelle ni sedal
  function rana(L, x, y, t, est, escena) {
    const tierra = !!(EXTRA[escena] && EXTRA[escena].tierra); if (tierra) est = { ...est, captura: null, eventos: est.eventos && est.eventos.sueno != null ? { sueno: est.eventos.sueno } : {} };
    const ver = '#5fb84a', osc = '#357a2e', claro = '#b8e07a', borde = '#1d3a1a';
    const cap = est.captura && est.captura.t < 5.2 ? est.captura : null;
    const pesca = cap ? cap.t : null, P0 = cap ? PIEZAS[cap.tipo] : null;
    const resp = Math.round(Math.sin(t * 1.6) * .5 + .5);
    // muelle
    const balsa = !!(EXTRA[escena] && EXTRA[escena].balsa), bob = Math.round(Math.sin(t * 1.3));
    if (balsa) { for (let k = 0; k < 7; k++) { L.P(x - 18 + k * 8, y + 5 + bob, 8, 5, '#5a3a1e'); L.P(x - 17 + k * 8, y + 5 + bob, 6, 2, '#8a5a32'); L.P(x - 17 + k * 8, y + 8 + bob, 6, 1, '#3a2412'); }
      L.P(x - 18, y + 1 + bob, 56, 4, '#a87a48'); L.P(x - 18, y + 1 + bob, 56, 1, '#d09a5c'); for (let k = x - 14; k < x + 38; k += 9) L.P(k, y + 2 + bob, 1, 3, '#7a5230'); L.P(x - 20, y + 4 + bob, 3, 2, '#d8c8a0'); }
    if (!tierra && !balsa) { L.P(0, y + 1, x + 34, 4, '#8a5a38'); L.P(0, y + 1, x + 34, 1, '#b07a4c');
    for (let px = 4; px < x + 34; px += 10) L.P(px, y + 2, 1, 3, '#6a4228');
    for (const px of [6, x + 2, x + 28]) L.P(px, y + 5, 3, 14, '#5a3820'); }
    // montoncito de basura (lo que ha ido sacando)
    const bas = est.basura || [];
    bas.forEach((tp, k) => { const [mx, my] = montonPos(k, x, y); pieza(L, tp, mx, my, borde); });
    // cubo con los peces
    const bx = x - 14;
    L.P(bx, y - 8, 10, 9, '#3a2418'); L.P(bx + 1, y - 7, 8, 8, '#a8743e'); L.P(bx + 1, y - 4, 8, 1, '#6a4228'); L.P(bx + 1, y - 7, 8, 1, '#5aa0c0');
    if (est.peces > 0) { const u = PIEZAS[est.ultimoPez || 'naranja']; L.P(bx + 6, y - 11, 2, 4, u.c); L.P(bx + 5, y - 12, 4, 1, u.a); }
    // contorno + cuerpo
    const cuerpo = [[x, y - 11, 18, 11], [x - 1, y - 17, 20, 8], [x + 1, y - 20, 6, 4], [x + 11, y - 20, 6, 4]];
    for (const [a, b, c, d] of cuerpo) L.P(a - 1, b - 1, c + 2, d + 2, borde);
    for (const [a, b, c, d] of cuerpo) L.P(a, b, c, d, ver);
    L.P(x + 4, y - 9 + resp, 10, 8 - resp, claro);
    L.P(x - 1, y - 2, 6, 2, ver); L.P(x + 13, y - 2, 6, 2, ver); L.P(x - 1, y - 1, 6, 1, osc); L.P(x + 13, y - 1, 6, 1, osc);
    if (escena === 'lluvia') for (let k = 0; k < 9; k++) L.P(x - 1 + k * 2, y - 11, 1, 9, k % 2 ? '#a88a4a' : '#c8a860');
    // ánimo
    const feliz = P0 && P0.pez && pesca > 1.9 && pesca < 3.8;
    const triste = P0 && !P0.pez && pesca > 2.2;
    const asombro = P0 && pesca < 1.2;
    const parp = (t % 5.3) < .14;
    const EV = est.eventos || {}, sue = EV.sueno, tm = EV.mosca, to = EV.ovni;
    const dormida = sue != null && sue > 1 && sue < 6.6, modorra = sue != null && sue <= 1;
    const despierta = sue != null && sue >= 6.6 && sue < 7.3;
    const miraArriba = to != null && to > 1.5 && to < 6.5;
    const masca = tm != null && tm >= 3.9 && tm < 5.8;
    for (const ox of [x + 2, x + 12]) {
      L.P(ox, y - 19, 4, 3, '#ffffff');
      if (feliz) { L.P(ox, y - 18, 1, 1, borde); L.P(ox + 1, y - 19, 2, 1, borde); L.P(ox + 3, y - 18, 1, 1, borde); }
      else if (triste) { L.P(ox, y - 19, 4, 1, ver); L.P(ox + 1, y - 17, 2, 1, borde); L.P(ox + (ox > x + 5 ? 0 : 3), y - 19, 1, 2, ver); }
      else if (dormida) { L.P(ox, y - 19, 4, 2, ver); L.P(ox, y - 17, 4, 1, borde); }
      else if (modorra) { L.P(ox, y - 19, 4, 1, ver); L.P(ox + 2, y - 17, 2, 1, borde); }
      else if (despierta) L.P(ox + 1, y - 19, 2, 3, borde);
      else if (miraArriba || (EV.estrella != null && EV.estrella < 3.8)) L.P(ox + 2, y - 19, 2, 2, borde);
      else if (parp) L.P(ox, y - 17, 4, 1, borde);
      else if (asombro) L.P(ox + 1, y - 18, 2, 2, borde);
      else L.P(ox + 2, y - 18, 2, 2, borde);
    }
    if (escena === 'neon') { L.P(x + 1, y - 19, 16, 3, '#3ff0ff', .85); L.P(x + 1, y - 18, 16, 1, '#bffaff'); L.P(x - 1, y - 21, 20, 6, '#3ff0ff', .12); }
    // boca y mofletes
    if (triste) { L.P(x + 6, y - 14, 6, 1, borde); L.P(x + 5, y - 13, 1, 1, borde); L.P(x + 12, y - 13, 1, 1, borde);
      const lg = ((pesca - 2.2) * 6) % 5; L.P(x + 3, y - 16 + lg, 1, 2, '#7fd0ff'); }
    else { L.P(x + 5, y - 13, 8, 1, borde); L.P(x + 4, y - 14, 1, 1, borde); L.P(x + 13, y - 14, 1, 1, borde); }
    if (feliz) L.P(x + 6, y - 12, 6, 1, '#d8507a');
    if (masca) L.P(x + 7, y - 12 + (Math.floor(t * 6) % 2), 4, 1, '#d8507a');
    if (miraArriba) L.P(x + 8, y - 13, 2, 2, borde);
    if (asombro) L.P(x + 8, y - 13, 2, 2, borde);
    L.P(x + 1, y - 14, 2, 1, '#ff8f9c'); L.P(x + 15, y - 14, 2, 1, '#ff8f9c');
    // sombrero de paja (kasa)
    const hc = escena === 'neon' ? '#5a4a6a' : '#e6c27a', hs = escena === 'neon' ? '#3a2e48' : '#b08a4a';
    const caido = triste || dormida ? 1 : 0;
    for (let k = 0; k < 6; k++) L.P(x + 9 - (k * 2 + 1) - 2, y - 22 - (5 - k) + caido, (k * 2 + 1) * 2 + 4, 1, hc);
    L.P(x - 5, y - 22 + caido, 28, 2, hs); L.P(x - 5, y - 22 + caido, 28, 1, hc);
    if (escena === 'neon') L.P(x - 5, y - 21 + caido, 28, 1, '#ff4fa3');
    // sueño: zetas que suben; al despertar (o al ver el ovni), sobresalto
    if (dormida) for (let k = 0; k < 3; k++) { const f = ((sue - 1) * .5 + k / 3) % 1; texto(L, 'z', x + 20 + f * 10 + k * 2, y - 26 - f * 14, '#e8f0ff'); }
    if (despierta || (to != null && to > 1.5 && to < 2.6)) { L.P(x + 21, y - 34, 2, 5, '#ffd75e'); L.P(x + 21, y - 28, 2, 2, '#ffd75e'); }
    // la mosca y el lengüetazo
    const pm = mosca(L, tm, x, y, t);
    if (tm != null && tm >= 3.5 && tm < 3.9 && pm) L.linea(x + 9, y - 12, pm[0], pm[1] + 1, '#e86a8a');
    // nubecita de pena
    if (triste) for (let k = 0; k < 3; k++) L.P(x + 3 + k * 5, y - 33 + ((t * 4 + k) % 2 > 1 ? 1 : 0), 1, 3, '#7fa8ff', .8);
    // saluda al barquito con la mano libre
    const tb = (est.eventos || {}).barco, bxb = tb != null && tb >= 0 && tb <= DUR_BARCO ? barcoX(tb) : null;
    if (bxb != null && bxb < 150 && bxb > 40 && !cap) {
      const ar = Math.sin(t * 8) > 0 ? 1 : 0;
      L.P(x - 4, y - 14, 3, 4, borde); L.P(x - 3, y - 15 - ar, 2, 4, ver); L.P(x - 4 - ar, y - 18 - ar, 3, 3, ver);
    }
    // brazo y caña
    const picaDormida = sue != null && sue > 4 && sue < 5.6;
    const tirón = pesca != null && pesca < 1.9 ? Math.sin(pesca * 9) * 2 + 3 : picaDormida ? 4 + Math.sin(sue * 12) : dormida ? 2 : 0;
    L.P(x + 16, y - 9, 4, 3, ver); L.P(x + 16, y - 9, 4, 1, osc);
    const tx = x + 48, ty = y - 32 + tirón;
    L.linea(x + 18, y - 8, tx, ty, '#6a4228'); L.linea(x + 18, y - 7, x + 28, y - 13, '#4a2a18');
    // sedal y flotador
    const fx = x + 62, hundido = (pesca != null && pesca < 1.2) || picaDormida;
    const fy = HORIZ + 26 + Math.round(Math.sin(t * 2.1) * .8) + (hundido ? 2 : 0);
    if (!tierra) L.linea(tx, ty, fx, fy - 2, escena === 'neon' ? '#ff4fa3' : '#e8e8e8', escena === 'neon' ? .9 : .55);
    if (!hundido && !tierra) { L.P(fx - 1, fy - 2, 3, 2, '#ffffff'); L.P(fx - 1, fy, 3, 2, '#e04a3a'); }
    const ph = (t * .45) % 1; if (!tierra) L.anillo(fx, fy + 2, 2 + ph * 7, 1 + ph * 2, '#ffffff', .35 * (1 - ph));
    if (hundido) for (let k = 0; k < 3; k++) L.anillo(fx, fy, 2 + k * 2 + (pesca != null ? pesca : sue - 4) * 4, 1 + k * .6, '#ffffff', .5);
    // el pez que se escapa mientras duerme
    if (sue != null && sue >= 5.6 && sue < 6.8) {
      const f = (sue - 5.6) / 1.2, px = fx + f * 30, py = fy - Math.sin(f * Math.PI) * 16;
      pieza(L, 'naranja', px, py, borde);
      if (f > .8) for (let k = 0; k < 3; k++) L.anillo(fx + 30, fy, 2 + k * 2, 1 + k * .5, '#ffffff', .6);
    }
    // la pieza vuela: los peces al cubo, la basura al montón
    if (cap && pesca >= 1.2 && pesca < 2.4) {
      const dx = P0.pez ? bx + 4 : montonPos(bas.length, x, y)[0];
      const f = (pesca - 1.2) / 1.2, px = fx + (dx - fx) * f, py = fy - Math.sin(f * Math.PI) * 44 + (y - 10 - fy) * f;
      pieza(L, cap.tipo, px, py, borde);
      for (let k = 0; k < 4; k++) L.P(px + 6 + k * 3, py + 2 + k, 1, 1, '#bfe8ff', .7);
    }
    if (cap && P0.pez && pesca >= 2.3 && pesca < 3.4) {
      const f = (pesca - 2.3) / 1.1, col = P0.raro ? '#ffffff' : '#ffd75e', n = P0.raro ? 10 : 6;
      for (let k = 0; k < n; k++) { const an = k / n * Math.PI * 2; L.P(bx + 4 + Math.cos(an) * (4 + f * 10), y - 12 + Math.sin(an) * (3 + f * 7), 1, 1, col, 1 - f); }
    }
    // cartel con lo que ha pescado (o lo que ha pasado)
    let cartel = null;
    if (cap && pesca >= 1.4 && pesca < 4.4) cartel = P0;
    else if (sue != null && sue >= 7 && sue < 9.5) cartel = { n: 'It got away...' };
    else if (masca) cartel = { n: 'Yum!', pez: 1 };
    else if (to != null && to > 2.6 && to < 5.5) cartel = { n: '!?', pez: 1 };
    else if (EV.estrella != null && EV.estrella > 1.2 && EV.estrella < 3.8) cartel = { n: 'Make a wish!', pez: 1 };
    if (cartel) {
      const P0 = cartel, s = P0.n, w = anchoTexto(s) + 6, cx = Math.max(2, Math.min(W - w - 2, x + 9 - w / 2)), cy = y - 46;
      L.P(cx, cy, w, 11, P0.raro ? '#5a3a00' : '#1b1328', .75);
      texto(L, s, cx + 3, cy + 2, P0.raro ? '#ffd75e' : P0.pez ? '#fff6ea' : '#a8c0ff');
    }
  }

  // ── marcador: título y contador ──────────────────────────────────────────────────
  function marcador(L, est, t, escena) {
    const tc = est.tCancion || 0, ent = Math.min(1, tc / .6);
    const tit = '♪ ' + est.titulo.replace(' (Night Version)', ' · night'), w = anchoTexto(tit) + 8;
    const y = Math.round(-14 + 18 * ent);
    const fondo = escena === 'neon' ? '#140a28' : '#1b1328';
    L.P(3, y, w, 12, fondo, .62); L.P(3, y + 11, w, 1, escena === 'neon' ? '#ff4fa3' : '#e6c27a', .8);
    texto(L, tit, 7, y + 2, '#fff6ea');
    // firma del canal, discreta, abajo a la derecha
    { const f = CFG.firma, wf = anchoTexto(f); texto(L, f, W - wf - 4, H - 10, '#fff6ea', null, .38); }
    // contador de peces: sube cuando el pez cae en el cubo
    const cap = est.captura, esPez = cap && PIEZAS[cap.tipo].pez;
    const peces = esPez && cap.t < 2.4 ? est.peces - 1 : est.peces;
    const num = '× ' + peces, wn = anchoTexto(num) + 18, xn = W - 3 - wn;
    const salta = esPez && cap.t >= 2.4 && cap.t < 2.9 ? -1 : 0;
    const u = PIEZAS[(esPez && cap.t < 2.4 ? est.penultimoPez : est.ultimoPez) || 'naranja'];
    const yc = 3 + w > xn - 3 ? 15 : 0;  // título largo: el contador baja a la segunda fila
    L.P(xn, 4 + yc, wn, 12, fondo, .62);
    L.P(xn + 4, 8 + yc + salta, 7, 4, u.c); L.P(xn + 11, 7 + yc + salta, 2, 6, u.a); L.P(xn + 5, 9 + yc + salta, 1, 1, '#1b1328');
    texto(L, num, xn + 15, 6 + yc + salta, salta ? '#ffd75e' : '#fff6ea');
  }

  // amanecer (tono < 0) y atardecer (tono > 0) en las charcas de día
  function tintar(L, tono, escena) {
    const dia = { estanque: 1, sakura: 1, lluvia: .5, ruinas: 1 }[escena];
    if (!dia || !tono) return;
    const [r, g, b] = rgb(tono < 0 ? '#ff8fb8' : '#ff8a3a'), a = Math.abs(tono) * .2 * dia, os = Math.abs(tono) * .1 * dia;
    const px = L.px;
    for (let k = 0; k < px.length; k += 4) {
      px[k] = (px[k] + (r - px[k]) * a) * (1 - os); px[k + 1] = (px[k + 1] + (g - px[k + 1]) * a) * (1 - os * 1.3); px[k + 2] = (px[k + 2] + (b - px[k + 2]) * a) * (1 - os * .6);
    }
  }

  function dibujarFondoYRana(L, escena, est, t) {
    TONO = est.tono || 0;
    (EXTRA[escena] ? EXTRA[escena].f : ESCENAS[escena] || ESCENAS.estanque)(L, t);
    const ev = EXTRA[escena] ? {} : est.eventos || {};
    globo(L, ev.globo, t); ovni(L, ev.ovni, t); estrella(L, ev.estrella);
    barco(L, ev.barco, t, escena);
    rana(L, 60, (EXTRA[escena] && EXTRA[escena].y) || 70, t, est, escena);
    if (escena === 'lluvia') lluvia(L, t, '#d8e4f0', 90, 70);
    tintar(L, TONO, escena);
  }

  function dibujar(L, est, t) {
    dibujarFondoYRana(L, est.escena, est, t);
    if (est.mezcla && est.mezcla.f > 0) {
      // transición con tramado: la otra escena aparece píxel a píxel
      const L2 = new Lienzo(); dibujarFondoYRana(L2, est.mezcla.escena, est, t);
      const f = est.mezcla.f;
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (f > BAYER[(y % 4) * 4 + (x % 4)]) { const k = (y * W + x) * 4; L.px[k] = L2.px[k]; L.px[k + 1] = L2.px[k + 1]; L.px[k + 2] = L2.px[k + 2]; }
      marcador(L, est, t, f > .5 ? est.mezcla.escena : est.escena);
    } else marcador(L, est, t, est.escena);
  }

  const CFG = { firma: 'RIBBIT RADIO' };
  const api = { EXTRA, CFG, agua, nenufares, torii, lluvia, linterna, HORIZ, Lienzo, dibujar, dibujarFondoYRana, W, H, ESCENAS: Object.keys(ESCENAS), texto, anchoTexto, PIEZAS, DUR, azar, cielo, montes, mezclaCol, BAYER, rgb };
  if (typeof module !== 'undefined') module.exports = api; else raiz.Rana = api;
})(this);
