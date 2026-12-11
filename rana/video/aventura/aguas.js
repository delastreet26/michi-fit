// Charcas nuevas con el mismo estilo del primer vídeo: cada una dibuja el paisaje sobre el horizonte y deja que
// `agua` lo refleje. Pip pesca desde el mismo muelle en todas.
'use strict';
const R = require('../escena');
const { cielo, montes, agua, nenufares, azar, HORIZ, mezclaCol } = R;
const W = R.W, H = R.H;
const tri = (L, x, top, half, h, c, a = 1) => { for (let j = 0; j <= h; j++) { const w = Math.round(half * j / h); L.P(x - w, top + j, 2 * w + 1, 1, c, a); } };
const pino = (L, x, base, h, c1, c2) => { for (let k = 0; k < 4; k++) tri(L, x, base - h + k * h * .22, h * .22 + k * h * .09, h * .36, k % 2 ? c1 : c2); L.P(x - 1, base - 3, 2, 3, '#3a2a22'); };
const estrellas = (L, t, n, alto, sem = 5) => { const r = azar(sem); for (let k = 0; k < n; k++) { const x = r() * W, y = r() * alto; if (Math.sin(t * .8 + k * 2.3) > -.35) L.P(x, y, 1, 1, '#f0f4ff', .85); } };
const nube = (L, x, y, s, c = '#ffffff', a = .85) => { L.P(x, y, 18 * s, 3, c, a); L.P(x + 4 * s, y - 2, 10 * s, 2, c, a); };

