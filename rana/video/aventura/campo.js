// Campamento en el bosque (escena en tierra, mismo estilo que la charca): fogata que parpadea y tiñe de cálido,
// luciérnagas, estrellas y fugaces, arbustos que se mecen, un conejo y un búho, la luna cruzando el cielo y
// personajes que se duermen con su burbuja de moco.
'use strict';
const R = require('../escena');
const { cielo, azar } = R;
const W = R.W, H = R.H;
const tri = (L, x, top, half, h, c, a = 1) => { for (let j = 0; j <= h; j++) { const w = Math.round(half * j / h); L.P(x - w, top + j, 2 * w + 1, 1, c, a); } };
const pino = (L, x, base, h, c1, c2) => { for (let k = 0; k < 4; k++) tri(L, x, base - h + k * h * .22, h * .22 + k * h * .09, h * .36, k % 2 ? c1 : c2); L.P(x - 1, base - 2, 3, 3, '#2a1a14'); };
const FX = 104, FY = 88;                         // la hoguera

function arbusto(L, x, y, s, t, amp) {           // arbusto de hojas oscuras que se mece
  const r = azar(Math.round(x) + 3);
  for (let k = 0; k < 9; k++) {
    const dx = (r() - .5) * 26 * s, dy = -r() * 10 * s, rr = (5 + r() * 4) * s, sw = Math.sin(t * 1.1 + k + x) * amp * (.4 + (-dy / (10 * s)));
    L.disco(x + dx + sw, y + dy, Math.round(rr), k % 3 ? '#0c2418' : '#133422'); L.disco(x + dx + sw - 1, y + dy - 2, Math.max(1, Math.round(rr * .5)), '#1d4a30', .8);
  }
}
function conejo(L, x, y, dir) {
  const d = dir, P = (dx, dy, w, h, c) => L.P(x + (d > 0 ? dx : -dx - w + 1), y + dy, w, h, c);
  P(-3, -4, 7, 4, '#cfc6bc'); P(-2, -5, 5, 1, '#d8d0c8'); P(2, -7, 4, 4, '#dcd4cc'); P(3, -11, 1, 4, '#dcd4cc'); P(5, -11, 1, 4, '#dcd4cc'); P(3, -10, 1, 2, '#f0b0b8'); P(5, -10, 1, 2, '#f0b0b8');
  P(-5, -3, 2, 2, '#ffffff'); P(5, -5, 1, 1, '#1a1a2a'); P(6, -4, 1, 1, '#f0a0a8'); P(-2, 0, 3, 1, '#b0a89c'); P(2, 0, 2, 1, '#b0a89c');
}
function buho(L, x, y, t) {
  const par = (t % 6) > 5.8, mira = Math.round(Math.sin(t * .5) * 1);
  L.P(x - 12, y + 9, 24, 2, '#2a1a14'); L.P(x - 4, y, 8, 10, '#8a6a48'); L.P(x - 3, y + 5, 6, 4, '#d8c098'); L.P(x - 4, y - 2, 2, 3, '#8a6a48'); L.P(x + 2, y - 2, 2, 3, '#8a6a48');
  for (const ex of [x - 3, x + 1]) { L.P(ex, y + 1, 3, 3, par ? '#8a6a48' : '#ffe070'); if (!par) L.P(ex + 1 + mira * .5, y + 2, 1, 1, '#1a1a1a'); }
  L.P(x - 1, y + 4, 2, 1, '#e08a2a');
}
function burbuja(L, x, y, t, fase) {            // burbuja de moco: se hincha, aguanta y revienta
  const p = (t * .22 + fase) % 1; let r = p < .7 ? 4.2 * p / .7 : p < .82 ? 4.2 : 0;
  if (p >= .82 && p < .88) { for (let k = 0; k < 6; k++) { const an = k / 6 * 6.28; L.P(x + Math.cos(an) * 6, y - 2 + Math.sin(an) * 5, 1, 1, '#dff0ff', .8); } return; }
  if (r < .8) return; r += Math.sin(t * 3 + fase * 9) * .2;
  L.disco(x + r * .6, y - r * .3, Math.round(r), '#bfe0ff', .45); L.anillo(x + r * .6, y - r * .3, r, r, '#ffffff', .75); L.P(x + r * .6 - r * .5, y - r * .3 - r * .5, 1, 1, '#ffffff');
}

