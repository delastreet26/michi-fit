// Compañeros de Pip dibujados A MANO en la rejilla de la charca (192×108), con el mismo método que la rana de la charca:
// rectángulos de color plano, un tono de sombra, contorno oscuro del propio color y cero degradados.
'use strict';
const R = require('../escena');
const { texto } = R;

// partes: [x, y, w, h, color, grupo]  (x, y relativos a los pies; grupo 'c' = cabeza, 'k' = cuerpo, 'f' = fijo)
function dibuja(L, x, y, partes, borde, o) {
  const { flip = 0, pose = 'idle', t = 0 } = o;
  const dormido = pose === 'sleep', sentado = pose === 'sit' || dormido;
  const salto = pose === 'cheer' ? -Math.round(Math.abs(Math.sin(t * 7)) * 3) : pose === 'walk' ? -Math.round(Math.abs(Math.sin(t * 9))) : 0;
  const resp = Math.round(Math.sin(t * 1.6) * .5 + .5);
  const dk = (sentado ? 2 : 0) + salto, dc = dk + (dormido ? 2 : 0) + (pose === 'idle' ? -resp * 0 : 0);
  const px = (dx, w) => flip ? x - dx - w + 1 : x + dx;
  const lista = partes.map(([dx, dy, w, h, c, g]) => [dx, dy + (g === 'c' ? dc : g === 'k' ? dk : 0), w, h, c]);
  for (const [dx, dy, w, h] of lista) L.P(px(dx - 1, w + 2), y + dy - 1, w + 2, h + 2, borde);
  for (const [dx, dy, w, h, c] of lista) L.P(px(dx, w), y + dy, w, h, c);
}
const OJOS = (L, x, y, o, pos, blanco = true) => {          // pos: [[dx, dy], ...] de los ojos
  const { flip = 0, pose = 'idle', t = 0 } = o, dormido = pose === 'sleep', parp = (t % 5.1) < .14, cierra = dormido || parp;
  const dc = (pose === 'sit' || dormido ? 2 : 0) + (dormido ? 2 : 0) + (pose === 'cheer' ? -Math.round(Math.abs(Math.sin(t * 7)) * 3) : 0);
  for (const [dx, dy] of pos) {
    const X = flip ? x - dx - 2 : x + dx, Y = y + dy + dc;
    if (cierra) L.P(X, Y + 1, 3, 1, '#2a1a1a');
    else { if (blanco) L.P(X, Y, 3, 3, '#ffffff'); L.P(X + (flip ? 0 : 1), Y + 1, 2, 2, '#1d1a2e'); }
  }
};
const zeta = (L, x, y, o, dx, dy) => { if (o.pose !== 'sleep') return; const t = o.t || 0; for (let k = 0; k < 2; k++) { const f = ((t * .5) + k / 2) % 1; texto(L, 'z', x + dx + f * 5, y + dy - f * 9, '#e8f0ff'); } };