const ESC = {
  // lago de montaña al amanecer: picos nevados, pinos y niebla
  montana(L, t) {
    cielo(L, ['#6fa6e0', '#b0d2f0', '#f4e4d8', '#ffe0c0'], HORIZ);
    L.disco(30, 22, 6, '#fff4d0'); L.disco(30, 22, 11, '#fff4d0', .12);
    for (const [x0, y, s] of [[10, 10, 1], [100, 18, .8], [150, 8, 1.1]]) nube(L, (x0 + t * 1.4 * s) % (W + 40) - 20, y, s);
    for (const [x, h, c, nv] of [[40, 40, '#8a9cc4', '#ffffff'], [150, 44, '#8294c0', '#ffffff'], [98, 34, '#7a8cb8', '#f4f8ff'], [0, 30, '#94a6cc', '#ffffff'], [192, 32, '#94a6cc', '#ffffff']]) {
      tri(L, x, HORIZ - h, h * .9, h, c); tri(L, x, HORIZ - h, h * .9 * .34, h * .34, nv);
      for (let j = 0; j < h; j++) { const w = Math.round(h * .9 * j / h); L.P(x + Math.round(w * .35), HORIZ - h + j, Math.round(w * .65) + 1, 1, '#000a30', .1); }
    }
    montes(L, HORIZ, 10, '#5f8a74', 7.7); L.P(0, HORIZ - 4, W, 4, '#3f6a56');
    for (const [x, h] of [[6, 30], [16, 38], [26, 26], [170, 34], [182, 40], [160, 24]]) pino(L, x, HORIZ, h, '#2f6a46', '#255a3c');
    for (let y = HORIZ - 9; y < HORIZ - 3; y++) L.P(0, y, W, 1, '#ffffff', .05 + (y - HORIZ + 9) * .012 + Math.sin(t * .4 + y) * .01);
    agua(L, '#4a88b4', .3, t, .8);
    nenufares(L, t, '#4f9a68', null);
  },
  // pradera con flores junto al lago, mediodía
  pradera(L, t) {
    cielo(L, ['#5aa8f0', '#a0d4ff', '#e0f4ff'], HORIZ);
    for (const [x0, y, s] of [[20, 10, 1.2], [90, 24, .8], [140, 12, 1]]) nube(L, (x0 + t * 1.8 * s) % (W + 40) - 20, y, s);
    montes(L, HORIZ, 16, '#9fc0e0', 2.6); montes(L, HORIZ, 9, '#7ab090', 6.1);
    L.P(0, HORIZ - 5, W, 5, '#6ab868');
    const r = azar(21); const cs = ['#ff7aa8', '#ffd75e', '#ffffff', '#b08aff'];
    for (let k = 0; k < 70; k++) { const x = r() * W, y = HORIZ - 5 + r() * 4; L.P(x, y, 1, 1, cs[k % 4]); }
    for (const [x, y] of [[170, 18], [20, 30]]) { L.P(x, y, 4, HORIZ - y, '#5a3a2a'); L.disco(x + 2, y, 13, '#4aa850'); L.disco(x - 2, y - 3, 8, '#6ac868'); }
    agua(L, '#4f9ac0', .28, t);
    nenufares(L, t, '#4f9a5a', '#ffd0e0');
    const m = azar(31); for (let k = 0; k < 3; k++) { const x = (m() * W + t * 9) % W, y = 56 + m() * 10 + Math.sin(t * 3 + k) * 3; L.P(x, y, 2, 1, '#ff9ad0'); L.P(x + 2, y, 2, 1, '#ffd75e'); }
  },
  // charca dentro de una cueva: techo con estalactitas, cristales que brillan y reflejos del agua bailando en la roca
  cueva(L, t) {
    for (let y = 0; y < HORIZ; y++) for (let x = 0; x < W; x++) { const g = y / HORIZ; L.P(x, y, 1, 1, ((x + y) % 3 === 0 && g > .15) ? '#26324e' : (g < .3 ? '#141a2e' : '#1c2540')); }
    const r = azar(9);
    for (let x = 0; x < W; x += 4) { const h = 6 + Math.floor(Math.abs(Math.sin(x * .13) * 14) + r() * 8); tri(L, x + 2, 0, 2.6, h, '#0e1424'); tri(L, x + 2, 0, 1.4, h * .6, '#1c2640'); }
    for (const [x, h] of [[30, 20], [74, 28], [118, 16], [160, 24], [184, 18]]) { tri(L, x, 0, 5, h, '#0a0f1c'); tri(L, x - 1, 0, 2, h * .8, '#2a3858'); }
    // columna de luz que entra por una grieta
    for (let y = 0; y < HORIZ; y++) L.P(88 + y * .15 - 5, y, 12 + y * .12, 1, '#bfe8ff', .06 + .025 * Math.sin(t * .7 + y * .05));
    // orilla de roca y cristales luminosos (se reflejan en el agua)
    L.P(0, HORIZ - 5, W, 5, '#10162a'); for (let x = 0; x < W; x += 3) L.P(x, HORIZ - 5 - (x * 7 % 4), 3, 3, '#161e36');
    for (const [x, h, c] of [[16, 14, '#4ff0e0'], [26, 9, '#6ad0ff'], [58, 11, '#c46aff'], [134, 16, '#4ff0e0'], [146, 10, '#6ad0ff'], [172, 13, '#ff6ad0'], [120, 7, '#c46aff']]) {
      const p = .75 + .25 * Math.sin(t * 1.3 + x); L.disco(x, HORIZ - h * .6 - 2, h * .9, c, .08 * p); tri(L, x, HORIZ - h - 4, 2.5, h, c); L.P(x, HORIZ - h - 3, 1, h * .7, '#ffffff', .6 * p);
    }
    // reflejos del agua sobre el techo y las paredes (cáusticas)
    for (let y = 0; y < HORIZ - 8; y += 2) for (let x = 0; x < W; x += 2) {
      const v = Math.sin(x * .19 + t * 1.1 + Math.sin(y * .33 + t * .7) * 2) + Math.sin(y * .37 - t * .9 + Math.sin(x * .16 + t * .8) * 1.5);
      if (v > 1.15) L.P(x, y, 2, 1, '#7fd8ff', Math.min(.34, (v - 1.1) * .45) * (.35 + .65 * (1 - y / HORIZ)));
    }
    // setas bioluminiscentes en la orilla (se reflejan en el agua)
    for (const [x, h, c] of [[8, 5, '#7affc8'], [38, 7, '#7ac8ff'], [48, 4, '#ff9ae8'], [104, 6, '#7affc8'], [128, 4, '#ff9ae8'], [156, 7, '#7ac8ff'], [180, 5, '#7affc8']]) {
      const p = .7 + .3 * Math.sin(t * 1.1 + x * .7); L.disco(x + 2, HORIZ - 6, h + 4, c, .09 * p);
      L.P(x + 2, HORIZ - 4 - h + 3, 1, h - 2, '#3a4a6a'); L.P(x, HORIZ - 4 - h + 1, 5, 2, c, .75 + .25 * p); L.P(x + 1, HORIZ - 4 - h, 3, 1, c); L.P(x + 1, HORIZ - 4 - h + 1, 1, 1, '#ffffff', .6);
      if ((t * .4 + x) % 5 < .6) L.P(x + 2 + Math.sin(t * 3 + x), HORIZ - 8 - h - ((t * 5) % 6), 1, 1, c, .8);   // esporas que suben
    }
    // insectos que brillan: vuelan en bucles lentos, pulsan y dejan estela
    for (let k = 0; k < 12; k++) { const q = azar(k * 17 + 5), cx = 12 + q() * 168, cy = 20 + q() * 26, rx = 6 + q() * 12, ry = 3 + q() * 6, v = .35 + q() * .5, ph = q() * 6.28, col = ['#c8ff7a', '#7affd8', '#ffe27a'][k % 3];
      for (let s2 = 3; s2 >= 0; s2--) { const tt = t - s2 * .12, x = cx + Math.cos(tt * v + ph) * rx, y = cy + Math.sin(tt * v * 1.7 + ph) * ry, b = (.5 + .5 * Math.sin(t * 2.3 + k * 1.7)); if (s2 === 0) { L.disco(x, y, 4, col, .12 * b); L.P(x, y, 1, 1, '#ffffff', .4 + .6 * b); L.P(x - 1, y - 1, 1, 1, col, .6 * b); L.P(x + 1, y - 1, 1, 1, col, .6 * b); } else L.P(x, y, 1, 1, col, .12 * b * (4 - s2) / 4); } }
    agua(L, '#0c3a5e', .42, t, 1.1);
    // peces que nadan bajo la superficie, con un leve brillo; de vez en cuando uno salta
    for (let k = 0; k < 6; k++) { const q = azar(k * 23 + 7), dir = k % 2 ? 1 : -1, v = 3 + q() * 4, y = HORIZ + 10 + q() * 36 + Math.sin(t * .8 + k) * 1.5, x = dir > 0 ? ((q() * W + t * v) % (W + 30)) - 15 : W + 15 - ((q() * W + t * v) % (W + 30)), col = ['#ffb070', '#8ad0ff', '#d8a0ff'][k % 3], w = Math.floor(Math.sin(t * 6 + k) * 1);
      L.P(x - 3, y, 7, 3, col, .5); L.P(x - 2, y - 1, 4, 1, col, .35); L.P(dir > 0 ? x + 4 : x - 6, y + w, 2, 3, col, .45); L.P(dir > 0 ? x + 2 : x - 2, y, 1, 1, '#ffffff', .8); L.disco(x, y + 1, 7, col, .05); }
    { const per = 19, f = (t % per) / 1.4, n = Math.floor(t / per), q = azar(n * 9 + 2), jx = 40 + q() * 110;
      if (f < 1) { const jy = HORIZ + 30 - Math.sin(f * Math.PI) * 26, d = f < .5 ? 1 : -1; L.P(jx + (f - .5) * 16, jy, 4, 2, '#ffd0a0'); L.P(jx + (f - .5) * 16 + 4, jy - 1, 2, 3, '#ffb070'); L.P(jx + (f - .5) * 16 + 1, jy, 1, 1, '#ffffff'); }
      const g = (t % per) - 1.4; if (g > 0 && g < 2.5) { L.anillo(jx - 8, HORIZ + 31, 2 + g * 7, .6, '#bfeaff', .5 * (1 - g / 2.5)); L.anillo(jx + 8, HORIZ + 31, 2 + g * 7, .6, '#bfeaff', .5 * (1 - g / 2.5)); } }
    // gotas del techo que caen al agua
    const d = (t * .6) % 1, dx = 96, dy = d < .5 ? 6 + d * 2 * 90 : null;
    if (dy != null && dy < 100) L.P(dx, dy, 1, 2, '#bfeaff', .8); else L.anillo(dx, 100, 1 + (d - .5) * 14, .6 + (d - .5) * 3, '#bfeaff', .5 * (1 - (d - .5) * 2));
    for (let k = 0; k < 14; k++) { const q = azar(k * 13 + 3), x = q() * W, y = 8 + q() * 36 + Math.sin(t * .5 + k) * 3, b = .5 + .5 * Math.sin(t * 1.6 + k * 2); if (b > .3) { L.P(x, y, 1, 1, '#7fffd0', b); } }   // luciérnagas de cueva
  },
  // lago de noche con la fogata del campamento en la orilla y la Vía Láctea
  campamento(L, t) {
    cielo(L, ['#04061a', '#0a1236', '#18285a'], HORIZ);
    for (let k = 0; k < 120; k++) { const q = azar(k * 7 + 1), y = q() * 40, x = q() * W, b = .5 + .5 * Math.sin(t * .9 + k); if (b > .15) L.P(x, y, 1, 1, '#fff6ea', .4 + b * .5); }
    for (let x = 0; x < W; x++) { const y = 30 - x * .12 + Math.sin(x * .07) * 3; for (let j = -5; j <= 5; j++) if ((x + j) % 3 === 0) L.P(x, y + j, 1, 1, '#a8b8ff', .06); }
    montes(L, HORIZ, 14, '#0a1226', 2.2); L.P(0, HORIZ - 4, W, 4, '#070d1c');
    for (const [x, h] of [[8, 28], [20, 36], [34, 24], [172, 30], [184, 38]]) pino(L, x, HORIZ, h, '#0a1c26', '#081620');
    // tienda y fogata
    tri(L, 130, HORIZ - 12, 9, 12, '#b0502e'); tri(L, 130, HORIZ - 12, 3, 12, '#1a0c08'); L.P(121, HORIZ - 1, 18, 1, '#070d1c');
    const r = azar(Math.floor(t * 9) + 4), fx = 108, fy = HORIZ - 2;
    L.disco(fx, fy - 4, 12, '#ff9a3a', .07); L.disco(fx, fy - 4, 7, '#ffb860', .1);
    L.P(fx - 3, fy - 2, 6, 2, '#4a2a18'); L.disco(fx, fy - 4, 3 + (r() < .5 ? 1 : 0), '#ff7a2a'); L.P(fx - 1, fy - 6, 2, 3, '#ffe070');
    for (let k = 0; k < 5; k++) { const f = (t * .8 + k * .2) % 1; L.P(fx + Math.sin(k * 3 + t) * 4, fy - 8 - f * 24, 1, 1, '#ffd890', 1 - f); }
    agua(L, '#0a1a3a', .32, t, .8);
  },
  // pueblo junto al lago al atardecer: casas con ventanas encendidas que se reflejan
  pueblo(L, t) {
    cielo(L, ['#6a5ab0', '#d8708c', '#ffb088', '#ffd8a0'], HORIZ);
    L.disco(150, HORIZ - 8, 8, '#fff0c0'); L.disco(150, HORIZ - 8, 14, '#fff0c0', .12);
    montes(L, HORIZ, 18, '#7a6aa8', 3.3); L.P(0, HORIZ - 6, W, 6, '#3a3058');
    const r = azar(11); let x = 0;
    while (x < W) { const w = 14 + Math.floor(r() * 10), h = 12 + Math.floor(r() * 12), y = HORIZ - 6 - h; const tin = r() < .5 ? '#e8d0b0' : '#d8b890';
      L.P(x, y, w, h, tin); L.P(x, y, w, 1, '#fff0d8'); tri(L, x + w / 2, y - 8, w / 2 + 2, 8, r() < .5 ? '#b04a3a' : '#4a6a9a');
      for (let wy = y + 3; wy < y + h - 3; wy += 6) for (let wx = x + 3; wx < x + w - 3; wx += 6) { const luz = Math.sin(t * .3 + wx * 7 + wy) > -.8; L.P(wx, wy, 3, 3, luz ? '#ffd06a' : '#6a5a78'); }
      L.P(x + w - 4, y - 12, 2, 5, '#6a4a4a'); L.P(x + w - 4, y - 14 - (t * 4 % 8), 2, 2, '#ffffff', .25);
      x += w + 1 + Math.floor(r() * 3); }
    L.P(168, HORIZ - 36, 10, 30, '#d8c0a0'); tri(L, 173, HORIZ - 50, 7, 14, '#8a3a30'); L.P(171, HORIZ - 30, 4, 5, '#ffd06a');
    agua(L, '#6a5aa0', .34, t);
    nenufares(L, t, '#4a6a68', null);
  },
  // bosque oscuro: luna roja, árboles muertos y ojos en la orilla
  bosque(L, t) {
    cielo(L, ['#0c0618', '#2a0e3a', '#5a1a48'], HORIZ);
    L.disco(150, 16, 8, '#d8504a'); L.disco(150, 16, 14, '#ff6a5a', .1); L.disco(150, 16, 20, '#ff6a5a', .05);
    montes(L, HORIZ, 18, '#1a0a2a', 1.7); L.P(0, HORIZ - 4, W, 4, '#0a0414');
    for (const [x, h] of [[10, 44], [32, 36], [168, 46], [186, 34], [110, 30]]) { L.P(x, HORIZ - h, 3, h, '#06020c'); for (let k = 0; k < 4; k++) L.linea(x + 1, HORIZ - h + 6 + k * 8, x + (k % 2 ? 9 : -8), HORIZ - h - 2 + k * 8, '#06020c'); }
    for (const [ex, ey, f] of [[62, HORIZ - 3, 0], [128, HORIZ - 5, 2.1], [86, HORIZ - 2, 4.2]]) if (Math.sin(t * .5 + f) > -.2 && (t + f) % 7 > .3) { L.P(ex, ey, 2, 1, '#ff3a3a'); L.P(ex + 5, ey, 2, 1, '#ff3a3a'); L.disco(ex + 3, ey, 6, '#ff3a3a', .05); }
    for (let y = HORIZ - 10; y < HORIZ; y++) L.P(0, y, W, 1, '#8a5a98', .05 + Math.sin(t * .3 + y) * .015);
    agua(L, '#1a0a30', .4, t, .9);
    nenufares(L, t, '#2a1a3a', null);
    const q = azar(77); for (let k = 0; k < 8; k++) { const x = q() * W, y = 56 + q() * 36 + Math.sin(t * .6 + k) * 3; if (Math.sin(t * 1.1 + k * 2) > 0) L.P(x, y, 1, 1, '#c8a0ff', .7); }
  },
  // lago de lava bajo un volcán: brasas y un resplandor rojo
  volcan(L, t) {
    cielo(L, ['#1a0610', '#4a1020', '#a83a22', '#f08a3a'], HORIZ);
    montes(L, HORIZ, 14, '#2a0a14', 3.7);
    tri(L, 100, HORIZ - 38, 40, 38, '#241018'); tri(L, 100, HORIZ - 38, 40 * .12, 5, '#ff7a2a');
    for (let j = 6; j < 38; j++) { const w = Math.round(40 * j / 38), off = Math.round(Math.sin(j * .35) * 3); L.P(100 + off - 1, HORIZ - 38 + j, 3, 1, j % 5 ? '#ff6a1a' : '#ffb040', .85); }
    L.disco(100, HORIZ - 40, 14, '#ff7a2a', .08 + .03 * Math.sin(t * 2));
    L.P(0, HORIZ - 4, W, 4, '#12060a');
    const q = azar(5); for (let k = 0; k < 24; k++) { const f = (t * (.12 + q() * .1) + q()) % 1, x = 100 + (q() - .5) * 60 + Math.sin(t + k) * 4, y = HORIZ - 40 - f * 40; L.P(x, y, 1, 1, '#ffb050', 1 - f); }
    agua(L, '#a02a18', .5, t, 1.2);
    nenufares(L, t, '#3a1a14', null);
  },
  // mar abierto de día
  mar(L, t) {
    cielo(L, ['#4a9ae8', '#90c8f8', '#d8f0ff'], HORIZ);
    for (const [x0, y, s] of [[10, 12, 1.3], [70, 26, .9], [130, 8, 1.1]]) nube(L, (x0 + t * 2 * s) % (W + 40) - 20, y, s);
    L.P(0, HORIZ - 1, W, 1, '#d8f0ff');
    // velero lejano
    const bx = (t * 1.5 + 30) % 220 - 20; L.P(bx, HORIZ - 3, 10, 2, '#7a4a28'); tri(L, bx + 5, HORIZ - 14, 4, 11, '#f4ead8'); L.P(bx + 5, HORIZ - 15, 1, 13, '#5a3820');
    const g = azar(3); for (let k = 0; k < 3; k++) { const x = (g() * W + t * 8) % W, y = 12 + g() * 14 + Math.sin(t * 3 + k) * 2; L.P(x, y, 2, 1, '#ffffff'); L.P(x + 2, y - 1, 2, 1, '#ffffff'); }
    agua(L, '#2a7ac4', .3, t, 1.1);
  },
  marAtardecer(L, t) {
    cielo(L, ['#4a2a7a', '#d8505a', '#ff9a58', '#ffd890'], HORIZ);
    L.disco(96, HORIZ - 2, 12, '#fff2b0'); L.disco(96, HORIZ - 2, 20, '#ffd890', .12); L.P(0, HORIZ, W, 3, '#ffd890', .3);
    // isla dorada que brilla en el horizonte
    montes(L, HORIZ + 1, 8, '#3a2a58', 4.4); L.P(150, HORIZ - 6, 22, 7, '#4a3a60'); L.P(158, HORIZ - 10, 6, 4, '#4a3a60');
    for (let k = 0; k < 5; k++) { const b = .5 + .5 * Math.sin(t * 2 + k * 1.7); L.P(152 + k * 4, HORIZ - 5 - (k % 2) * 4, 1, 1, '#ffe890', b); }
    L.disco(160, HORIZ - 6, 11, '#ffd75e', .06 + .02 * Math.sin(t * 1.5));
    for (const [x0, y, s] of [[20, 14, 1], [120, 22, .8]]) nube(L, (x0 + t * 1.2 * s) % (W + 40) - 20, y, s, '#ffc0a0', .7);
    agua(L, '#8a4a8a', .34, t, 1);
  },
  marNoche(L, t) {
    cielo(L, ['#04061c', '#0c1642', '#1c2c66'], HORIZ);
    estrellas(L, t, 90, 44, 12);
    L.disco(40, 16, 7, '#f6f0d8'); L.disco(43, 14, 6, '#0c1642'); L.disco(40, 16, 12, '#f6f0d8', .06);
    // la isla del pez dorado, lejos, con luces
    L.P(140, HORIZ - 6, 30, 7, '#0a1030'); L.P(150, HORIZ - 10, 10, 4, '#0a1030'); L.disco(155, HORIZ - 8, 16, '#ffd75e', .06 + .02 * Math.sin(t * 1.3));
    for (let k = 0; k < 6; k++) { const b = .5 + .5 * Math.sin(t * 1.6 + k * 2.1); L.P(143 + k * 5, HORIZ - 5 - (k % 2) * 3, 1, 1, '#ffe890', b); }
    L.P(0, HORIZ - 1, W, 1, '#2a3a7a', .6);
    agua(L, '#0a1a48', .34, t, .9);
  },
};

