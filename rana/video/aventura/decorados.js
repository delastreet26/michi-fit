// Decorados de «Pip's Great Adventure»: cada fondo se pinta UNA vez (capas de paralaje, árboles y casas sombreados)
// y se guarda en memoria; lo que se mueve (nubes, luciérnagas, lluvia, fuego…) se dibuja encima en cada fotograma.
'use strict';
const A = require('./arte');
const { W, H, Lienzo, Spr, cielo, azar, BAYER, mezclaCol, mix, hex, rgb } = A;
const SUELO = 126;   // el suelo empieza aquí; los personajes pisan entre 150 y 190

// ── pinceles de paisaje ──────────────────────────────────────────────────────────────────
function cordillera(L, base, alto, col, semilla, o = {}) {
  const bruma = o.bruma || '#c8d8f0', luz = mezclaCol(col, '#fff6d8', .35), r = azar(semilla);
  const f1 = 1.5 + r() * 2, f2 = 4 + r() * 3, p1 = r() * 6, p2 = r() * 6;
  for (let x = 0; x < W; x++) {
    const h = alto * (.55 + .28 * Math.sin(x / W * f1 * 6.28 + p1) + .17 * Math.sin(x / W * f2 * 6.28 + p2)) * (o.pico ? 1 + Math.abs(Math.sin(x * .05 + p1)) * .35 : 1);
    for (let y = Math.round(base - h); y <= base; y++) {
      const f = (y - (base - h)) / (h || 1), c = f < .04 ? luz : mezclaCol(col, bruma, (1 - f) * .0 + f * (o.bruma ? .45 : .2));
      const d = BAYER[(y % 4) * 4 + (x % 4)];
      L.P(x, y, 1, 1, f > .55 && f < .7 && d < (f - .55) * 6 ? mezclaCol(col, '#1a1030', .2) : c);
    }
  }
}
function nube(L, x, y, s, col = '#ffffff', sombra = '#b8c8e8') {
  L.elipse(x + 2 * s, y + 4 * s, 20 * s, 5 * s, sombra); L.elipse(x, y + 2 * s, 18 * s, 5 * s, col); L.elipse(x - 7 * s, y - 2 * s, 9 * s, 6 * s, col); L.elipse(x + 5 * s, y - 5 * s, 11 * s, 8 * s, col); L.elipse(x + 14 * s, y, 8 * s, 5 * s, col);
  L.elipse(x + 5 * s, y - 7 * s, 7 * s, 4 * s, '#ffffff', .7);
}
function estrellas(L, n, hasta, semilla = 99) { const r = azar(semilla); for (let k = 0; k < n; k++) { const x = Math.floor(r() * W), y = Math.floor(r() * hasta), g = r(); L.P(x, y, 1, 1, g > .8 ? '#fff6d0' : '#ffffff', .5 + r() * .5); if (g > .93) { L.P(x - 1, y, 3, 1, '#ffffff', .5); L.P(x, y - 1, 1, 3, '#ffffff', .5); } } }
function astro(L, x, y, r, c, halo = '#ffffff') { L.brillo(x, y, r * 3.4, halo, .55); L.disco(x, y, r, c); L.disco(x - r * .25, y - r * .25, r * .7, mezclaCol(c, '#ffffff', .4)); }

