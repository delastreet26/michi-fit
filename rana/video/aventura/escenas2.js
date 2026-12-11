// Más escenas en tierra con el mismo estilo de la charca: sendero del bosque oscuro y plaza del pueblo.
'use strict';
const R = require('../escena');
const { cielo, azar } = R;
const W = R.W, H = R.H;
const tri = (L, x, top, half, h, c, a = 1) => { for (let j = 0; j <= h; j++) { const w = Math.round(half * j / h); L.P(x - w, top + j, 2 * w + 1, 1, c, a); } };

// Bosque oscuro: luna roja entre troncos retorcidos, niebla que se mueve, setas que brillan y ojos en la maleza
function bosque(L, t) {
  cielo(L, ['#10061c', '#2a0e3a', '#5a1a48'], 62);
  const rs = azar(3); for (let k = 0; k < 30; k++) { const x = rs() * W, y = rs() * 30, b = .5 + .5 * Math.sin(t * .8 + k * 2); if (b > .3) L.P(x, y, 1, 1, '#d8c8ff', .6 * b); }
  const mx = 116 + Math.sin(t * .05) * 3; L.disco(mx, 22, 9, '#d8504a'); L.disco(mx, 22, 15, '#ff6a5a', .1); L.disco(mx, 22, 22, '#ff6a5a', .05);
  for (const [c, base, hh, paso, seed] of [['#1a0a2a', 62, 40, 7, 1], ['#0e0618', 66, 52, 9, 2]]) { const r = azar(seed); for (let x = -3; x < W + 6; x += paso) { const h = hh * (.7 + r() * .5), px = x + Math.floor(r() * 3); tri(L, px, base - h, 4 + r() * 3, h, c); } }
  // niebla en dos capas
  for (let k = 0; k < 2; k++) for (let y = 54 + k * 8; y < 70 + k * 8; y++) L.P(0, y, W, 1, '#c890d8', .05 + .02 * Math.sin(t * .35 + y * .3 + k));
  // suelo y sendero
  for (let y = 66; y < H; y++) for (let x = 0; x < W; x++) { const camino = Math.abs(x - 96 - (y - 66) * .3) < 40 + (y - 66) * .6; L.P(x, y, 1, 1, camino ? (((x * 5 + y * 3) % 13 === 0) ? '#4a3040' : '#3a2234') : (((x + y * 2) % 9 === 0) ? '#1e3a2c' : '#142a22')); }
  L.P(0, 66, W, 1, '#0a0414');
  // troncos grandes retorcidos a los lados
  for (const [x, w, d] of [[2, 12, 1], [176, 14, -1]]) { L.P(x, 0, w, 96, '#0a0410'); L.P(x + 2, 0, 2, 96, '#1e1028'); for (let k = 0; k < 4; k++) L.linea(x + w / 2, 10 + k * 14, x + w / 2 + d * (14 + k * 3), 4 + k * 12, '#0a0410'); L.linea(x + w / 2, 10, x + w / 2 + d * 20, 2, '#0a0410'); }
  // setas luminosas
  for (const [x, y] of [[30, 98], [44, 102], [150, 100], [166, 96], [100, 104]]) { const b = .75 + .25 * Math.sin(t * 1.4 + x); L.disco(x, y - 2, 7, '#6ad0ff', .08 * b); L.P(x, y - 3, 4, 2, '#8ae0ff'); L.P(x + 1, y - 1, 2, 3, '#d8f4ff'); }
  // ojos en la maleza que parpadean y desaparecen
  for (const [ex, ey, f] of [[24, 70, 0], [150, 72, 2.7], [88, 66, 5.3]]) { const c = (t + f) % 11; if (c < 6 && !(c > 3.2 && c < 3.4)) { L.P(ex, ey, 2, 1, '#ff3a3a'); L.P(ex + 5, ey, 2, 1, '#ff3a3a'); L.disco(ex + 3, ey, 6, '#ff3a3a', .05); } }
  // luciérnagas moradas
  for (let k = 0; k < 14; k++) { const r2 = azar(k * 19 + 2), x = (r2() * W + Math.sin(t * .3 + k) * 10) % W, y = 40 + r2() * 50 + Math.sin(t * .6 + k * 2) * 4, b = .5 + .5 * Math.sin(t * 1.3 + k * 2); if (b > .3) { L.disco(x, y, 2, '#d8a0ff', .1 * b); L.P(x, y, 1, 1, '#f0d8ff', b); } }
}
// Plaza del pueblo de noche: casas con ventanas encendidas, farolillos, fuente que salpica y adoquines
function plaza(L, t) {
  cielo(L, ['#0a1030', '#182450', '#3a3a78'], 50);
  const rs = azar(8); for (let k = 0; k < 50; k++) { const x = rs() * W, y = rs() * 28, b = .5 + .5 * Math.sin(t * .9 + k * 2); if (b > .2) L.P(x, y, 1, 1, '#f0f4ff', .3 + b * .6); }
  L.disco(24, 18, 6, '#f6f0d8'); L.disco(27, 16, 5, '#182450'); L.disco(24, 18, 11, '#f6f0d8', .06);
  const r = azar(11); let x = 0;
  while (x < W) { const w = 20 + Math.floor(r() * 12), h = 20 + Math.floor(r() * 16), y = 66 - h, tin = r() < .5 ? '#d8c0a0' : '#c8a888';
    L.P(x, y, w, h, '#3a3050'); L.P(x + 1, y, w - 2, h, tin, .55); tri(L, x + w / 2, y - 9, w / 2 + 2, 9, r() < .5 ? '#7a3a4a' : '#3a4a7a');
    for (let wy = y + 4; wy < 62; wy += 8) for (let wx = x + 4; wx < x + w - 4; wx += 8) { const luz = Math.sin(t * .2 + wx * 5 + wy * 3) > -.7; L.P(wx, wy, 4, 4, luz ? '#ffd06a' : '#4a4468'); if (luz) L.disco(wx + 2, wy + 2, 5, '#ffc060', .05); }
    L.P(x + w - 5, y - 13, 3, 6, '#4a3a4a'); L.P(x + w - 5, y - 15 - (t * 4 % 8), 2, 2, '#ffffff', .2);
    x += w + 1 + Math.floor(r() * 2); }
  // suelo de adoquines
  for (let y = 66; y < H; y++) for (let x = 0; x < W; x++) { const row = Math.floor((y - 66) / 5), off = (row % 2) * 6; L.P(x, y, 1, 1, ((y - 66) % 5 === 0) ? '#3a3448' : (((x + off) % 12 === 0) ? '#3a3448' : (row % 2 ? '#5a5470' : '#625c78'))); }
  L.P(0, 66, W, 1, '#2a2438');
  // guirnalda de farolillos
  L.linea(0, 20, 96, 28, '#2a2a3a'); L.linea(96, 28, 192, 18, '#2a2a3a');
  for (let k = 0; k < 9; k++) { const fx = 8 + k * 22, fy = (k < 5 ? 20 + k * 2 : 28 - (k - 4) * 2.4) + 1, c = ['#e8503a', '#f0b030', '#6ac0e8'][k % 3]; L.P(fx - 3, fy + 1, 7, 6, c); L.P(fx - 2, fy + 2, 5, 4, '#fff0c8', .7); L.disco(fx, fy + 4, 7, '#ffc070', .08 + .03 * Math.sin(t * 3 + k)); }
  // fuente
  const fx = 148, fy = 88;
  L.P(fx - 22, fy - 2, 44, 8, '#6a6478'); L.P(fx - 22, fy - 2, 44, 2, '#9a94ac'); L.P(fx - 20, fy, 40, 3, '#5aa0d0'); L.P(fx - 20, fy, 40, 1, '#9ad0f0');
  L.P(fx - 3, fy - 16, 6, 14, '#8a8498'); L.P(fx - 9, fy - 17, 18, 3, '#9a94ac'); L.P(fx - 9, fy - 15, 18, 1, '#5aa0d0');
  for (let k = 0; k < 14; k++) { const f = (t * 1.1 + k / 14) % 1, dx = Math.sin(k * 2.3) * 14 * f, dy = fy - 18 + f * 18 - Math.sin(f * Math.PI) * 10; L.P(fx + dx, dy, 1, 2, '#cfeaff', 1 - f * .5); }
  for (let k = 0; k < 3; k++) { const f = (t * .8 + k * .33) % 1; L.anillo(fx - 8 + k * 8, fy + 1, 2 + f * 6, .6 + f, '#ffffff', .5 * (1 - f)); }
  // banco
  L.P(20, 84, 30, 3, '#6a4228'); L.P(20, 84, 30, 1, '#a8743e'); L.P(22, 87, 2, 6, '#3a2214'); L.P(46, 87, 2, 6, '#3a2214');
}
R.EXTRA.bosqueOscuro = { f: bosque, tierra: true, y: 92 };
R.EXTRA.plazaNoche = { f: plaza, tierra: true, y: 94 };
module.exports = {};
