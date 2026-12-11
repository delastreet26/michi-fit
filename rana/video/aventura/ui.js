// Elementos discretos para láminas tipo «fondo de pantalla»: bocadillos, rótulo de «ahora suena»,
// capas de primer plano (hierba, ramas, rayos de luz, polvo) y fundidos.
'use strict';
const { W, H, texto, anchoTexto, azar, BAYER, rgb } = require('./arte');

function envolver(s, ancho) {
  const filas = []; let cur = '';
  for (const p of s.split(' ')) { const q = cur ? cur + ' ' + p : p; if (anchoTexto(q) > ancho && cur) { filas.push(cur); cur = p; } else cur = q; }
  if (cur) filas.push(cur); return filas;
}
// bocadillo con máquina de escribir; (ax, ay) = punto de la cabeza del que habla
function bocadillo(L, ax, ay, s, tl, nombre) {
  const filas = envolver(s, 120), w = Math.max(...filas.map(anchoTexto)) + 12, h = filas.length * 9 + 8;
  const a = Math.min(1, tl / .25);
  let x = Math.round(Math.max(6, Math.min(W - w - 6, ax - w / 2))), y = Math.round(ay - h - 8);
  if (y < 6) y = 6;
  const tx = Math.max(x + 6, Math.min(x + w - 10, Math.round(ax)));
  const total = filas.join('').length, n = Math.min(total, Math.floor(tl * 24));
  L.P(x + 1, y + 1, w, h, '#000014', .25 * a);                                 // sombra
  L.P(x, y, w, h, '#fff8ec', .96 * a); L.P(x + 1, y - 1, w - 2, 1, '#fff8ec', .96 * a); L.P(x + 1, y + h, w - 2, 1, '#fff8ec', .96 * a);
  L.P(x + 1, y + h - 1, w - 2, 1, '#e8d8bc', .8 * a);
  for (let k = 0; k < 4; k++) L.P(tx + k, y + h + 1 + k, 6 - k * 2, 1, '#fff8ec', .96 * a);
  let c = 0;
  filas.forEach((f, i) => { const v = f.slice(0, Math.max(0, n - c)); c += f.length; if (v) texto(L, v, x + 6, y + 4 + i * 9, '#3a2a3a'); });
  if (nombre) texto(L, nombre, x + 2, y - 7, '#fff6ea', '#000000', .8 * a);
}
// rótulo «ahora suena» abajo a la izquierda, como en los vídeos de lofi
function ahoraSuena(L, titulo, tl, dur) {
  const a = Math.min(1, tl / 1.2, (dur - tl) / 1.2); if (a <= 0) return;
  const w = anchoTexto(titulo) + 22, x = 8, y = H - 22;
  L.P(x, y, w, 14, '#0a0820', .55 * a); L.P(x, y, 2, 14, '#ffd75e', a);
  texto(L, '♪', x + 6, y + 4, '#ffd75e', null, a); texto(L, titulo, x + 15, y + 4, '#fff6ea', null, a);
}
// tarjeta de capítulo sobre el mapa se hace en mapa.js; aquí, el título del inicio y el final
function titulaco(L, s1, s2, a) {
  L.P(0, 0, W, H, '#0a0818', .55 * a);
  texto(L, s1, Math.round((W - anchoTexto(s1)) / 2), 84, '#e6c27a', '#000000', a);
  const w = anchoTexto(s2), x0 = Math.round((W - w * 2) / 2);
  const T = new Uint8Array(w * 8);
  const { Lienzo } = require('./arte'); const t = new Lienzo(); texto(t, s2, 0, 0, '#ffffff');
  for (let j = 0; j < 8; j++) for (let i = 0; i < w; i++) if (t.px[(j * W + i) * 4 + 3]) { L.P(x0 + i * 2 + 1, 98 + j * 2 + 1, 2, 2, '#000000', .6 * a); L.P(x0 + i * 2, 98 + j * 2, 2, 2, '#fff6ea', a); }
  L.P(Math.round((W - 120) / 2), 120, 120, 1, '#e6c27a', a);
}

// ── primer plano ──────────────────────────────────────────────────────────────────────
function primer(L, tipo, t, col) {
  const r = azar(5);
  if (tipo === 'hierba' || tipo === 'hierbaN') {
    const c1 = tipo === 'hierba' ? '#16401e' : '#06140e', c2 = tipo === 'hierba' ? '#245e2c' : '#0e2a1a';
    for (let x = 0; x < W; x += 2) { const alto = 6 + Math.floor(r() * 16 + Math.sin(x * .05) * 4), sw = Math.sin(t * 1.3 + x * .07) * 1.5;
      for (let j = 0; j < alto; j++) L.P(x + Math.round(sw * j / alto * 2), H - 1 - j, 2, 1, j > alto * .6 ? c2 : c1); }
  } else if (tipo === 'ramas') {
    for (const [sx, sy, dir] of [[0, 0, 1], [W, 0, -1]]) { const hojas = azar(sx + 3);
      for (let k = 0; k < 26; k++) { const x = sx + dir * (k * 3.4 + hojas() * 6), y = sy + Math.sin(k * .5) * 6 + k * .9 + Math.sin(t * .8 + k) * .8; L.elipse(x, y, 7 + hojas() * 4, 4, k % 3 ? '#1c5a2c' : '#2a7a3a'); L.elipse(x - dir * 2, y - 1, 4, 2, '#3c9a4a', .7); } }
  } else if (tipo === 'rayos') {
    for (let k = 0; k < 6; k++) { const x0 = 40 + k * 62 + Math.sin(t * .3 + k) * 6; for (let j = 0; j < H; j += 2) L.P(x0 + j * .45, j, 16 + k * 2, 2, col || '#fff0c0', .05 + .02 * Math.sin(t * .6 + k)); }
  } else if (tipo === 'polvo') {
    for (let k = 0; k < 40; k++) { const x = (r() * W + t * (3 + r() * 5)) % W, y = (r() * H + Math.sin(t * .6 + k) * 8 + H) % H; const b = .35 + .35 * Math.sin(t * 2 + k * 1.7); L.P(x, y, 1, 1, col || '#fff6d0', Math.max(0, b)); }
  } else if (tipo === 'lluvia') {
    for (let k = 0; k < 160; k++) { const x = (r() * W + t * 40) % W, y = (r() * H + t * 240 * (.8 + r() * .5)) % H; L.P(x, y, 1, 4, col || '#bcd4f0', .55); }
  } else if (tipo === 'bruma') {
    for (let y = 150; y < H; y++) L.P(0, y, W, 1, col || '#fff0e0', ((y - 150) / 66) * .14);
  }
}
function fundido(L, a) { if (a <= 0) return; const px = L.px, f = 1 - Math.min(1, a); for (let k = 0; k < px.length; k += 4) { px[k] *= f; px[k + 1] *= f; px[k + 2] *= f; } }
module.exports = { bocadillo, ahoraSuena, titulaco, primer, fundido, envolver };