// ── árboles y construcciones (sprites sombreados) ──────────────────────────────────────────
function pino(L, x, base, h, col = '#2f7a46', semilla = 1) {
  const S = new Spr(Math.ceil(h * .8) + 8, h + 14, Math.ceil(h * .4) + 4, h + 10), c1 = col, c2 = mezclaCol(col, '#0a1a28', .34), c0 = mezclaCol(col, '#d8ff98', .16), w = h * .32;
  S.rect(-2, -h * .2, 5, Math.round(h * .2), '#6a4228');
  for (let k = 0; k < 4; k++) { const b = -h * .13 - k * h * .19, half = w * (1 - k * .2), ap = b - h * .3; S.tri(-half, b, 0, b, 0, ap, k % 2 ? c0 : c1); S.tri(0, b, half, b, 0, ap, c2); }
  S.dibujar(L, x, base, {});
}
function roble(L, x, base, h, col = '#4aa850', semilla = 1) {
  const r = azar(semilla), S = new Spr(h + 24, h * 1.3 + 14, Math.ceil((h + 24) / 2), h * 1.3 + 8), c2 = mezclaCol(col, '#12303a', .3);
  S.rect(-3, -h * .55, 7, Math.round(h * .55), '#7a4e2c'); S.rect(2, -h * .5, 2, Math.round(h * .5), '#5a3820');
  for (const [dx, dy, rr, c] of [[-h * .22, -h * .78, h * .26, c2], [h * .22, -h * .78, h * .26, c2], [0, -h * 1.0, h * .3, col], [-h * .2, -h * .7, h * .25, col], [h * .2, -h * .72, h * .25, col], [0, -h * .78, h * .28, col]]) S.elip(dx, dy, rr, rr * .85, c, { brillo: 1 });
  for (let k = 0; k < 6; k++) S.det(Math.round((r() - .5) * h * .8), Math.round(-h * (.65 + r() * .4)), 2, 2, mezclaCol(col, '#fff0a0', .5));
  S.dibujar(L, x, base, {});
}
function muerto(L, x, base, h) { const S = new Spr(h, h + 10, h / 2, h + 6); S.lin(0, 0, 0, -h * .9, '#1c1226', 4); for (const [a, b, c, d] of [[0, -h * .5, -h * .3, -h * .8], [0, -h * .6, h * .28, -h * .85], [0, -h * .8, -h * .12, -h * 1.0], [-h * .3, -h * .8, -h * .42, -h * .88]]) S.lin(a, b, c, d, '#1c1226', 2); S.dibujar(L, x, base, {}); }
function arbusto(L, x, base, w, col = '#3a8a4a') { const S = new Spr(w * 2 + 20, w + 20, w + 10, w + 14); S.elip(-w * .5, -w * .3, w * .55, w * .45, col, { brillo: 1 }); S.elip(w * .45, -w * .28, w * .5, w * .4, col, { brillo: 1 }); S.elip(0, -w * .5, w * .6, w * .5, col, { brillo: 1 }); S.dibujar(L, x, base, {}); }
function roca(L, x, base, w, col = '#8a8294') { const S = new Spr(w * 2 + 12, w + 16, w + 6, w + 10); S.elip(0, -w * .35, w * .9, w * .5, col, { brillo: 1 }); S.elip(w * .5, -w * .2, w * .5, w * .32, mezclaCol(col, '#1a1030', .12)); S.dibujar(L, x, base, {}); }
function casa(L, x, base, w, h, o = {}) {
  const { techo = '#c4503a', pared = '#ecd6a8', luz = false, puerta = true } = o, S = new Spr(w + 36, h + 52, Math.ceil((w + 36) / 2), h + 46);
  S.rect(-w / 2, -h, w, h, pared); S.rect(-w / 2, -6, w, 6, mezclaCol(pared, '#6a4a3a', .3));
  for (let k = 0; k < 4; k++) S.det(-w / 2 + 3, -h + 8 + k * 10, w - 6, 1, mezclaCol(pared, '#6a4a3a', .18));
  const pico = h * .55;
  S.tri(-w / 2 - 8, -h, 0, -h - pico, 0, -h, techo); S.tri(0, -h, 0, -h - pico, w / 2 + 8, -h, mezclaCol(techo, '#1a1030', .28));
  S.rect(-w / 2 - 8, -h, w + 16, 3, mezclaCol(techo, '#1a1030', .38));
  for (let k = 1; k < 5; k++) { const yy = -h - pico * k / 5; S.det(-(w / 2 + 8) * (1 - k / 5) + 2, yy, (w / 2 + 8) * 2 * (1 - k / 5) - 4, 1, mezclaCol(techo, '#1a1030', .25), .6); }
  if (puerta) { S.rect(-5, -17, 11, 17, '#6a4228'); S.det(3, -9, 2, 2, '#ffd75e'); S.elip(0, -17, 5.5, 3, '#6a4228'); }
  for (const wx of [-w / 2 + 7, w / 2 - 17]) { S.rect(wx, -h + 11, 10, 11, luz ? '#ffd75e' : '#8ac8e8'); S.det(wx + 4, -h + 11, 1, 11, '#6a4228'); S.det(wx, -h + 16, 10, 1, '#6a4228'); S.rect(wx - 1, -h + 22, 12, 2, '#6a4228'); }
  S.dibujar(L, x, base, {});
  if (luz) { L.brillo(x - w / 2 + 12, base - h + 16, 20, '#ffd75e', .35); L.brillo(x + w / 2 - 12, base - h + 16, 20, '#ffd75e', .35); }
}
function columna(L, x, base, h, rota = 0) {
  const S = new Spr(36, h + 24, 18, h + 20); S.rect(-7, -h, 15, h, '#9a92a8'); S.rect(-9, -h, 19, 5, '#b8b0c8'); S.rect(-9, -4, 19, 4, '#7a728a'); for (const dx of [-3, 2]) S.det(dx, -h + 6, 1, h - 12, '#7a728a', .8);
  if (rota) { S.det(-9, -h, 19, rota, '#00000000'); }
  S.dibujar(L, x, base, {});
}
function farol(L, x, y, luz = '#ffb84a', t = 0, glow = 1) { // farolillo colgante
  L.P(x, y - 4, 1, 4, '#2a2230'); L.P(x - 3, y, 7, 2, '#a02828'); L.elipse(x, y + 7, 4, 6, luz); L.elipse(x - 1, y + 5, 2, 3, mezclaCol(luz, '#ffffff', .6)); L.P(x - 3, y + 13, 7, 2, '#a02828'); L.P(x, y + 15, 1, 3, '#a02828');
  if (glow) L.brillo(x, y + 8, 14 + Math.sin(t * 3 + x) * 1.5, luz, .32);
}
function guirnalda(L, x0, x1, y, t, prof = 8, luces = ['#ff6a6a', '#ffd75e', '#6ad0ff', '#9aff8a'], glow = 1) {
  const n = Math.floor((x1 - x0) / 14);
  for (let k = 0; k <= n; k++) { const xx = x0 + k * 14, f = k / n, yy = y + Math.round(Math.sin(f * Math.PI) * prof); L.P(xx, yy - 1, 15, 1, '#2a2230'); farol(L, xx, yy, luces[k % luces.length], t, glow); }
}
function puesto(L, x, base, c1, c2, o = {}) {
  const S = new Spr(76, 76, 38, 70);
  S.rect(-30, -50, 3, 50, '#7a4e2c'); S.rect(28, -50, 3, 50, '#7a4e2c'); S.rect(-30, -22, 61, 6, '#a8743e'); S.rect(-28, -16, 57, 16, '#8a5a38');
  for (let k = 0; k < 10; k++) S.rect(-30 + k * 6, -60, 6, 14 + (k % 2) * 3, k % 2 ? c1 : c2);
  if (o.pez) { S.elip(-14, -30, 8, 4, '#7ab8e8', { brillo: 1 }); S.elip(2, -30, 8, 4, '#e8a8c8', { brillo: 1 }); S.elip(18, -30, 8, 4, '#f0c870', { brillo: 1 }); }
  if (o.frutas) for (let k = 0; k < 6; k++) S.elip(-24 + k * 9, -27, 4, 4, ['#e04a3a', '#f0a030', '#8ac84a'][k % 3], { brillo: 1 });
  if (o.pan) for (let k = 0; k < 4; k++) S.elip(-20 + k * 13, -27, 6, 4, '#d8a058', { brillo: 1 });
  if (o.pociones) for (let k = 0; k < 5; k++) { S.elip(-22 + k * 11, -29, 3.4, 5, ['#8a5ae0', '#e05a8a', '#5ac8e0'][k % 3], { brillo: 1 }); S.rect(-23 + k * 11, -37, 3, 3, '#c8a060'); }
  S.dibujar(L, x, base, {});
}
function hoguera(L, x, y, t, tam = 1) {
  const r = azar(Math.floor(t * 9) * 31 + 7);
  L.brillo(x, y - 12, 56 * tam, '#ff9a3a', .55);
  L.elipse(x, y - 2, 13 * tam, 3.4, '#3a2418'); L.lin ? 0 : 0;
  for (const [dx, a] of [[-9, -.35], [9, .35]]) for (let k = 0; k < 14; k++) L.P(x + dx * tam + a * k * 1.2, y - 4 - k * .3, 3, 3, '#6a4228');
  L.elipse(x, y - 10 * tam, 10 * tam, 12 * tam + r() * 3, '#ff7a2a'); L.elipse(x, y - 8 * tam, 7 * tam, 9 * tam + r() * 3, '#ffb840'); L.elipse(x, y - 6 * tam, 4 * tam, 6 * tam + r() * 2, '#fff0a0');
  for (let k = 0; k < 5; k++) { const f = (t * .9 + k * .21) % 1; L.P(x + Math.sin(k * 3 + t * 2) * 8, y - 14 - f * 36, 1, 1, '#ffd890', 1 - f); }
}
function antorcha(L, x, y, t) { const r = azar(Math.floor(t * 10) + x); L.brillo(x, y - 6, 34, '#ff9a3a', .5); L.P(x - 1, y, 4, 14, '#4a2e1a'); L.P(x - 3, y - 2, 8, 3, '#2a2230'); L.elipse(x + 1, y - 6, 4, 6 + r() * 2, '#ff7a2a'); L.elipse(x + 1, y - 5, 2, 4, '#ffe070'); }
function fuente(L, x, y, t) {
  const S = new Spr(80, 50, 40, 46); S.elip(0, -6, 32, 9, '#9a92a8', { brillo: 1 }); S.elip(0, -8, 27, 6.4, '#6aa8d8', { plano: 1 }); S.rect(-4, -34, 9, 28, '#b8b0c8'); S.elip(0, -34, 11, 3.4, '#9a92a8', { brillo: 1 });
  S.dibujar(L, x, y, {});
  for (let k = 0; k < 10; k++) { const f = (t * 1.3 + k / 10) % 1, dx = Math.sin(k * 2) * 12 * f; L.P(x + dx, y - 36 + f * 26 - Math.sin(f * Math.PI) * 10, 2, 2, '#cfeaff', 1 - f * .3); }
}
function cama(L, x, y, c = '#4a82c8') { const S = new Spr(80, 40, 40, 36); S.rect(-32, -18, 64, 8, '#7a4e2c'); S.rect(-32, -10, 5, 10, '#5a3820'); S.rect(27, -10, 5, 10, '#5a3820'); S.elip(0, -24, 31, 7, '#f4ead8', { brillo: 1 }); S.elip(10, -24, 22, 6, c, { brillo: 1 }); S.elip(-24, -27, 8, 5, '#fff6ea', { brillo: 1 }); S.dibujar(L, x, y, {}); }
function cofre(L, x, base, abierto = 0, t = 0) {
  const S = new Spr(56, 56, 28, 50); S.rect(-14, -16, 28, 16, '#7a4620'); S.rect(-14, -10, 28, 3, '#d8a030');
  if (abierto) { S.rect(-14, -32, 28, 12, '#8a5a2a'); S.det(-12, -17, 24, 2, '#fff2a0'); } else { S.elip(0, -20, 14, 7, '#8a5a2a', { brillo: 1 }); S.rect(-2, -16, 5, 6, '#ffd75e'); }
  S.dibujar(L, x, base, {}); if (abierto) L.brillo(x, base - 22, 30, '#fff2a0', .5);
}
function cartelMadera(L, x, y, s) {
  const { texto, anchoTexto } = A, w = anchoTexto(s) + 10;
  L.P(x - 2, y + 12, 5, 34, '#5a3820'); L.P(x - w / 2, y, w, 15, '#a8743e'); L.P(x - w / 2, y, w, 2, '#d09a58'); L.P(x - w / 2, y + 13, w, 2, '#6a4228'); texto(L, s, x - w / 2 + 5, y + 4, '#2a1810');
}
function nave(L, x, base, t, o = {}) { // el barco del grupo, visto de lado
  const b = Math.round(Math.sin(t * 1.4) * 1.5), S = new Spr(240, 190, 120, 180);
  S.elip(0, -16, 100, 18, '#7a4a28', { brillo: 1 }); S.rect(-98, -34, 196, 8, '#9a6a38'); S.rect(-98, -26, 196, 4, '#5a3820'); S.tri(-100, -30, -112, -52, -88, -30, '#7a4a28'); S.tri(98, -30, 116, -48, 86, -30, '#7a4a28');
  for (let k = 0; k < 9; k++) S.elip(-84 + k * 21, -20, 4, 4, '#3a2418');
  S.rect(-3, -140, 6, 110, '#5a3820'); S.rect(-40, -112, 80, 4, '#5a3820');
  S.tri(-38, -108, -3, -108, -3, -30, '#f4ead8'); S.tri(3, -108, 38, -108, 3, -34, '#e6dac0'); S.det(-30, -92, 12, 12, '#d84a4a'); S.det(-27, -89, 6, 6, '#f4ead8');
  S.tri(0, -142, 24, -134, 0, -126, '#3ac0a0');
  S.dibujar(L, x, base + b, {});
}
function olas(L, y0, y1, t, c1, c2, c3 = null) {
  for (let y = y0; y < y1; y++) { const f = (y - y0) / (y1 - y0); for (let x = 0; x < W; x++) {
    const o = Math.sin(x * .09 + y * .4 + t * 2.0 + Math.sin(y * .7)), cr = o > .9 - f * .06;
    L.P(x, y, 1, 1, cr ? (c3 || c2) : (((y * 2 + x) % 23 < 1 + f * 2 && Math.sin(x * .2 + t) > .3) ? c2 : mezclaCol(c1, '#0a1030', f * .35 + ((y % 2) ? .02 : 0)))); } }
}
function petalos(L, t, n = 40, col = '#ffb8d0') { const r = azar(5); for (let k = 0; k < n; k++) { const x0 = r() * W, v = 8 + r() * 12, ph = r() * 6; const x = (x0 + Math.sin(t * 1.2 + ph) * 14 - t * 6 + W * 9) % W, y = (r() * H + t * v) % H; L.P(x, y, 3, 2, col); L.P(x + 1, y - 1, 2, 1, mezclaCol(col, '#ffffff', .5)); } }
function luciernagas(L, t, n = 22, semilla = 21) { const r = azar(semilla); for (let k = 0; k < n; k++) { const x = (r() * W + Math.sin(t * .6 + k) * 10 + W) % W, y = SUELO - 30 + r() * 100 + Math.sin(t * .9 + k * 2) * 5, a = .5 + .5 * Math.sin(t * 2.5 + k * 3); L.brillo(x, y, 6, '#d8ff7a', .5 * a); L.P(x, y, 2, 2, '#f4ffb0', a); } }
function lluviaD(L, t, n = 140, col = '#bcd4f0') { const r = azar(8); for (let k = 0; k < n; k++) { const x = (r() * W + t * 40) % W, y = (r() * H + t * 260 * (.8 + r() * .5)) % H; L.P(x, y, 1, 4, col, .6); } }
function nieve(L, t, n = 90) { const r = azar(4); for (let k = 0; k < n; k++) { const x = (r() * W + t * 25 * (1 + r()) + Math.sin(t + k) * 6 + W) % W, y = (r() * H + t * 18 * (1 + r())) % H; L.P(x, y, 2, 2, '#ffffff', .9); } }
function cenizas(L, t, n = 60) { const r = azar(7); for (let k = 0; k < n; k++) { const x = (r() * W + Math.sin(t + k) * 8 + W) % W, y = H - ((r() * H + t * 20 * (1 + r())) % H); L.P(x, y, 1, 2, '#ff8a4a', .7); } }
function gaviotas(L, t, n = 3) { for (let k = 0; k < n; k++) { const x = ((t * (12 + k * 5) + k * 140) % (W + 40)) - 20, y = 24 + k * 18 + Math.sin(t * 1.4 + k) * 5, a = Math.sin(t * 6 + k) > 0 ? 2 : -2; L.P(x - 6, y - a, 6, 2, '#ffffff'); L.P(x, y - a, 6, 2, '#ffffff'); L.P(x - 1, y, 3, 3, '#e8e8f0'); } }

