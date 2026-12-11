// Mapamundi de Pip: pergamino con la ruta de las 24 canciones. Se dibuja una vez y se reutiliza
// (pantalla completa al empezar cada movimiento y minimapa en la esquina).
'use strict';
const A = require('./arte');
const { Lienzo: L384, W, H, texto, anchoTexto, azar } = A;
const W0 = 192, H0 = 108;
// la base del mapa se dibuja en una rejilla de 192×108 (píxeles más gruesos, como en un mapamundi de consola) y se amplía x2
class Lienzo { constructor() { this.px = new Uint8ClampedArray(W0 * H0 * 4); }
  P(x, y, w, h, c, a = 1) { x = Math.round(x); y = Math.round(y); w = Math.round(w); h = Math.round(h); const [r, g, b] = A.rgb(c); for (let j = Math.max(0, y); j < Math.min(H0, y + h); j++) for (let i = Math.max(0, x); i < Math.min(W0, x + w); i++) { const k = (j * W0 + i) * 4; this.px[k] += (r - this.px[k]) * a; this.px[k + 1] += (g - this.px[k + 1]) * a; this.px[k + 2] += (b - this.px[k + 2]) * a; this.px[k + 3] = 255; } }
  elipse(cx, cy, rx, ry, c, a = 1) { for (let j = -ry; j <= ry; j++) for (let i = -rx; i <= rx; i++) if ((i * i) / (rx * rx) + (j * j) / (ry * ry) <= 1) this.P(cx + i, cy + j, 1, 1, c, a); }
  disco(cx, cy, r, c, a = 1) { this.elipse(cx, cy, r, r, c, a); } }

