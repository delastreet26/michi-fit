// Más escenas en tierra con el mismo estilo de la charca: sendero del bosque oscuro y plaza del pueblo.
'use strict';
const R = require('../escena');
const { cielo, azar } = R;
const W = R.W, H = R.H;
const tri = (L, x, top, half, h, c, a = 1) => { for (let j = 0; j <= h; j++) { const w = Math.round(half * j / h); L.P(x - w, top + j, 2 * w + 1, 1, c, a); } };

// Bosque oscuro: luna roja entre troncos retorcidos, niebla que se mueve, setas que brillan y ojos en la maleza
function bosque(L, t) {
  cielo(L, ['#10061c', '#2a0e3a', '#5a1a48'], 62);
  // despeje: ciclo lento de 90 s; 0 = cubierto de nubes, 1 = cielo limpio con estrellas
  const claro = Math.max(0, Math.min(1, .5 + .9 * Math.sin(t * 2 * Math.PI / 90 - 1)));
  const rs = azar(3); for (let k = 0; k < 46; k++) { const x = rs() * W, y = rs() * 34, b = (.5 + .5 * Math.sin(t * .8 + k * 2)) * claro; if (b > .12) { L.P(x, y, 1, 1, '#e8e0ff', .3 + .6 * b); if (k % 9 === 0 && b > .6) { L.P(x - 1, y, 3, 1, '#e8e0ff', .3); L.P(x, y - 1, 1, 3, '#e8e0ff', .3); } } }
  // estrella fugaz cuando está despejado
  { const f = (t % 17) / 1.2; if (f < 1 && claro > .5) L.linea(150 - f * 50, 6 + f * 22, 156 - f * 50, 3 + f * 22, '#ffffff', 1 - f); }
  const mx = 116 + Math.sin(t * .05) * 3;
  L.disco(mx, 22, 9, '#d8504a'); L.disco(mx - 3, 19, 3, '#e87068', .5); L.disco(mx + 2, 25, 2, '#a83038', .6);
  L.disco(mx, 22, 15, '#ff6a5a', .1 + .04 * Math.sin(t * .7)); L.disco(mx, 22, 24, '#ff6a5a', .05);
  // ovni: cruza cada 47 s, con haz de luz y destello verde
  { const p = (t % 47) / 11; if (p < 1) { const ux = -14 + p * 220, uy = 14 + Math.sin(p * 9) * 3 + Math.sin(p * Math.PI) * 6;
    L.disco(ux, uy + 2, 9, '#7aff9a', .08); L.P(ux - 5, uy + 1, 11, 2, '#8a94a8'); L.P(ux - 3, uy - 1, 7, 2, '#a8b4c8'); L.P(ux - 2, uy - 3, 5, 2, '#7ae0ff', .8);
    for (let k = 0; k < 3; k++) L.P(ux - 4 + k * 4, uy + 2, 1, 1, ['#ff5a5a', '#ffe85a', '#5aff7a'][(k + Math.floor(t * 4)) % 3]);
    if (p > .4 && p < .55) for (let y = uy + 3; y < 64; y++) { const w = (y - uy) * .22; L.P(ux - w, y, 2 * w + 1, 1, '#9affb0', .07); } } }
  for (const [c, base, hh, paso, seed] of [['#1a0a2a', 62, 40, 7, 1], ['#0e0618', 66, 52, 9, 2]]) { const r = azar(seed); for (let x = -3; x < W + 6; x += paso) { const h = hh * (.7 + r() * .5), px = x + Math.floor(r() * 3); tri(L, px, base - h, 4 + r() * 3, h, c); } }
  // nubes oscuras a la deriva (más densas cuando no hay despeje)
  for (let k = 0; k < 6; k++) { const r2 = azar(k * 7 + 40), w = 36 + r2() * 30, x = ((r2() * 260 + t * (1.2 + r2())) % (W + 2 * w)) - w, y = 6 + r2() * 30, a = .15 + .6 * (1 - claro) ;
    L.P(x, y, w, 5, '#1a0c2a', a); L.P(x + 6, y - 3, w - 14, 4, '#1a0c2a', a); L.P(x + 3, y + 5, w - 8, 2, '#1a0c2a', a * .8); L.P(x + 4, y - 3, w * .4, 1, '#c85a6a', a * .3); }
  // murciélagos: siluetas que cruzan la luna y revolotean
  for (let k = 0; k < 4; k++) { const per = 23 + k * 6, f = ((t + k * 9) % per) / 9; if (f < 1) { const bx = (k % 2 ? 200 - f * 220 : -8 + f * 220), by = 14 + k * 6 + Math.sin(f * 14 + k) * 5, al = Math.floor(t * 8 + k) % 2;
    L.P(bx, by, 2, 2, '#06020c'); L.P(bx, by - 1, 1, 1, '#06020c'); L.P(bx + 1, by - 1, 1, 1, '#06020c');
    if (al) { L.P(bx - 3, by - 1, 3, 1, '#06020c'); L.P(bx + 2, by - 1, 3, 1, '#06020c'); L.P(bx - 4, by, 1, 1, '#06020c'); L.P(bx + 5, by, 1, 1, '#06020c'); } else { L.P(bx - 3, by + 1, 3, 1, '#06020c'); L.P(bx + 2, by + 1, 3, 1, '#06020c'); L.P(bx - 4, by + 2, 1, 1, '#06020c'); L.P(bx + 5, by + 2, 1, 1, '#06020c'); } } }
  // búho en una rama: ojos amarillos que parpadean
  { const ox = 20, oy = 44; L.P(ox - 3, oy, 7, 8, '#0a0410'); L.P(ox - 3, oy - 2, 2, 2, '#0a0410'); L.P(ox + 3, oy - 2, 2, 2, '#0a0410'); if ((t % 9) > .3) { L.P(ox - 2, oy + 1, 2, 2, '#ffe060'); L.P(ox + 1, oy + 1, 2, 2, '#ffe060'); } }
  // niebla en tres capas, más densa abajo
  for (let k = 0; k < 3; k++) for (let y = 50 + k * 8; y < 68 + k * 8; y++) { const a = .05 + .025 * Math.sin(t * .35 + y * .3 + k * 2); L.P(0, y, W, 1, '#c890d8', a); }
  for (let k = 0; k < 5; k++) { const x = ((t * (2 + k * .7) + k * 50) % (W + 80)) - 40; for (let j = 0; j < 5; j++) L.P(x - 20 + j * 3, 64 + k * 5 + j % 2, 40 - j * 6, 1, '#d8a8e8', .09); }
  // suelo y sendero
  for (let y = 66; y < H; y++) for (let x = 0; x < W; x++) { const camino = Math.abs(x - 96 - (y - 66) * .3) < 40 + (y - 66) * .6; L.P(x, y, 1, 1, camino ? (((x * 5 + y * 3) % 13 === 0) ? '#4a3040' : '#3a2234') : (((x + y * 2) % 9 === 0) ? '#1e3a2c' : '#142a22')); }
  L.P(0, 66, W, 1, '#0a0414');
  // niebla baja a ras de suelo
  for (let y = 66; y < 80; y++) L.P(0, y, W, 1, '#b078c8', .05 + .03 * Math.sin(t * .4 + y));
  // troncos grandes retorcidos a los lados
  for (const [x, w, d] of [[2, 12, 1], [176, 14, -1]]) { L.P(x, 0, w, 96, '#0a0410'); L.P(x + 2, 0, 2, 96, '#1e1028'); for (let k = 0; k < 4; k++) L.linea(x + w / 2, 10 + k * 14, x + w / 2 + d * (14 + k * 3), 4 + k * 12, '#0a0410'); L.linea(x + w / 2, 10, x + w / 2 + d * 20, 2, '#0a0410'); }
  // hojas secas que caen
  for (let k = 0; k < 6; k++) { const r2 = azar(k * 5 + 90), f = ((t * (.06 + r2() * .03) + r2()) % 1), x = r2() * W + Math.sin(t * 1.2 + k * 3) * 6; L.P(x, f * 100, 2, 1, k % 2 ? '#8a3a2a' : '#6a4a22', .8); }
  // setas luminosas
  for (const [x, y] of [[30, 98], [44, 102], [150, 100], [166, 96], [100, 104]]) { const b = .75 + .25 * Math.sin(t * 1.4 + x); L.disco(x, y - 2, 7, '#6ad0ff', .08 * b); L.P(x, y - 3, 4, 2, '#8ae0ff'); L.P(x + 1, y - 1, 2, 3, '#d8f4ff'); if ((t * .5 + x) % 6 < .3) L.P(x + 1, y - 8 - ((t * 6) % 4), 1, 1, '#b0f0ff', .8); }
  // ojos en la oscuridad: varios pares, aparecen, miran a un lado y se cierran
  for (const [ex, ey, f, per] of [[24, 70, 0, 11], [150, 72, 2.7, 13], [88, 66, 5.3, 17], [64, 62, 1.1, 19], [172, 66, 8, 15], [124, 64, 3.4, 21]]) { const c = (t + f) % per; if (c < 7 && !(c > 3.2 && c < 3.4)) { const m = c > 4.5 && c < 6 ? 1 : 0; L.P(ex + m, ey, 2, 1, '#ff3a3a'); L.P(ex + 5 + m, ey, 2, 1, '#ff3a3a'); L.P(ex + m, ey - 1, 1, 1, '#ff9a8a', .7); L.disco(ex + 3, ey, 7, '#ff3a3a', .05); } }
  // luciérnagas moradas
  for (let k = 0; k < 14; k++) { const r2 = azar(k * 19 + 2), x = (r2() * W + Math.sin(t * .3 + k) * 10) % W, y = 40 + r2() * 50 + Math.sin(t * .6 + k * 2) * 4, b = .5 + .5 * Math.sin(t * 1.3 + k * 2); if (b > .3) { L.disco(x, y, 2, '#d8a0ff', .1 * b); L.P(x, y, 1, 1, '#f0d8ff', b); } }
}
// Plaza del pueblo de noche: casas con ventanas encendidas, farolillos, fuente que salpica y adoquines
function plaza(L, t) {
  cielo(L, ['#0a1030', '#182450', '#3a3a78'], 50);
  const rs = azar(8); for (let k = 0; k < 90; k++) { const x = rs() * W, y = rs() * 40, b = .5 + .5 * Math.sin(t * (.9 + (k % 5) * .3) + k * 2); if (b > .15) { L.P(x, y, 1, 1, k % 7 === 0 ? '#ffe8b0' : '#f0f4ff', .3 + b * .6); if (k % 8 === 0 && b > .7) { L.P(x - 1, y, 3, 1, '#ffffff', .35); L.P(x, y - 1, 1, 3, '#ffffff', .35); } } }
  L.disco(24, 18, 6, '#f6f0d8'); L.disco(27, 16, 5, '#182450'); L.disco(24, 18, 11, '#f6f0d8', .06);
  // fuegos artificiales: una salva cada 9 s en sitios y colores distintos
  for (let k = 0; k < 3; k++) { const per = 9, ph = (t + k * 3.1) % per, n = Math.floor((t + k * 3.1) / per), r0 = azar(n * 13 + k * 5 + 1), cx = 30 + r0() * 130, cy = 14 + r0() * 22, col = ['#ff6a8a', '#ffd84a', '#6ae0ff', '#a8ff7a', '#d89aff'][Math.floor(r0() * 5)];
    if (ph < 1.1) { const y = 62 - (62 - cy) * (ph / 1.1); L.P(cx, y, 1, 2, '#fff0c0'); L.P(cx, y + 2, 1, 3, '#ffb060', .5); }
    else if (ph < 4.2) { const f = (ph - 1.1) / 3.1, m = 20; if (f < .15) L.disco(cx, cy, 14, '#ffffff', .25 * (1 - f / .15));
      for (let q = 0; q < m; q++) { const an = q / m * Math.PI * 2, d = 20 * (1 - Math.pow(1 - f, 2)), px = cx + Math.cos(an) * d, py = cy + Math.sin(an) * d + f * f * 10, al = 1 - f;
        L.P(px, py, 2, 2, col, Math.min(1, al * 1.4)); if (f < .7) L.P(cx + Math.cos(an) * d * .8, cy + Math.sin(an) * d * .8 + f * f * 8, 1, 1, '#ffffff', al * .7); }
      L.disco(cx, cy, 28, col, .05 * (1 - f)); } }
  const r = azar(11); let x = 0;
  while (x < W) { const w = 20 + Math.floor(r() * 12), h = 20 + Math.floor(r() * 16), y = 66 - h, tin = r() < .5 ? '#d8c0a0' : '#c8a888';
    L.P(x, y, w, h, '#3a3050'); L.P(x + 1, y, w - 2, h, tin, .55); tri(L, x + w / 2, y - 9, w / 2 + 2, 9, r() < .5 ? '#7a3a4a' : '#3a4a7a');
    for (let wy = y + 4; wy < 62; wy += 8) for (let wx = x + 4; wx < x + w - 4; wx += 8) { const off = 20 + Math.abs(Math.sin(wx * 12.9 + wy * 7.7 + x)) * 135, p = t % 180, luz = p < off || p >= 165, tit = luz && Math.sin(t * 7 + wx * 3 + wy) > .93; L.P(wx, wy, 4, 4, luz ? (tit ? '#ffe8a0' : '#ffd06a') : '#4a4468'); if (luz) L.disco(wx + 2, wy + 2, 5, '#ffc060', tit ? .09 : .05); }
    L.P(x + w - 5, y - 13, 3, 6, '#4a3a4a'); L.P(x + w - 5, y - 15 - (t * 4 % 8), 2, 2, '#ffffff', .2);
    x += w + 1 + Math.floor(r() * 2); }
  // suelo de adoquines
  for (let y = 66; y < H; y++) for (let x = 0; x < W; x++) { const row = Math.floor((y - 66) / 5), off = (row % 2) * 6; L.P(x, y, 1, 1, ((y - 66) % 5 === 0) ? '#3a3448' : (((x + off) % 12 === 0) ? '#3a3448' : (row % 2 ? '#5a5470' : '#625c78'))); }
  L.P(0, 66, W, 1, '#2a2438');
  // guirnalda de farolillos
  L.linea(0, 20, 96, 28, '#2a2a3a'); L.linea(96, 28, 192, 18, '#2a2a3a');
  for (let k = 0; k < 9; k++) { const fx = 8 + k * 22, fy = (k < 5 ? 20 + k * 2 : 28 - (k - 4) * 2.4) + 1, c = ['#e8503a', '#f0b030', '#6ac0e8'][k % 3]; L.P(fx - 3, fy + 1, 7, 6, c); L.P(fx - 2, fy + 2, 5, 4, '#fff0c8', .7); L.disco(fx, fy + 4, 7, '#ffc070', .08 + .05 * Math.sin(t * 5 + k * 2.1) * Math.sin(t * 1.7 + k)); }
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