// ── suelos ────────────────────────────────────────────────────────────────────────────────
function suelo(L, tipo) {
  const P = { hierba: ['#7cc450', '#5aa040', '#9ad868', '#4a8a38'], camino: ['#cdb080', '#a98c5c', '#e6cf9c', '#8a7048'], piedra: ['#7a7488', '#605a70', '#968fa4', '#4a4458'], madera: ['#a8744a', '#865836', '#c48c5c', '#6a4228'],
    noche: ['#2f5a44', '#244838', '#3e7258', '#183828'], nieve: ['#e8f0fa', '#c4d4ea', '#ffffff', '#a8bcd8'], oscuro: ['#2c2236', '#201828', '#3c3048', '#161020'], cueva: ['#44445a', '#34344a', '#5a5a72', '#262638'], adoquin: ['#7a6a68', '#5e5050', '#968482', '#463a3a'], arena: ['#e6cc92', '#cdb074', '#f4e2b0', '#b0955a'] }[tipo] || ['#7cc450', '#5aa040', '#9ad868', '#4a8a38'];
  const r = azar(11);
  for (let y = SUELO; y < H; y++) { const f = (y - SUELO) / (H - SUELO); for (let x = 0; x < W; x++) L.P(x, y, 1, 1, f > BAYER[(y % 4) * 4 + (x % 4)] * .9 ? P[1] : P[0]); }
  if (tipo === 'adoquin' || tipo === 'piedra' || tipo === 'cueva') {
    for (let y = SUELO + 4, fila = 0; y < H; y += 10 + fila * 2, fila++) { L.P(0, y, W, 1, P[3], .55); for (let x = (fila % 2) * 12; x < W; x += 24 + fila * 3) L.P(x, y, 1, 10 + fila * 2, P[3], .45); }
  } else if (tipo === 'madera') {
    for (let y = SUELO + 6; y < H; y += 14) L.P(0, y, W, 1, P[3], .8); for (let y = SUELO; y < H; y += 14) for (let x = ((y / 14) % 2) * 30; x < W; x += 60) L.P(x, y, 1, 14, P[3], .6);
  } else {
    for (let k = 0; k < 420; k++) { const x = Math.floor(r() * W), y = SUELO + 2 + Math.floor(Math.pow(r(), .8) * (H - SUELO - 2)), s = 1 + Math.floor(y / 60); if (tipo === 'hierba' || tipo === 'noche') { L.P(x, y, 1, 2 + s, P[2]); L.P(x + 1, y + 1, 1, 2 + s, P[3]); } else L.P(x, y, 2 + s, 1, r() > .5 ? P[2] : P[3]); }
  }
  L.P(0, SUELO, W, 1, P[2]); L.P(0, SUELO + 1, W, 1, P[2], .5);
}
function flores(L, y0, y1, semilla, cols, n) { const r = azar(semilla); for (let k = 0; k < n; k++) { const x = Math.floor(r() * W), y = y0 + Math.floor(Math.pow(r(), .85) * (y1 - y0)), c = cols[Math.floor(r() * cols.length)], s = 1 + Math.floor(y / 90); L.P(x, y, 1, 2 + s, '#3a8a3a'); L.P(x - 1, y - 1, 3 + s - 1, 2, c); L.P(x, y - 2, 1, 1, '#fff2a0'); } }
function camino(L, tipo = 'camino') {
  for (let y = SUELO; y < H; y++) { const f = (y - SUELO) / (H - SUELO), w = 40 + f * 170, c = 192 + Math.sin(f * 3) * 30 * (1 - f * .4);
    for (let x = Math.round(c - w / 2); x < c + w / 2; x++) { const borde = Math.abs(x - c) > w / 2 - 3; L.P(x, y, 1, 1, borde ? '#a98c5c' : ((x * 7 + y * 13) % 11 === 0 ? '#e6cf9c' : (f > BAYER[(y % 4) * 4 + (x % 4)] * .8 ? '#bfa070' : '#cdb080'))); } }
}