// posición del grupo al empezar cada canción (índice = orden de la pieza) y al acabar la última
const RUTA = [
  [14, 84], [26, 76], [38, 68], [52, 72], [64, 64], [76, 58], [88, 42], [98, 52], [108, 62], [118, 70], [128, 74],
  [138, 66], [144, 56], [150, 48], [152, 38], [144, 30], [134, 24], [120, 20], [106, 16], [96, 26], [118, 30],
  [146, 34], [166, 40], [172, 56], [176, 72], [178, 90],
];
const SITIOS = [
  [14, 84, 'HOME'], [88, 42, 'MOUNTAIN'], [108, 62, 'RUINS'], [138, 66, 'VILLAGE'], [120, 20, 'DUNGEON'], [166, 40, 'PORT'], [178, 90, "WORLD'S END"],
];
let cacheMapa = null;
function base() {
  if (cacheMapa) return cacheMapa;
  const L = new Lienzo(), r = azar(77);
  // mar con ondas suaves
  L.P(0, 0, W0, H0, '#4a8ab8');
  for (let y = 0; y < H0; y += 3) for (let x = (y % 2) * 4; x < W0; x += 8) L.P(x, y, 2, 1, '#6aa8d0');
  // tierra: cerca de la ruta (hasta el puerto) y la isla final
  const seg = [];
  for (let k = 0; k < 22; k++) seg.push([RUTA[k], RUTA[k + 1]]);
  const dSeg = (x, y, [a, b]) => { const vx = b[0] - a[0], vy = b[1] - a[1], f = Math.max(0, Math.min(1, ((x - a[0]) * vx + (y - a[1]) * vy) / (vx * vx + vy * vy || 1))); return Math.hypot(x - a[0] - vx * f, y - a[1] - vy * f); };
  const ruido = (x, y) => Math.sin(x * .27 + y * .13) * 2.2 + Math.sin(x * .09 - y * .31) * 2.6 + Math.sin(x * .6 + y * .5) * .8;
  const isla = [[178, 90, 15], [14, 84, 12]];
  const tierra = (x, y) => {
    let d = 99; for (const s of seg) d = Math.min(d, dSeg(x, y, s));
    let t = d - 11 + ruido(x, y) < 0;
    for (const [cx, cy, rr] of isla) if (Math.hypot(x - cx, y - cy) + ruido(x, y) < rr) t = true;
    return t;
  };
  const T = []; for (let y = 0; y < H0; y++) { T[y] = []; for (let x = 0; x < W0; x++) T[y][x] = tierra(x, y); }
  for (let y = 0; y < H0; y++) for (let x = 0; x < W0; x++) if (T[y][x]) {
    const borde = !T[y - 1 >= 0 ? y - 1 : 0][x] || !T[y + 1 < H0 ? y + 1 : y][x] || !T[y][x - 1 >= 0 ? x - 1 : 0] || !T[y][x + 1 < W0 ? x + 1 : x];
    L.P(x, y, 1, 1, borde ? '#e8d8a0' : ((x + y) % 7 === 0 ? '#7ab060' : '#8cc468'));
  }
  // decoración: bosques y montañas
  const bosque = (cx, cy, n) => { for (let k = 0; k < n; k++) { const x = cx + Math.round((r() - .5) * 18), y = cy + Math.round((r() - .5) * 10); if (T[y] && T[y][x]) { L.P(x, y - 3, 3, 3, '#2f7a3e'); L.P(x + 1, y, 1, 1, '#5a3820'); } } };
  bosque(70, 74, 12); bosque(112, 40, 14); bosque(150, 62, 10); bosque(132, 36, 10);
  for (const [mx, my, h] of [[80, 40, 8], [88, 36, 10], [96, 42, 7], [112, 14, 7], [124, 14, 8]]) { for (let k = 0; k < h; k++) L.P(mx - k, my - h + k, 1 + 2 * k, 1, k > h - 3 ? '#8a8a9a' : '#a0a0b0'); L.P(mx - 1, my - h, 3, 2, '#ffffff'); }
  // sitios con nombre
  const casas = (x, y) => { L.P(x - 4, y - 5, 5, 5, '#e6d2a8'); L.P(x - 5, y - 8, 7, 3, '#c0503a'); L.P(x + 2, y - 4, 4, 4, '#d8c298'); L.P(x + 1, y - 7, 6, 3, '#a04030'); };
  casas(138, 64); casas(26, 76);
  L.P(14, 83, 4, 3, '#3a7ac0'); L.P(11, 82, 10, 1, '#4aa0d8');         // el estanque de casa
  L.P(120, 18, 6, 6, '#2a2030'); L.P(121, 19, 4, 3, '#000000');          // entrada de la mazmorra
  L.P(166, 38, 10, 2, '#8a5a38'); L.P(170, 30, 1, 8, '#4a2e1a'); L.P(171, 31, 6, 5, '#f4ead8'); // puerto
  // pez dorado de la isla final
  L.P(176, 88, 6, 3, '#ffd75e'); L.P(181, 88, 3, 4, '#ffd75e'); L.P(177, 88, 1, 1, '#000'); L.disco(179, 89, 8, '#fff2a0', .12);
  // rosa de los vientos
  L.P(172, 6, 1, 14, '#5a3820'); L.P(166, 12, 13, 1, '#5a3820'); L.P(171, 5, 3, 2, '#d04040'); 
  const G = new L384();
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const k = ((y >> 1) * W0 + (x >> 1)) * 4, o = (y * W + x) * 4; G.px[o] = L.px[k]; G.px[o + 1] = L.px[k + 1]; G.px[o + 2] = L.px[k + 2]; G.px[o + 3] = 255; }
  // marco de pergamino a resolución completa
  G.P(0, 0, W, 4, '#e6c27a'); G.P(0, H - 4, W, 4, '#e6c27a'); G.P(0, 0, 4, H, '#e6c27a'); G.P(W - 4, 0, 4, H, '#e6c27a');
  G.P(4, 4, W - 8, 2, '#8a5a38'); G.P(4, H - 6, W - 8, 2, '#8a5a38'); G.P(4, 4, 2, H - 8, '#8a5a38'); G.P(W - 6, 4, 2, H - 8, '#8a5a38');
  return (cacheMapa = G);
}
// posición del grupo: progreso p en «canciones» (0..24; la parte entera es la canción y la decimal su avance)
function pos(p) {
  const k = Math.max(0, Math.min(24, Math.floor(p))), f = p - k, a = RUTA[k], b = RUTA[Math.min(25, k + 1)];
  const e = f * f * (3 - 2 * f); return [(a[0] + (b[0] - a[0]) * e) * 2, (a[1] + (b[1] - a[1]) * e) * 2];
}
function ruta(L, p, t, completa) {
  // trazo punteado: lo recorrido en rojo; lo que falta, tenue
  for (let k = 0; k < 25; k++) {
    const a = RUTA[k].map(v => v * 2), b = RUTA[k + 1].map(v => v * 2), n = Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 3);
    for (let i = 0; i < n; i++) {
      const f = i / n, x = a[0] + (b[0] - a[0]) * f, y = a[1] + (b[1] - a[1]) * f;
      if (i % 2) continue; const hecho = k + f <= p; if (hecho) L.P(Math.round(x), Math.round(y) + 1, 2, 1, '#7a1f18', .5);
      L.P(Math.round(x), Math.round(y), 2, 2, hecho ? '#d8452f' : '#5a3820', hecho ? 1 : .45);
    }
  }
  const [x, y] = pos(p);
  const lat = Math.floor(t * 2) % 2;
  // marcador: cabecita de Pip con sombrero
  const yy = y - 2 - lat;
  L.P(x - 7, yy - 11, 15, 10, '#1d3a1a'); L.P(x - 6, yy - 10, 13, 8, '#5fb84a'); L.P(x - 6, yy - 6, 13, 2, '#8ede6a');
  L.P(x - 6, yy - 14, 5, 5, '#ffffff'); L.P(x + 2, yy - 14, 5, 5, '#ffffff'); L.P(x - 4, yy - 13, 2, 3, '#101010'); L.P(x + 4, yy - 13, 2, 3, '#101010');
  L.P(x - 9, yy - 16, 19, 2, '#e6c27a'); L.P(x - 5, yy - 20, 11, 4, '#ecca78'); L.P(x - 5, yy - 17, 11, 1, '#c0392b');
}
// mapa a pantalla completa con título de capítulo
function pantallaMapa(L, p, t, cap, f) {
  const B = base(); L.px.set(B.px);
  ruta(L, p, t);
  for (const [x0, y0, n] of SITIOS) { const x = x0 * 2, y = y0 * 2, w = anchoTexto(n) + 6, tx = Math.round(Math.max(8, Math.min(W - w - 8, x - w / 2))); L.P(tx, y + 7, w, 11, '#f4ead8', .88); L.P(tx, y + 7, w, 1, '#8a5a38'); L.P(tx, y + 17, w, 1, '#8a5a38'); texto(L, n, tx + 3, y + 9, '#5a3820'); }
  const a = Math.min(1, f * 6, (1 - f) * 6);
  const w = anchoTexto(cap[1]) + 24, x = Math.round((W - w) / 2);
  L.P(x, 10, w, 26, '#10142a', .88 * a); L.P(x, 10, w, 1, '#f0e0b0', a); L.P(x, 35, w, 1, '#f0e0b0', a);
  texto(L, cap[0], Math.round((W - anchoTexto(cap[0])) / 2), 14, '#e6c27a', null, a);
  texto(L, cap[1], x + 12, 24, '#fff6ea', null, a);
}
// minimapa (1/4 de tamaño) en la esquina superior derecha
function minimapa(L, p, t) {
  const B = base(), S = 4, mw = W / S, mh = H / S, x0 = W - mw - 6, y0 = 6;
  L.P(x0 - 1, y0 - 1, mw + 2, mh + 2, '#f0e0b0'); L.P(x0, y0, mw, mh, '#10142a');
  for (let y = 0; y < mh; y++) for (let x = 0; x < mw; x++) { const k = ((y * S + 1) * W + x * S + 1) * 4; L.P(x0 + x, y0 + y, 1, 1, '#' + [B.px[k], B.px[k + 1], B.px[k + 2]].map(v => v.toString(16).padStart(2, '0')).join('')); }
  const [px, py] = pos(p); if (Math.floor(t * 2) % 2) L.P(x0 + Math.round(px / S) - 1, y0 + Math.round(py / S) - 1, 3, 3, '#ff3a3a');
  else L.P(x0 + Math.round(px / S), y0 + Math.round(py / S), 1, 1, '#ffffff');
}
module.exports = { pantallaMapa, minimapa, pos, RUTA };
