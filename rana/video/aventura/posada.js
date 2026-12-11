// Posada por la noche (interior, mismo estilo que la charca): chimenea, farol colgante, ventana con lluvia, camas.
'use strict';
const R = require('../escena');
const { azar } = R;
const W = R.W, H = R.H;
const SUELO = 66;
function cama(L, x, y, manta) {          // (x, y) = esquina izquierda de la cabecera, sobre el suelo
  L.P(x, y - 14, 3, 14, '#3a2214'); L.P(x + 29, y - 10, 3, 10, '#3a2214');
  L.P(x + 1, y - 9, 30, 4, '#5a3a22'); L.P(x + 1, y - 9, 30, 1, '#8a5a38');                   // somier
  L.P(x + 2, y - 13, 28, 5, manta[0]); L.P(x + 2, y - 13, 28, 1, manta[1]);                 // colchón y manta
  L.P(x + 3, y - 15, 9, 4, '#f4ead8'); L.P(x + 3, y - 15, 9, 1, '#ffffff');                 // almohada
  L.P(x + 4, y - 5, 2, 5, '#3a2214'); L.P(x + 27, y - 5, 2, 5, '#3a2214');
}
function fondo(L, t) {
  // pared de madera
  for (let y = 0; y < SUELO; y++) for (let x = 0; x < W; x++) L.P(x, y, 1, 1, (x % 12 === 0) ? '#4a2e1e' : (((x * 3 + y * 5) % 17 === 0) ? '#5a3a28' : '#6a4430'));
  L.P(0, 0, W, 4, '#3a2214'); L.P(0, 4, W, 1, '#8a5a38');                                    // viga del techo
  for (const x of [48, 112]) { L.P(x, 4, 5, SUELO - 4, '#4a2e1e'); L.P(x, 4, 1, SUELO - 4, '#7a4e30'); }   // postes
  L.P(0, SUELO - 5, W, 5, '#3a2214'); L.P(0, SUELO - 5, W, 1, '#8a5a38');                   // zócalo
  // suelo de tablas con perspectiva
  for (let y = SUELO; y < H; y++) for (let x = 0; x < W; x++) { const row = Math.floor((y - SUELO) / 7), off = (row % 2) * 17; L.P(x, y, 1, 1, ((y - SUELO) % 7 === 0) ? '#4a2e1c' : (((x + off) % 34 === 0) ? '#5a3a22' : (row % 2 ? '#8a5a36' : '#946040'))); }
  // ventana con lluvia y luna
  L.P(132, 12, 38, 36, '#2a1810'); L.P(134, 14, 34, 32, '#0c1436');
  L.disco(160, 24, 5, '#f6f0d8'); L.disco(162, 22, 4, '#0c1436'); L.disco(160, 24, 10, '#cfe0ff', .07);
  const rn = azar(7);
  for (let k = 0; k < 26; k++) { const x = 135 + rn() * 32, v = 40 + rn() * 30, y = 14 + ((rn() * 32 + t * v) % 32); L.P(x, y, 1, 3, '#9fc0ff', .6); }
  L.P(150, 14, 2, 32, '#2a1810'); L.P(134, 29, 34, 2, '#2a1810'); L.P(129, 47, 44, 4, '#3a2214'); L.P(129, 47, 44, 1, '#8a5a38');
  for (let k = 0; k < 3; k++) { const f = (t * .5 + k * .33) % 1; L.P(136 + k * 11, 48, 2, 1 + Math.round(f * 3), '#9fc0ff', 1 - f); }   // gotas en el alféizar
  // cuadrito y estantería
  L.P(72, 18, 18, 13, '#2a1810'); L.P(73, 19, 16, 11, '#d8c898'); L.P(75, 25, 5, 4, '#6a9a5a'); L.P(80, 22, 7, 7, '#5a8ac0'); L.disco(84, 22, 1, '#ffe070');
  L.P(60, 38, 22, 2, '#3a2214'); for (let k = 0; k < 4; k++) L.P(62 + k * 5, 33, 4, 5, ['#a83a3a', '#3a6aa8', '#c8a838', '#4a8a4a'][k]);
  // chimenea de piedra con lumbre
  L.P(2, 18, 34, 48, '#5a5462'); for (let y = 18; y < 66; y += 6) for (let x = 2 + ((y / 6) % 2) * 5; x < 36; x += 10) L.P(x, y, 9, 5, '#6e6878');
  L.P(8, 34, 22, 32, '#120a0a'); L.P(6, 30, 26, 4, '#7a7486');
  const q = azar(Math.floor(t * 9) + 2);
  L.disco(19, 56, 11 + Math.round(q() * 2), '#ff7a2a', .5); L.disco(19, 58, 8, '#ffb840', .9); L.disco(19, 60, 4, '#fff0a0'); L.P(12, 62, 14, 4, '#4a2a18');
  L.P(9, 56 - Math.round(q() * 3), 2, 3, '#ff9a3a'); L.P(26, 54 - Math.round(q() * 3), 2, 4, '#ffb840');
  // camas
  cama(L, 118, 90, ['#b0443a', '#d86a5a']); cama(L, 154, 92, ['#3a6aa8', '#5a8ad0']);
  // alfombra y candil de mesa
  L.P(40, 88, 50, 10, '#7a3a3a'); L.P(40, 88, 50, 1, '#a85a5a'); L.P(42, 90, 46, 1, '#d8b068'); L.P(42, 96, 46, 1, '#d8b068');
  // farol colgante
  const fl = .85 + .15 * Math.sin(t * 7) + (q() - .5) * .08;
  L.P(95, 4, 1, 14, '#1a1010'); L.P(92, 18, 7, 2, '#2a1a10'); L.P(93, 20, 5, 7, '#ffe070'); L.P(92, 27, 7, 2, '#2a1a10');
  L.disco(95, 23, Math.round(30 * fl), '#ffb860', .05); L.disco(95, 23, Math.round(18 * fl), '#ffc880', .07); L.disco(95, 23, 8, '#fff0b0', .12);
}
// tras los personajes: la luz cálida del farol y de la chimenea
function luz(L, t) {
  const q = azar(Math.floor(t * 9) + 21), fl = .85 + .15 * Math.sin(t * 7) + (q() - .5) * .1;
  L.disco(95, 30, Math.round(40 * fl), '#ff9a40', .04); L.disco(19, 62, Math.round(30 * (.9 + (q() - .5) * .2)), '#ff7a2a', .05);
}
R.EXTRA.posada = { f: fondo, tierra: true, y: 90 };
module.exports = { luz };