// ── fondos ────────────────────────────────────────────────────────────────────────────────
function paisajeBase(L, o) {
  cielo(L, o.cielo, 0, SUELO + 4);
  if (o.estrellas) estrellas(L, o.estrellas, 80);
  if (o.astro) astro(L, ...o.astro);
  if (o.lejos) cordillera(L, SUELO - 2, o.lejos[1], o.lejos[0], 3, { bruma: o.bruma, pico: o.pico });
  if (o.medio) cordillera(L, SUELO + 2, o.medio[1], o.medio[0], 5, { bruma: o.bruma });
  if (o.bosque) { const r = azar(9); for (let x = -10; x < W + 10; x += 9 + Math.floor(r() * 7)) pino(L, x, SUELO + 6 + Math.floor(r() * 3), 26 + Math.floor(r() * 14), o.bosque, x); }
}
const FONDOS = {};
const C = (nombre, f, anim, tono) => { FONDOS[nombre] = { f, anim, tono }; };
const CIELO_DIA = ['#3c92e8', '#78c0ff', '#b8e4ff', '#e4f6ff'], NUBES = (L, t) => { for (const [bx, by, s, v] of [[30, 18, 1.2, 1.4], [150, 38, 1, 1], [290, 14, 1.4, 1.8], [350, 52, .8, .7]]) nube(L, ((bx + t * v) % (W + 80)) - 40, by, s); };
C('alba', L => { paisajeBase(L, { cielo: ['#2a2a6a', '#8a4a96', '#e86a82', '#ffa870', '#ffe0a0'], astro: [290, 112, 17, '#fff0b0', '#ffd890'], lejos: ['#7a5a98', 46], medio: ['#4e7a62', 28], bosque: '#2a6a42', bruma: '#ffb0a0' }); suelo(L, 'hierba'); flores(L, 130, 214, 3, ['#ff7aa8', '#ffd75e', '#ffffff'], 70); roble(L, 36, 150, 86, '#4a9a50', 3); arbusto(L, 330, 204, 38); }, (L, t) => { nube(L, ((60 + t * 1.2) % 460) - 40, 36, 1.2, '#ffd0c0', '#d890a0'); nube(L, ((250 + t * 1.8) % 460) - 40, 58, 1, '#ffd0c0', '#d890a0'); luciernagas(L, t, 10); });
C('dia', L => { paisajeBase(L, { cielo: CIELO_DIA, lejos: ['#8fb4d8', 56], medio: ['#5aa066', 30], bosque: '#2f8a4a', bruma: '#d0e4f8' }); suelo(L, 'hierba'); flores(L, 130, 214, 6, ['#ff7aa8', '#ffd75e', '#ffffff', '#b08aff'], 80); roble(L, 24, 148, 88, '#4aa850', 2); roble(L, 362, 150, 96, '#4aa850', 4); arbusto(L, 300, 200, 34); }, (L, t) => NUBES(L, t));
C('camino', L => { paisajeBase(L, { cielo: CIELO_DIA, lejos: ['#8fb4d8', 56], medio: ['#5aa066', 30], bosque: '#2f8a4a', bruma: '#d0e4f8' }); suelo(L, 'hierba'); camino(L); flores(L, 130, 214, 8, ['#ff7aa8', '#ffd75e', '#ffffff'], 60); roble(L, 34, 146, 84, '#4aa850', 2); roble(L, 356, 146, 92, '#4aa850', 6); roca(L, 118, 190, 16); }, (L, t) => NUBES(L, t));
C('pradera', L => { paisajeBase(L, { cielo: ['#52a8f0', '#92d0ff', '#d4f0ff', '#f6fcff'], lejos: ['#9ac8b0', 40], medio: ['#6ab870', 22], bruma: '#e0f0f8' }); suelo(L, 'hierba'); flores(L, 128, 214, 9, ['#ff7aa8', '#ffd75e', '#ffffff', '#b08aff', '#ff9a5a', '#7ad0ff'], 360); }, (L, t) => { NUBES(L, t * .7); for (let k = 0; k < 5; k++) { const bx = (k * 83 + t * 8 + Math.sin(t + k) * 12) % W; require('./personajes').mariposa(L, bx, 150 + Math.sin(t * .7 + k * 2) * 16 + k * 8, t + k, ['#ff9ad0', '#ffd75e', '#9ad8ff'][k % 3]); } });
C('rio', L => { paisajeBase(L, { cielo: CIELO_DIA, lejos: ['#8fb4d8', 50], medio: ['#5aa066', 28], bosque: '#2f8a4a', bruma: '#d0e4f8' }); suelo(L, 'hierba'); L.P(0, 148, W, 38, '#3a8ad0'); for (let y = 148; y < 186; y++) for (let x = 0; x < W; x++) if (BAYER[(y % 4) * 4 + (x % 4)] < (y - 148) / 38 * .5) L.P(x, y, 1, 1, '#2a6ab0'); L.P(0, 147, W, 2, '#bfe8a0'); L.P(0, 186, W, 2, '#8a6a4a'); for (let x = 0; x < W; x += 18) L.P(x, 186, 11, 3, '#7a5a3a'); roble(L, 40, 140, 82, '#4aa850', 3); roble(L, 340, 140, 74, '#4aa850', 7); }, (L, t) => { NUBES(L, t); for (let y = 150; y < 185; y += 2) for (let x = 0; x < W; x++) if (Math.sin(x * .13 + y * .9 + t * 2.2) > .93) L.P(x, y, 3, 1, '#c8ecff', .8); });
C('montana', L => { cielo(L, ['#6a98d0', '#a8c8ec', '#e4f0ff'], 0, SUELO + 4); for (const [cx, h, c, b] of [[70, 100, '#8a9ab8', 120], [200, 118, '#7a8aa8', 120], [330, 92, '#9aaac8', 120]]) { for (let k = 0; k < h; k++) { const hw = k * .95; L.P(cx - hw, b - h + k, hw * 2, 1, k > h * .62 ? mezclaCol(c, '#2a2a48', .15) : c); if (k < h * .32) L.P(cx - hw, b - h + k, hw * 2, 1, '#ffffff'); if (k < h * .32) L.P(cx + hw * .1, b - h + k, hw * .9, 1, '#d4e0f4'); } } cordillera(L, SUELO + 4, 30, '#6e7a96', 12, { bruma: '#c8d8f0' }); suelo(L, 'piedra'); for (const [x, y, w] of [[40, 190, 22], [120, 176, 14], [320, 188, 26], [250, 200, 18]]) roca(L, x, y, w, '#8a8aa0'); for (let k = 0; k < 8; k++) pino(L, 20 + k * 52, SUELO + 6, 40, '#2a6a58', k); for (let x = 0; x < W; x += 3) L.P(x, SUELO, 3, 4, '#f4f8ff'); }, (L, t) => { nieve(L, t); });
C('noche', L => { paisajeBase(L, { cielo: ['#080c2a', '#141a4c', '#2a3070', '#44468a'], estrellas: 110, astro: [320, 38, 14, '#f8f4d0', '#c8d0ff'], lejos: ['#1c2a58', 40], medio: ['#142a3e', 26], bosque: '#12402e', bruma: '#2a3a6a' }); suelo(L, 'noche'); pino(L, 30, 152, 108, '#14442e', 1); pino(L, 358, 150, 120, '#14442e', 2); }, (L, t) => { luciernagas(L, t, 24); });
C('ruinas', L => { cielo(L, ['#2a2050', '#6a3a78', '#c8607a', '#f0a070'], 0, SUELO + 4); astro(L, 300, 96, 14, '#ffe0b0', '#ffb890'); cordillera(L, SUELO, 50, '#3a2a58', 15, { bruma: '#8a5a8a' }); suelo(L, 'piedra'); columna(L, 80, 140, 80); columna(L, 130, 136, 46); columna(L, 300, 140, 90); columna(L, 346, 134, 40); L.P(76, 52, 62, 9, '#a8a0b8'); L.P(78, 61, 58, 3, '#7a728a'); roca(L, 210, 188, 28, '#7a7488'); roca(L, 40, 200, 20, '#7a7488'); arbusto(L, 180, 150, 22, '#3a5a46'); }, (L, t) => { for (let k = 0; k < 6; k++) { const x = (k * 70 + t * 5) % W; L.elipse(x, 150 + k * 6, 40, 6, '#c8a0c8', .06); } });
C('plaza', L => { cielo(L, ['#080c2a', '#141a4c', '#2a3070'], 0, 90); estrellas(L, 70, 60); astro(L, 330, 30, 11, '#f8f4d0', '#c8d0ff'); L.P(0, 90, W, 40, '#14183a'); let x = 6; for (const [w, h, c] of [[56, 70, '#b04030'], [48, 86, '#c8603a'], [60, 66, '#8a5a3a'], [52, 80, '#a04030'], [58, 72, '#c8603a'], [50, 84, '#8a5a3a'], [56, 68, '#b04030']]) { casa(L, x + w / 2, SUELO + 2, w, h, { techo: c, pared: '#dcc89a', luz: true }); x += w + 4; } suelo(L, 'adoquin'); }, (L, t) => { guirnalda(L, 0, W, 24, t, 10); });
C('mercado', L => { paisajeBase(L, { cielo: CIELO_DIA, lejos: ['#8fb4d8', 40], bruma: '#d0e4f8' }); casa(L, 50, SUELO + 2, 90, 80, { techo: '#c4503a' }); casa(L, 340, SUELO + 2, 100, 90, { techo: '#3a7aa8' }); suelo(L, 'adoquin'); puesto(L, 128, 150, '#d04a4a', '#f4f0e0', { pez: 1 }); puesto(L, 258, 150, '#3a8ad0', '#f4f0e0', { frutas: 1 }); puesto(L, 190, 162, '#e0a030', '#f4f0e0', { pan: 1 }); }, (L, t) => { NUBES(L, t); guirnalda(L, 0, W, 10, t, 8, undefined, 0); });
C('posada', L => { L.P(0, 0, W, H, '#6a4430'); for (let x = 0; x < W; x += 18) { L.P(x, 0, 1, 130, '#4a2e1e'); L.P(x + 1, 0, 1, 130, '#7a5238', .6); } for (let y = 20; y < 130; y += 26) L.P(0, y, W, 1, '#4a2e1e', .6); L.P(0, 126, W, H - 126, '#8a5a38'); for (let y = 130; y < H; y += 14) L.P(0, y, W, 1, '#5a3820'); for (let x = 0; x < W; x += 52) L.P(x, 126, 1, H - 126, '#5a3820', .6); L.P(0, 124, W, 4, '#3a2418'); L.P(0, 128, W, 1, '#c08a52', .6);
  L.P(260, 26, 90, 70, '#2a1a10'); L.P(264, 30, 82, 62, '#14204a'); L.P(303, 30, 4, 62, '#2a1a10'); L.P(264, 59, 82, 4, '#2a1a10'); L.P(258, 94, 94, 6, '#4a2e1e');
  L.P(24, 40, 54, 38, '#3a2418'); L.P(28, 44, 46, 30, '#e8d8b0'); L.P(34, 52, 20, 2, '#a89868'); L.P(34, 60, 30, 2, '#a89868'); L.P(150, 14, 3, 20, '#2a1a10'); }, (L, t, o = {}) => { const dia = o.dia; L.P(264, 30, 82, 62, dia ? '#90ccf0' : '#14204a'); if (!dia) { const r = azar(8); for (let k = 0; k < 70; k++) L.P(264 + r() * 80, 30 + ((r() * 62 + t * 90) % 62), 1, 5, '#a8c8e8', .65); L.P(303, 30, 4, 62, '#2a1a10'); L.P(264, 59, 82, 4, '#2a1a10'); } else { L.P(272, 36, 22, 8, '#ffffff', .9); L.P(303, 30, 4, 62, '#2a1a10'); L.P(264, 59, 82, 4, '#2a1a10'); } L.brillo(152, 48, 70, '#ffd75e', dia ? .15 : .5); L.P(144, 34, 18, 14, '#ffd75e'); L.P(148, 34, 10, 14, '#fff2a0'); });
