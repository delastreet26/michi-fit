// Posada por la noche (interior, mismo estilo que la charca): chimenea, farol colgante, ventana con lluvia, camas.
'use strict';
const R = require('../escena');
const { azar, texto } = R;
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
  const q = azar(Math.floor(t * 9) + 2), fl = .85 + .15 * Math.sin(t * 7) + (q() - .5) * .08;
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
  { const rl = rayo(t); if (rl > 0) { L.P(134, 14, 34, 32, '#dfe8ff', rl); if (rl > .5) { let bx = 150; for (let y = 14; y < 40; y += 3) { bx += (y % 2 ? 2 : -2); L.P(bx, y, 2, 3, '#ffffff'); } } } }
  for (let k = 0; k < 4; k++) { const f = (t * .12 + k * .27) % 1; L.P(136 + k * 8, 15 + f * 30, 1, 3, '#9fc0ff', .5); }
  // cuadrito y estantería
  L.P(72, 18, 18, 13, '#2a1810'); L.P(73, 19, 16, 11, '#d8c898'); L.P(75, 25, 5, 4, '#6a9a5a'); L.P(80, 22, 7, 7, '#5a8ac0'); L.disco(84, 22, 1, '#ffe070');
  L.P(60, 38, 22, 2, '#3a2214'); for (let k = 0; k < 4; k++) L.P(62 + k * 5, 33, 4, 5, ['#a83a3a', '#3a6aa8', '#c8a838', '#4a8a4a'][k]);
  // chimenea de piedra con lumbre
  L.P(2, 18, 34, 48, '#5a5462'); for (let y = 18; y < 66; y += 6) for (let x = 2 + ((y / 6) % 2) * 5; x < 36; x += 10) L.P(x, y, 9, 5, '#6e6878');
  L.P(8, 34, 22, 32, '#120a0a'); L.P(6, 30, 26, 4, '#7a7486');
  L.disco(19, 56, 11 + Math.round(q() * 2), '#ff7a2a', .5); L.disco(19, 58, 8, '#ffb840', .9); L.disco(19, 60, 4, '#fff0a0'); L.P(12, 62, 14, 4, '#4a2a18');
  L.P(9, 56 - Math.round(q() * 3), 2, 3, '#ff9a3a'); L.P(26, 54 - Math.round(q() * 3), 2, 4, '#ffb840');
  // camas
  cama(L, 118, 90, ['#b0443a', '#d86a5a']); cama(L, 154, 92, ['#3a6aa8', '#5a8ad0']);
  // alfombra y candil de mesa
  L.P(40, 88, 50, 10, '#7a3a3a'); L.P(40, 88, 50, 1, '#a85a5a'); L.P(42, 90, 46, 1, '#d8b068'); L.P(42, 96, 46, 1, '#d8b068');
  // mesita con vela y taza humeante
  L.P(84, 77, 20, 2, '#a87a48'); L.P(84, 77, 20, 1, '#d09a5c'); L.P(87, 79, 2, 11, '#4a2e1c'); L.P(99, 79, 2, 11, '#4a2e1c'); L.P(86, 88, 16, 1, '#3a2214');
  L.P(88, 71, 3, 6, '#f4ead8'); L.P(88, 71, 3, 1, '#ffffff'); L.P(89, 69 - (q() < .5 ? 1 : 0), 1, 2, '#ffd060'); L.P(88, 68, 3, 1, '#ff9a3a', .6);
  L.disco(89, 70, Math.round(16 * fl), '#ffb860', .07); L.disco(89, 70, 7, '#ffe090', .12);
  L.P(96, 73, 5, 4, '#f4ead8'); L.P(96, 73, 5, 1, '#ffffff'); L.P(101, 74, 2, 2, '#f4ead8'); L.P(97, 74, 3, 1, '#5a3418');
  vapor(L, 98, 72, t);
  // gato dormido junto a la chimenea
  const resp = Math.round(Math.sin(t * 1.4) * .5 + .5), oreja = (t % 7) > 6.7;
  L.P(6, 87 - resp, 17, 8 + resp, '#7a5a38'); L.P(7, 86 - resp, 15, 1, '#7a5a38'); L.P(7, 88 - resp, 14, 6 + resp, '#c8a070'); L.P(10, 89 - resp, 8, 2, '#e8c898');
  L.P(18, 83 - resp, 7, 6, '#7a5a38'); L.P(19, 84 - resp, 5, 4, '#c8a070'); L.P(19, 81 - resp - (oreja ? 1 : 0), 2, 3, '#7a5a38'); L.P(23, 82 - resp, 2, 3, '#7a5a38'); L.P(20, 86 - resp, 3, 1, '#2a1a10');
  L.P(2, 91, 6, 2, '#7a5a38'); L.P(0, 92, 3, 2, '#c8a070');
  { const f = (t * .4) % 1; texto(L, 'z', 26 + f * 4, 80 - f * 8, '#e8f0ff'); }
  // ratoncito: sale por la rendija, mordisquea una miga y vuelve
  const cr = t % 34;
  if (cr > 12 && cr < 30) {
    const u = cr - 12; let mx, dir, paso = true;
    if (u < 5) { mx = -6 + u * 14; dir = 1; } else if (u < 8) { mx = 64; dir = 1; paso = false; } else if (u < 9.5) { mx = 64; dir = -1; paso = false; } else { mx = 64 - (u - 9.5) * 12; dir = -1; }
    const my = 102, pat = paso ? (Math.floor(t * 14) % 2) : 0;
    L.P(mx, my - 3, 6, 3, '#9a9aa4'); L.P(mx + (dir > 0 ? 5 : -2), my - 4, 3, 3, '#aaaab4'); L.P(mx + (dir > 0 ? 6 : -3), my - 5, 1, 2, '#e8a0aa');
    L.P(mx + (dir > 0 ? 7 : -3), my - 3, 1, 1, '#1a1a2a'); L.P(mx + (dir > 0 ? -4 : 6), my - 2, 4, 1, '#e8a0aa'); L.P(mx + pat, my, 1, 1, '#6a6a74'); L.P(mx + 4 - pat, my, 1, 1, '#6a6a74');
    L.P(66, 102, 2, 1, '#f2d048');
  }
  // polvo flotando en la luz del farol
  for (let k = 0; k < 14; k++) { const r2 = azar(k * 13 + 5), x = 95 + Math.sin(t * .2 + k * 2.1) * 30 + (r2() - .5) * 20, y = 14 + ((r2() * 60 + t * 2 * (.5 + r2())) % 64), b = .35 + .35 * Math.sin(t * 1.3 + k); L.P(x, y, 1, 1, '#ffe8b0', Math.max(0, b)); }
  // chispas que saltan de la lumbre (la chimenea crepita)
  for (let k = 0; k < 6; k++) { const ci = Math.floor(t * 1.3 + k * .37), age = (t * 1.3 + k * .37) % 1, rr = azar(ci * 7 + k * 31 + 1); if (rr() < .55) { const vx = (rr() - .5) * 22, vy = 12 + rr() * 16, x = 19 + vx * age, y = 58 - vy * age + 34 * age * age; L.P(x, y, 1, 1, rr() < .5 ? '#ffd890' : '#ff9a3a', 1 - age); } }
  // farol colgante: se balancea despacio
  const sw = Math.round(Math.sin(t * .9) * 1.2), lx = 95 + sw;
  L.linea(95, 4, lx, 18, '#1a1010'); L.P(lx - 3, 18, 7, 2, '#2a1a10'); L.P(lx - 2, 20, 5, 7, '#ffe070'); L.P(lx - 3, 27, 7, 2, '#2a1a10');
  L.disco(lx, 23, Math.round(30 * fl), '#ffb860', .05); L.disco(lx, 23, Math.round(18 * fl), '#ffc880', .07); L.disco(lx, 23, 8, '#fff0b0', .12);
}
function vapor(L, x, y, t) { for (let k = 0; k < 3; k++) { const f = (t * .55 + k * .33) % 1; L.P(x + Math.round(Math.sin(f * 7 + k * 2) * 1.6), y - 1 - f * 11, 1, 2, '#ffffff', (1 - f) * .75); } }
// relámpago: intensidad 0..1 (dos fogonazos seguidos cada ~23 s)
function rayo(t) { const c = t % 23; if (c > 18 && c < 18.1) return 1; if (c > 18.22 && c < 18.3) return .7; if (c > 18.3 && c < 18.45) return .35; if (c > 8.2 && c < 8.28) return .6; return 0; }
// tras los personajes: la luz cálida del farol y de la chimenea
function luz(L, t) {
  const q = azar(Math.floor(t * 9) + 21), fl = .85 + .15 * Math.sin(t * 7) + (q() - .5) * .1;
  L.disco(95, 30, Math.round(40 * fl), '#ff9a40', .04); L.disco(19, 62, Math.round(30 * (.9 + (q() - .5) * .2)), '#ff7a2a', .05); L.disco(89, 74, 14, '#ffb860', .05);
  const rl = rayo(t); if (rl > 0) L.P(0, 0, W, H, '#c8d8ff', .26 * rl);
}
R.EXTRA.posada = { f: fondo, tierra: true, y: 90 };
module.exports = { luz, vapor, rayo };