// ── fondo (se dibuja bajo los personajes) ────────────────────────────────────────────────
function fondo(L, t) {
  cielo(L, ['#060a22', '#0e1a3c', '#1c3050'], 60);
  const r0 = azar(4);
  for (let k = 0; k < 70; k++) { const x = r0() * W, y = r0() * 34, b = .5 + .5 * Math.sin(t * (.6 + r0() * 1.4) + k * 2); if (b > .2) L.P(x, y, 1, 1, '#f0f4ff', .35 + b * .6); if (k % 9 === 0 && b > .85) { L.P(x - 1, y, 3, 1, '#ffffff', .5); L.P(x, y - 1, 1, 3, '#ffffff', .5); } }
  // luna: cruza el cielo muy despacio
  const f = (t / 420 + .1) % 1, mx = 14 + f * 164, my = 34 - Math.sin(f * Math.PI) * 24;
  L.disco(mx, my, 6, '#f6f0d8'); L.disco(mx + 3, my - 2, 5, '#0e1a3c'); L.disco(mx, my, 12, '#f6f0d8', .06);
  // estrella fugaz cada ~13 s
  const ph = (t % 13) / 13;
  if (ph < .09) { const g = ph / .09, hx = 170 - g * 90, hy = 4 + g * 36; for (let k = 0; k < 14; k++) L.P(hx + k * 1.6, hy - k * .9, 1, 1, '#ffffff', (1 - k / 14) * .8); L.P(hx, hy, 2, 2, '#ffffff'); }
  // bosque en dos capas
  for (const [seed, base, hh, c1, c2, paso] of [[1, 56, 34, '#0f2236', '#0b1a2c', 9], [2, 64, 42, '#0b1c2a', '#08151f', 12]]) { const r = azar(seed); for (let x = -4; x < W + 8; x += paso) { const h = hh * (.7 + r() * .5); pino(L, x + Math.floor(r() * 4), base, h, c1, c2); } }
  for (let y = 64; y < H; y++) for (let x = 0; x < W; x++) { const g = (y - 64) / 44; L.P(x, y, 1, 1, ((x * 7 + y * 3) % 11 === 0) ? '#24402c' : ((x + y) % 2 && g < .3 ? '#182c20' : '#1a3224')); }
  L.P(0, 64, W, 1, '#0a1a14');
  // árboles grandes a los lados; en el de la derecha, un búho
  for (const [x, w] of [[4, 9], [178, 10]]) { L.P(x, 0, w, 96, '#120c10'); L.P(x + 1, 0, 2, 96, '#2a1a1c'); L.disco(x + w / 2, 6, 16, '#0c2218'); L.disco(x + w / 2 - 6, 14, 10, '#143024'); }
  buho(L, 176, 44, t);
  // tienda
  tri(L, 168, 62, 17, 26, '#c25a34'); for (let j = 0; j < 26; j++) { const w = Math.round(17 * j / 26); L.P(168 + Math.round(w * .4), 62 + j, Math.round(w * .6) + 1, 1, '#8a3a22', .7); } tri(L, 168, 74, 5, 14, '#1a0c0a');
  // hoguera
  const q = azar(Math.floor(t * 9) + 3), fl = .85 + .15 * Math.sin(t * 13) + (q() - .5) * .1;
  L.disco(FX, FY - 4, Math.round(26 * fl), '#ff9a3a', .05); L.disco(FX, FY - 4, Math.round(16 * fl), '#ffb860', .07); L.disco(FX, FY - 4, 9, '#ffd890', .09);
  L.P(FX - 8, FY - 1, 16, 3, '#4a2a18'); L.P(FX - 6, FY - 2, 12, 2, '#6a4228'); L.disco(FX, FY - 5, 5 + (q() < .5 ? 1 : 0), '#ff7a2a'); L.disco(FX, FY - 6, 3, '#ffb840'); L.P(FX - 1, FY - 9 - (q() < .4 ? 1 : 0), 2, 4, '#ffe890');
  for (let k = 0; k < 9; k++) { const g = (t * .7 + k * .12) % 1; L.P(FX + Math.sin(k * 3 + t * 1.5) * 5, FY - 9 - g * 34, 1, 1, k % 2 ? '#ffd890' : '#ff9a3a', 1 - g); }
  L.P(60, 94, 22, 5, '#3a2216'); L.P(60, 94, 22, 1, '#6a4228'); L.P(120, 94, 50, 5, '#3a2216'); L.P(120, 94, 50, 1, '#6a4228');
  // arbustos del fondo (se mecen; el de la izquierda tiembla cuando sale el conejo)
  const cy = (t % 26) / 26, tiembla = cy > .25 && cy < .36 ? 2.5 : .5;
  arbusto(L, 16, 82, 1.2, t, tiembla); arbusto(L, 82, 70, .8, t, .5); arbusto(L, 188, 100, 1.3, t, .6);
  // conejo: sale del arbusto, se acerca a la lumbre a saltitos y vuelve
  if (cy > .3 && cy < .78) { const u = (cy - .3) / .48, ida = u < .5, x = ida ? 22 + u * 2 * 34 : 56 - (u - .5) * 2 * 34, hop = Math.abs(Math.sin(u * 28)) * (u > .15 && u < .85 ? 4 : 0); conejo(L, x, 90 - hop, ida ? 1 : -1); }
  // luciérnagas
  for (let k = 0; k < 24; k++) { const r2 = azar(k * 17 + 5), x = (r2() * W + Math.sin(t * .3 + k) * 10) % W, y = 48 + r2() * 48 + Math.sin(t * .6 + k * 2) * 4, b = .5 + .5 * Math.sin(t * 1.5 + k * 2); if (b > .3) { L.disco(x, y, 2, '#d8ff7a', .1 * b); L.P(x, y, 1, 1, '#f0ffb0', b); } }
}
// ── después de los personajes: la luz del fuego los tiñe de cálido ───────────────────────────────
function luzFuego(L, t) {
  const q = azar(Math.floor(t * 9) + 11), fl = .85 + .15 * Math.sin(t * 13) + (q() - .5) * .12;
  for (const [r, a] of [[46, .04], [34, .05], [22, .06], [12, .06]]) L.disco(FX, FY - 8, Math.round(r * fl), '#ff8a3a', a);
}
R.EXTRA.bosqueCampo = { f: fondo, tierra: true, y: 90 };
module.exports = { luzFuego, burbuja, FX, FY };