C('cuarto', L => { FONDOS.posada.f(L); }, (L, t) => FONDOS.posada.anim(L, t, { dia: 1 }));
C('festival', L => { FONDOS.plaza.f(L); }, (L, t) => { guirnalda(L, 0, W, 20, t, 10); guirnalda(L, 0, W, 40, t, 14, ['#ffd75e', '#ff6a6a', '#9aff8a', '#6ad0ff']); const r = azar(Math.floor(t / 2.4) * 7 + 1); for (let k = 0; k < 3; k++) { const cx = 60 + r() * 270, cy = 24 + r() * 40, f = ((t + k * .8) % 2.4) / 2.4; if (f < .85) for (let a = 0; a < 22; a++) { const an = a / 22 * Math.PI * 2, rr = f * 34; L.P(cx + Math.cos(an) * rr, cy + Math.sin(an) * rr + f * f * 18, 2, 2, ['#ff6a6a', '#ffd75e', '#6ad0ff', '#c08aff'][(k + a) % 4], 1 - f); } } });
C('oscuro', L => { cielo(L, ['#120a22', '#2e1440', '#5a2040', '#8a3040'], 0, SUELO + 4); astro(L, 190, 54, 20, '#a82020', '#ff6a4a'); cordillera(L, SUELO, 60, '#1a1028', 16, { bruma: '#4a2040' }); suelo(L, 'oscuro'); muerto(L, 40, 150, 120); muerto(L, 110, 144, 80); muerto(L, 300, 150, 130); muerto(L, 360, 144, 90); }, (L, t) => { const r = azar(33); for (let k = 0; k < 9; k++) { const x = 20 + r() * 340, y = 100 + r() * 26; if (Math.sin(t * .8 + k * 2.1) > .2) { L.P(x, y, 4, 2, '#ff3a3a'); L.P(x + 8, y, 4, 2, '#ff3a3a'); L.brillo(x + 6, y + 1, 7, '#ff3a3a', .3); } } for (let k = 0; k < 5; k++) L.elipse(((k * 90 + t * 6) % (W + 120)) - 60, 176 + k * 6, 70, 8, '#6a3a6a', .09); });
C('batalla', L => { cielo(L, ['#2a1a50', '#6a2a68', '#c85a6a', '#f09a6a'], 0, SUELO + 4); astro(L, 300, 100, 20, '#ffe0a0', '#ffb070'); cordillera(L, SUELO, 50, '#4a2a5a', 17, { bruma: '#a05a80' }); suelo(L, 'oscuro'); for (let y = SUELO + 10; y < H; y += 12 + (y - SUELO) / 14) L.P(0, y, W, 1, '#4a3a5a', .6); }, (L, t) => cenizas(L, t, 26));
C('mazmorra', L => { L.P(0, 0, W, H, '#20202e'); for (let y = 0; y < SUELO; y += 14) for (let x = (y / 14 % 2) * 14; x < W; x += 28) { L.P(x, y, 27, 13, '#303046'); L.P(x, y, 27, 1, '#46465e'); L.P(x, y + 12, 27, 1, '#161622'); L.P(x + 26, y, 1, 13, '#161622'); } L.P(0, 0, W, 18, '#12121c'); for (let k = 0; k < 9; k++) { const x = 20 + k * 44; L.P(x, 18, 4, 8 + (k * 7) % 14, '#12121c'); } suelo(L, 'cueva'); }, (L, t) => { for (const x of [60, 190, 330]) antorcha(L, x, 62, t); });
C('jefe', L => { cielo(L, ['#0c0618', '#2c0a28', '#6a1030', '#a02838'], 0, SUELO + 4); cordillera(L, SUELO, 70, '#1a0818', 18, { bruma: '#5a1830' }); suelo(L, 'oscuro'); for (let k = 0; k < 9; k++) { const x = 10 + k * 44; L.linea(x, SUELO + 6, x + 20, H, '#e04a2a', .5); } }, (L, t) => cenizas(L, t, 90));
C('victoria', L => { cielo(L, ['#ff8ab8', '#ffb890', '#ffe0a0', '#fff6c8'], 0, SUELO + 4); astro(L, 192, 112, 24, '#fffbd8', '#fff0a0'); cordillera(L, SUELO, 40, '#e08a9a', 19, { bruma: '#fff0c0' }); suelo(L, 'hierba'); flores(L, 130, 214, 5, ['#ffffff', '#ffd75e', '#ff9ac0'], 120); }, (L, t) => { for (let a = 0; a < 18; a++) { const an = a / 18 * Math.PI * 2 + t * .08; L.linea(192, 112, 192 + Math.cos(an) * 260, 112 + Math.sin(an) * 260, '#fff6c0', .05); } petalos(L, t, 60); });
C('puerto', L => { cielo(L, ['#c8506a', '#ee8a6a', '#ffc080', '#ffe6a8'], 0, 100); astro(L, 100, 96, 18, '#fff2c0', '#ffd890'); L.P(0, 100, W, 30, '#3a5a90'); suelo(L, 'madera'); for (let x = 0; x < W; x += 48) { L.P(x, SUELO + 4, 5, 90, '#5a3820', .4); } for (const [x, y] of [[40, 196], [64, 204], [340, 198]]) { L.P(x, y, 26, 20, '#a8743e'); L.P(x, y, 26, 2, '#d09a58'); L.P(x + 11, y, 4, 20, '#6a4228'); L.P(x, y + 18, 26, 2, '#6a4228'); } }, (L, t) => { olas(L, 100, 126, t, '#3a6aa0', '#8ac0e8'); nave(L, 310, 144, t); gaviotas(L, t, 3); });
C('mar', L => { cielo(L, ['#3c92e8', '#78c0ff', '#b8e4ff', '#e4f6ff'], 0, 110); }, (L, t) => { NUBES(L, t * 2); olas(L, 110, 160, t, '#2a78c0', '#9ad4ff'); gaviotas(L, t, 4); FONDOS.mar.cub(L, t); });
C('atardecer', L => { cielo(L, ['#4a2a7a', '#d8505a', '#ff9a58', '#ffd890', '#fff0b8'], 0, 110); astro(L, 200, 108, 22, '#fff2b0', '#ffc070'); }, (L, t) => { olas(L, 110, 160, t, '#5a3a8a', '#ffb070', '#ffd890'); for (let k = 0; k < 24; k++) L.P(176 + Math.sin(t * 3 + k) * 4, 112 + k * 2, 48 - k * 1.5, 1, '#ffd890', .35); gaviotas(L, t, 2); FONDOS.mar.cub(L, t); });
C('nochemar', L => { cielo(L, ['#050824', '#0e1448', '#222a68'], 0, 110); estrellas(L, 130, 108, 5); astro(L, 70, 36, 12, '#f8f4d0', '#c8d0ff'); }, (L, t) => { olas(L, 110, 160, t, '#0c1a48', '#4a6ab0', '#9ab4f0'); for (let k = 0; k < 14; k++) L.P(52 + Math.sin(t * 2 + k) * 6, 112 + k * 3, 36 - k * 1.5, 1, '#d8e0ff', .3); FONDOS.mar.cub(L, t); });
// cubierta del barco (suelo de madera y borda) y mástil, para las escenas de mar
FONDOS.mar.cub = (L, t) => {
  L.P(0, 150, W, 66, '#9a6a3c'); for (let y = 154; y < H; y += 9) L.P(0, y, W, 1, '#6a4228'); for (let x = 0; x < W; x += 54) L.P(x + ((Math.floor(x / 54)) % 2) * 20, 150, 1, 66, '#6a4228', .6);
  L.P(0, 150, W, 3, '#d0a060'); L.P(0, 142, W, 8, '#7a4e2c'); L.P(0, 142, W, 2, '#a8743e'); for (let x = 4; x < W; x += 24) { L.P(x, 118, 5, 26, '#6a4228'); L.P(x, 118, 5, 2, '#a8743e'); } L.P(0, 118, W, 4, '#8a5a38');
  for (let k = 0; k < 6; k++) { const x = 20 + k * 70; L.P(x, 122, 40, 1, '#c8c0b0', .5); }
};
const cache = {};
function dibujar(L, nombre, t, extra = {}) {
  const F = FONDOS[nombre] || FONDOS.dia;
  if (!cache[nombre]) { const C0 = new Lienzo(); F.f(C0); cache[nombre] = C0; }
  L.copiar(cache[nombre]);
  if (F.anim) F.anim(L, t, extra);
}

module.exports = { dibujar, FONDOS, SUELO, pino, roble, arbusto, roca, casa, columna, farol, guirnalda, puesto, hoguera, antorcha, fuente, cama, cofre, cartelMadera, nave, olas, petalos, luciernagas, lluviaD, nieve, cenizas, gaviotas, nube };