// vida del mar: gaviotas, barcos, aletas, focas, orcas, delfines y basura flotando (todo en el mismo píxel de la charca)
const MAR = { tiburon: t => { const p = (t % 40) / 16; return p < 1 ? p : null; }, orca: t => { const p = ((t + 17) % 53) / 18; return p < 1 ? p : null; }, foca: t => { const p = ((t + 5) % 31) / 9; return p < 1 ? p : null; } };
function vidaMar(L, t, modo) {
  const noche = modo === 2, tarde = modo === 1;
  const aleta = noche ? '#1a2a48' : tarde ? '#4a2a5a' : '#3a5068', brillo = noche ? '#3a4a78' : tarde ? '#8a5a88' : '#6a88a8', espuma = noche ? '#8aa0d8' : '#eaf6ff';
  // gaviotas: dan vueltas con aleteo
  for (let k = 0; k < 5; k++) { const q = azar(k * 11 + 4), cx = 40 + q() * 130, cy = 12 + q() * 22, rx = 14 + q() * 30, v = .25 + q() * .2, ph = q() * 6.28;
    const x = cx + Math.cos(t * v + ph) * rx, y = cy + Math.sin(t * v * 1.6 + ph) * 4, al = Math.floor(t * 3 + k) % 2, c = noche ? '#aab4d8' : tarde ? '#ffe8d8' : '#ffffff';
    L.P(x, y, 2, 1, c); if (al) { L.P(x - 3, y - 1, 3, 1, c); L.P(x + 2, y - 1, 3, 1, c); } else { L.P(x - 3, y + 1, 3, 1, c); L.P(x + 2, y + 1, 3, 1, c); }
    if (k === 0 && !noche) L.P(x - 2, y + 1, 5, 1, '#cfd8e0', .5); }
  // barcos lejanos: velero, vapor con humo y un pesquero
  { const x = 200 - (t * 1.2 + 20) % 260; L.P(x, HORIZ - 3, 14, 3, noche ? '#1a1a30' : '#4a3a4a'); L.P(x + 8, HORIZ - 9, 3, 6, noche ? '#1a1a30' : '#8a2a2a'); L.P(x + 4, HORIZ - 6, 4, 3, noche ? '#33334a' : '#e8e0d0');
    for (let j = 0; j < 4; j++) L.disco(x + 9 + j * 3 + Math.sin(t + j), HORIZ - 11 - j * 3, 1 + j * .7, noche ? '#4a5078' : '#e0e0e8', .5 - j * .1);
    if (noche) { L.P(x + 5, HORIZ - 5, 1, 1, '#ffe090'); L.P(x + 11, HORIZ - 5, 1, 1, '#ffe090'); } }
  // la basura que flota: botella, bolsa, lata, neumático y un tablón
  for (const [x0, y0, tipo, v] of [[120, 74, 'botella', 1.4], [170, 90, 'bolsa', 2], [96, 94, 'lata', 1.1], [150, 62, 'rueda', .8], [60, 100, 'tablon', 1.6]]) {
    const x = (x0 - t * v * .6 + 400) % 230 - 20, y = y0 + Math.sin(t * 1.4 + x0) * 1, in2 = Math.round(Math.sin(t * 1.4 + x0 * .3));
    if (tipo === 'botella') { L.P(x, y + in2, 5, 2, '#9ad8c8'); L.P(x + 5, y + in2, 2, 1, '#6aa898'); L.P(x + 1, y + in2, 2, 1, '#d8f4ec'); }
    if (tipo === 'bolsa') { L.P(x, y, 5, 2, '#e8ecf0', .85); L.P(x + 1, y - 1, 3, 1, '#e8ecf0', .85); L.P(x + 4, y + 1, 2, 1, '#e8ecf0', .6); }
    if (tipo === 'lata') { L.P(x, y + in2, 3, 3, '#c85a4a'); L.P(x, y + in2, 3, 1, '#e8e8e8'); L.P(x + 1, y + in2 + 1, 1, 1, '#ffe8c0'); }
    if (tipo === 'rueda') { L.P(x - 3, y - 1, 7, 3, '#2a2a30'); L.P(x - 1, y - 1, 3, 1, '#5a5a66'); L.P(x - 4, y, 1, 1, '#2a2a30'); L.P(x + 4, y, 1, 1, '#2a2a30'); }
    if (tipo === 'tablon') { L.P(x, y, 9, 2, '#7a5a38'); L.P(x + 1, y, 7, 1, '#9a7a50'); L.P(x + 2, y - 1, 1, 1, '#4a3a28'); }
    L.P(x - 1, y + 2, 7, 1, espuma, .25); }
  // tiburón: aleta dorsal que cruza de derecha a izquierda zigzagueando, con estela en V
  { const p = MAR.tiburon(t); if (p != null) { const x = 190 - p * 150, y = 60 + Math.sin(p * 9) * 2 + p * 6;
    for (let j = 1; j < 14; j++) { L.P(x + 3 + j * 2, y + 4 + j * .35, 1, 1, espuma, .5 * (1 - j / 14)); L.P(x + 3 + j * 2, y + 4 - j * .35, 1, 1, espuma, .5 * (1 - j / 14)); }
    tri(L, x, y - 10, 2, 11, aleta); L.P(x - 2, y - 3, 4, 4, aleta); L.P(x, y - 10, 1, 11, brillo, .6); L.P(x - 3, y + 1, 8, 2, aleta, .7); L.P(x - 4, y + 3, 10, 1, espuma, .4); } }
  // orca: lomo negro con mancha blanca, aleta alta y chorro
  { const p = MAR.orca(t); if (p != null) { const x = 20 + p * 170 + 0, y = 56 + p * 12 + Math.sin(p * 6) * 1, ar = Math.sin(p * Math.PI);
    L.P(x - 12, y + 2 - Math.round(ar * 2), 20, 4, '#10141e'); L.P(x - 8, y - Math.round(ar * 3), 12, 3, '#10141e'); L.P(x - 4, y + 3 - Math.round(ar * 2), 6, 2, '#f0f4f8');
    tri(L, x + 1, y - 9 - Math.round(ar * 2), 1.5, 9, '#10141e'); L.P(x + 1, y - 8 - Math.round(ar * 2), 1, 7, '#2a3250', .7); L.P(x - 14, y + 5, 28, 1, espuma, .4);
    if (p > .3 && p < .8) for (let j = 0; j < 8; j++) { const f = ((t * 1.6 + j / 8) % 1); L.P(x - 9 + Math.sin(j * 3) * 2 + f * -5, y - 4 - f * 11 + f * f * 8, 1, 1, '#d8f0ff', 1 - f); } } }
  // foca: asoma la cabeza cerca de la balsa, mira y a veces saluda con la aleta
  { const p = MAR.foca(t); if (p != null) { const a = Math.min(1, Math.min(p, 1 - p) * 6), x = 108, y = 72 - Math.round(a * 4), mir = Math.sin(t * .9) > 0 ? 1 : -1;
    L.P(x - 4, y, 9, 6, '#6a6a78'); L.P(x - 3, y - 2, 7, 3, '#8a8a98'); L.P(x - 2, y - 3, 5, 1, '#8a8a98'); L.P(x - 3 + (mir > 0 ? 1 : 0), y, 2, 2, '#10101a'); L.P(x + 1 + (mir > 0 ? 1 : 0), y, 2, 2, '#10101a'); L.P(x - 3, y - 1, 1, 1, '#ffffff', 0);
    L.P(x - 1, y + 2, 3, 2, '#2a2a34'); L.P(x - 5, y + 2, 1, 1, '#d8d8e0'); L.P(x + 5, y + 2, 1, 1, '#d8d8e0');
    if (p > .35 && p < .7) { const w = Math.round(Math.sin(t * 9)); L.P(x + 5 + w, y + 2, 3, 1, '#6a6a78'); L.P(x + 7 + w, y + 1, 1, 1, '#6a6a78'); }
    L.P(x - 7, y + 6, 15, 1, espuma, .45); L.anillo(x, y + 7, 6 + (t * 3) % 5, .5, espuma, .3); } }
  // delfines que saltan en arco
  { const per = 37, f = ((t + 9) % per) / 1.6; if (f < 1) { const x = 175 - f * 70, y = 70 - Math.sin(f * Math.PI) * 22, an = Math.cos(f * Math.PI);
    L.P(x, y, 7, 3, '#7a98b8'); L.P(x + 1, y - 1, 4, 1, '#7a98b8'); L.P(x - 2 * -an, y - 2 * (an > 0 ? 1 : -1), 2, 1, '#4a6888'); L.P(x + (an > 0 ? 7 : -2), y - (an > 0 ? 1 : -1), 2, 2, '#7a98b8'); L.P(x + 1, y + 2, 5, 1, '#e8f4ff', .8); L.P(x + 3, y - 2, 1, 2, '#4a6888'); }
    const g = ((t + 9) % per) - 1.6; if (g > 0 && g < 2.4) { L.anillo(175 - 70, 72, 2 + g * 6, .6, espuma, .55 * (1 - g / 2.4)); L.anillo(175, 72, 2 + g * 5, .6, espuma, .4 * (1 - g / 2.4)); } }
}
// el barco de la tripulación, amarrado a la izquierda; la cubierta queda a la altura del muelle (y = 71)
function barcoGrande(L, t) {
  const b = Math.round(Math.sin(t * 1.3)), y = 71 + b;
  L.P(23, 8 + b, 2, y - 8, '#4a3020'); L.P(24, 8 + b, 1, y - 8, '#6a4a30');                 // mástil
  tri(L, 36, 14 + b, 14, 40, '#f2e8d2'); for (let j = 0; j < 40; j++) L.P(36 + Math.round(14 * j / 40) * .5, 14 + b + j, Math.round(14 * j / 40) * .5 + 1, 1, '#c8b890', .5);
  L.P(34, 30 + b, 5, 5, '#d84a4a'); L.P(35, 31 + b, 3, 3, '#f4ead8');                      // emblema
  L.P(25, 8 + b, 11, 5, '#3ac0a0'); L.P(25, 8 + b, 11, 1, '#7ae8c8');                      // bandera
  L.P(-4, y, 54, 4, '#8a5a32'); L.P(-4, y, 54, 1, '#c89458');                                // borda de cubierta
  L.P(-4, y + 4, 52, 12, '#6a4220'); L.P(-4, y + 4, 52, 2, '#7a4e28'); for (let k = 0; k < 4; k++) L.P(-4, y + 7 + k * 3, 52, 1, '#4a2c14');
  for (let k = 0; k < 5; k++) { L.disco(4 + k * 10, y + 9, 2, '#2a1a0c'); L.P(3 + k * 10, y + 8, 1, 1, '#c8e0f0'); }
  for (let k = 0; k < 3; k++) L.P(48 + k, y + 4 + k * 3, 3 - k, 3, '#6a4220');
  L.P(-4, y + 16, 50, 2, '#2a1a0c', .5);
  L.P(2, y - 4, 40, 1, '#c8b080', .6); for (let x = 2; x < 42; x += 8) L.P(x, y - 4, 1, 4, '#c8b080', .6);   // barandilla
}
for (const [n, f] of Object.entries(ESC)) R.EXTRA[n] = { f: n.startsWith('mar') ? (L, t) => { f(L, t); vidaMar(L, t, n === 'marNoche' ? 2 : n === 'marAtardecer' ? 1 : 0); barcoGrande(L, t); } : f, balsa: n.startsWith('mar') };
module.exports = { ESC, MAR };