function mochi(L, x, y, o = {}) {
  const B = '#b7aaa8', V = '#ece2dc', Q = '#f2d048', Q2 = '#d8a820', P = '#e8a0aa', CAPA = '#c8403a';
  const atq = o.pose === 'attack', alto = atq && Math.sin((o.t || 0) * 6) > 0;
  const partes = [
    [-9, -13, 4, 9, CAPA, 'k'], [-5, -2, 3, 2, B, 'f'], [2, -2, 3, 2, B, 'f'],
    [-5, -10, 10, 8, B, 'k'], [-3, -8, 6, 5, V, 'k'], [-8, -9, 3, 5, B, 'k'], [5, -9, 3, 5, B, 'k'],
    [-7, -18, 14, 8, B, 'c'], [-8, -21, 4, 4, P, 'c'], [4, -21, 4, 4, P, 'c'],
    [-6, -21, 12, 4, Q, 'c'], [-3, -20, 2, 2, Q2, 'c'], [2, -19, 2, 2, Q2, 'c'],
    [-1, -13, 2, 1, '#e87a8a', 'c'], [-6, -13, 2, 1, '#f2a0a8', 'c'], [4, -13, 2, 1, '#f2a0a8', 'c'],
    alto ? [7, -26, 2, 16, '#e8f0f8', 'k'] : [7, -19, 2, 11, '#e8f0f8', 'k'], [5, -9, 6, 2, '#a8743e', 'k'],
  ];
  dibuja(L, x, y, partes, '#4a3a3e', o); OJOS(L, x, y, o, [[-5, -16], [1, -16]]); zeta(L, x, y, o, 6, -22);
}
function bruno(L, x, y, o = {}) {
  const M = '#9a6a3c', V = '#d8b078', G = '#8a90a0', G2 = '#b0b6c4';
  const come = o.pose === 'eat', alz = o.pose === 'cheer';
  const partes = [
    [-9, -2, 6, 2, '#6a4224', 'f'], [3, -2, 6, 2, '#6a4224', 'f'],
    [-10, -16, 20, 14, M, 'k'], [-6, -13, 12, 9, V, 'k'],
    [-13, alz ? -24 : -14, 3, 8, M, 'k'], [10, come ? -22 : alz ? -24 : -14, 3, 8, M, 'k'],
    [-8, -28, 16, 12, M, 'c'], [-9, -30, 4, 4, M, 'c'], [5, -30, 4, 4, M, 'c'], [-3, -21, 6, 4, V, 'c'], [-1, -22, 2, 2, '#2a1a1a', 'c'],
    [-8, -32, 16, 5, G, 'c'], [-8, -32, 16, 1, G2, 'c'], [-9, -28, 18, 1, G, 'c'],
  ];
  if (come) partes.push([5, -23, 4, 3, '#f2c848', 'c']);
  dibuja(L, x, y, partes, '#3a2414', o); OJOS(L, x, y, o, [[-5, -25], [3, -25]], false); zeta(L, x, y, o, 8, -34);
}
function luna(L, x, y, o = {}) {
  const N = '#e8782a', V = '#fff0d8', D = '#4a2a1a', TEAL = '#3ab0b8';
  const partes = [
    [-13, -10, 9, 7, N, 'k'], [-14, -8, 3, 4, V, 'k'],
    [-4, -2, 3, 2, D, 'f'], [1, -2, 3, 2, D, 'f'],
    [-4, -11, 9, 9, N, 'k'], [-2, -9, 5, 6, V, 'k'], [-4, -11, 9, 2, TEAL, 'k'], [3, -9, 2, 4, TEAL, 'k'],
    [-6, -20, 13, 9, N, 'c'], [-6, -24, 3, 4, N, 'c'], [4, -24, 3, 4, N, 'c'], [-5, -23, 1, 2, D, 'c'], [5, -23, 1, 2, D, 'c'],
    [-1, -15, 7, 3, V, 'c'], [4, -15, 2, 1, D, 'c'],
  ];
  dibuja(L, x, y, partes, '#5a2a10', o); OJOS(L, x, y, o, [[-4, -18], [1, -18]], false); zeta(L, x, y, o, 7, -24);
}
function pato(L, x, y, o = {}) {
  const t = o.t || 0, b = Math.round(Math.sin(t * 3) * .5);
  const partes = [[-5, -9 + b, 11, 8, '#fff4cc', 'f'], [3, -15 + b, 6, 7, '#fff4cc', 'f'], [8, -12 + b, 4, 2, '#f0a030', 'f'], [-8, -8 + b, 4, 3, '#fff4cc', 'f'], [-3, -1, 3, 1, '#f0a030', 'f'], [2, -1, 3, 1, '#f0a030', 'f']];
  dibuja(L, x, y, partes, '#6a5a38', o); const fx = o.flip ? x - 6 : x + 6; L.P(fx, y - 13 + b, 2, 2, '#1d1a2e');
}
module.exports = { mochi, bruno, luna, pato };
