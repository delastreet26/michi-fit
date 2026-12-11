#!/usr/bin/env node
// «Pip's Great Adventure» sobre los planos de la charca (192×108): Pip, el agua y los fondos son los del primer vídeo;
// la aventura (compañeros, bocadillos, botella, pato, pez dorado, mapa) se dibuja encima.
//   node generar.js                 → salida/video/aventura.mp4
//   node generar.js clip 600 660    → clip de prueba (segundos de vídeo)
//   node generar.js png out.png 120 → un fotograma
'use strict';
const fs = require('fs'), path = require('path');
const { spawn, execFileSync } = require('child_process');
const R = require('../escena'), PJ = require('./companeros'), A = require('./arte'), UI = require('./ui'), MAPA = require('./mapa');
const { texto, anchoTexto } = R;
R.CFG.firma = "PIP'S ADVENTURE";
const W = R.W, H = R.H, FPS = 15;
const RAIZ = path.join(__dirname, '..', '..');
const MAPT = JSON.parse(fs.readFileSync(path.join(RAIZ, 'aventura', 'mapa-tiempos.json'), 'utf8'));
const CAN = MAPT.canciones, TOTAL = MAPT.duracion;
const MP3 = path.join(RAIZ, 'musica', 'salida', 'aventura', 'la-gran-aventura.mp3');
const CAP = { 1: ['CHAPTER I', 'A QUIET POND'], 4: ['CHAPTER II', 'THE ROAD'], 9: ['CHAPTER III', 'A STRANGER'], 12: ['CHAPTER IV', 'THE VILLAGE'], 16: ['CHAPTER V', 'INTO THE DARK'], 21: ['CHAPTER VI', 'SET SAIL'] };
const MAPA_DUR = 8;
require('./aguas'); require('./escenas2'); const CAMPO = require('./campo'), POSADA = require('./posada');
// quién duerme en cada momento (ciclos lentos: se duermen, a ratos se despiertan de golpe)
const CICLO = { pip: [.071, .043, 1.0, -.2], bruno: [.05, .083, 2.3, .7], luna: [.062, .037, 4.1, .1], mochi: [.044, .09, 5.5, .3] };
const dormido = (q, t, prog) => { const [a, b, p, bias] = CICLO[q]; return Math.sin(t * a * 6.283 + p) + .6 * Math.sin(t * b * 6.283 + p * 2.3) + bias + (prog - .3) * 1.6 > 0; };
const ESC_DE = { 1: 'luciernagas', 2: 'sakura', 3: 'lluvia', 4: 'pradera', 5: 'estanque', 6: 'sakura', 7: 'montana', 8: 'bosqueCampo', 9: 'ruinas', 10: 'pradera', 11: 'bosqueCampo', 12: 'plazaNoche', 13: 'plazaNoche', 14: 'posada', 15: 'farolillos', 16: 'bosqueOscuro', 17: 'neon', 18: 'cueva', 19: 'volcan', 20: 'sakura', 21: 'mar', 22: 'mar', 23: 'marAtardecer', 24: 'marNoche' };
CAN.forEach(c => { c.escena = ESC_DE[c.n]; });

// ── frases por canción (quién, texto) ───────────────────────────────────────────────
const FRASES = {
  1: [['pip', 'ANOTHER QUIET MORNING...'], ['pip', 'A BOTTLE?! A MAP INSIDE!'], ["pip", "A GOLDEN FISH?! LET'S GO!"]],
  2: [['pip', 'GOOD MORNING, VILLAGE!'], ['pato', 'QUACK. NICE HAT.']],
  3: [['pip', 'ROD. MAP. ONE SANDWICH.'], ['pip', 'READY FOR ADVENTURE!']],
  4: [['pip', "WORLD'S END: 9999 KM?!"], ['pip', '...IS THAT A TYPO?']],
  5: [['pip', 'JUST A TINY NAP...']],
  6: [['pip', 'THIS RIVER FEELS LUCKY.'], ['pip', 'A BOOT... AGAIN?']],
  7: [['pip', 'WHOA! MY HAT!'], ['pip', 'I CAN SEE THE WORLD!']],
  8: [['pip', 'I WISH FOR A BIGGER FISH.']],
  9: [['mochi', 'I AM MOCHI, CHEESE KNIGHT!'], ['mochi', 'IS THAT A TREASURE MAP?'], ['pip', "IT'S JUST A MAP. I SWEAR."]],
  10: [['bruno', 'FREE PIE? I AM IN.'], ['luna', 'I DROP FROM TREES. SORRY.'], ['mochi', 'FOR CHEESE AND GLORY!']],
  11: [['bruno', 'IS THIS FISH YOURS?'], ['luna', 'I MADE STEW. EAT.'], ['pip', 'THAT WAS MY DINNER...']],
  12: [['pip', 'THE FOUNTAIN HAS FISH?'], ['pato', 'QUACK. NO.']],
  13: [['bruno', 'THAT PIE IS HUGE.'], ['mochi', 'CAREFUL WITH MY SWORD!'], ['luna', 'RAINBOW TROUT, PLEASE.']],
  14: [['bruno', 'ZZZ... ZZZ...'], ['pip', 'BRUNO, SNORE QUIETER?'], ['luna', 'SLEEP, PIP.']],
  15: [['pip', "I CAN'T DANCE!"], ['luna', 'NOBODY CAN. JUST HOP.']],
  16: [['luna', "SOMETHING'S WATCHING."], ['pip', 'PLEASE BE A FISH...']],
  17: [['mochi', 'FOR THE CHEESE ORDER!'], ['pip', 'I HOOKED A BOOT?!'], ['bruno', '999 DAMAGE!']],
  18: [['luna', 'WATCH YOUR STEP.'], ['pip', 'THE CAVE FISH GLOWS!']],
  19: [['pip', "IT'S HUGE... IS IT BITING?"], ['mochi', 'HOLD THE LINE, PIP!']],
  20: [['pip', 'WE DID IT!'], ['bruno', 'CAN WE EAT NOW?']],
  21: [['luna', 'LEFT, RIGHT, LEFT...'], ['pip', 'WAIT FOR ME!'], ['mochi', 'A FIN! TO ARMS!'], ['bruno', 'DO SEAGULLS LIKE PIE?'], ['luna', 'IT IS JUST A SHARK.']],
  22: [['pip', 'FISHING FROM A SHIP!'], ['pip', 'OOPS. THAT WAS A GULL.'], ['bruno', 'A SEAL! HE WANTS PIE.'], ['luna', 'ORCAS! NICE ONES. PROBABLY.'], ['mochi', 'WHO LEFT A TIRE HERE?!']],
  23: [['pip', 'THE ONE THAT GOT AWAY...'], ['mochi', 'LOOK. THE ISLAND GLOWS.'], ['luna', 'A DOLPHIN! MAKE A WISH.'], ['bruno', 'I WISH FOR MORE PIE.']],
  24: [['pip', 'I MISS THE POND.'], ['pez', '* WINK *']],
};
const POSE = { 11: { bruno: 'eat' }, 13: { bruno: 'eat' }, 14: { bruno: 'sleep', mochi: 'sleep', luna: 'sleep' }, 15: { pip: 'cheer', mochi: 'cheer', bruno: 'cheer', luna: 'cheer' }, 17: { mochi: 'attack' }, 20: { mochi: 'cheer', bruno: 'cheer', luna: 'cheer' }, 24: { bruno: 'sleep', mochi: 'sleep' } };

// ── sucesos de la charca (como en el primer vídeo) ──────────────────────────────────
let sem = 11; const azar = () => { sem = (sem * 1664525 + 1013904223) >>> 0; return sem / 4294967296; };
const PESOS = [['naranja', 28], ['azul', 24], ['plata', 22], ['rosa', 14], ['koi', 4]];
const tipoCaptura = (n) => { if (n > 0 && azar() < .25) return ['bota', 'lata', 'rueda'][Math.floor(azar() * 3)]; let r = azar() * 92; for (const [tp, w] of PESOS) if ((r -= w) < 0) return tp; return 'naranja'; };
const NOCHE = new Set(['farolillos', 'neon', 'luciernagas', 'campamento', 'bosque', 'marNoche']);
const EXD = [['barco', 25], ['mosca', 25], ['sueno', 20], ['globo', 15]], EXN = [['estrella', 28], ['barco', 20], ['mosca', 15], ['sueno', 25]];
const elegir = tb => { let r = azar() * tb.reduce((a, p) => a + p[1], 0); for (const [x, w] of tb) if ((r -= w) < 0) return x; return tb[0][0]; };
const capturas = [], eventos = [];
CAN.forEach(c => {
  const len = c.fin - c.inicio;
  for (const tc of [c.inicio + 10, c.inicio + len * .55]) capturas.push({ t: tc, tipo: tipoCaptura(capturas.length) });
  for (const f of [.25, .8]) { const te = c.inicio + len * f, tipo = elegir(NOCHE.has(c.escena) ? EXN : EXD); if (te + (R.DUR[tipo] || 10) < c.fin - 2) eventos.push({ t: te, tipo }); }
});
// la bota de la canción 6 y la de la batalla son parte del guion
const fuerza = (n, tipo, f) => { const c = CAN[n - 1], t = c.inicio + (c.fin - c.inicio) * f; capturas.push({ t, tipo }); };
fuerza(6, 'bota', .62); fuerza(17, 'bota', .5); fuerza(13, 'bota', .4);
capturas.sort((a, b) => a.t - b.t);

function estado(t) {
  let i = CAN.findIndex(c => t < c.fin); if (i < 0) i = CAN.length - 1;
  const c = CAN[i];
  const hechas = capturas.filter(x => x.t <= t), peces = hechas.filter(x => R.PIEZAS[x.tipo].pez), ult = hechas[hechas.length - 1];
  const activos = {}; for (const e of eventos) if (e.t <= t && t - e.t <= (R.DUR[e.tipo] || 10)) activos[e.tipo] = t - e.t;
  const est = { escena: c.escena, titulo: c.titulo.replace(/^[IVX]+\. /, ''), tCancion: t - c.inicio, tono: 0,
    peces: peces.length, ultimoPez: peces.length ? peces[peces.length - 1].tipo : null, penultimoPez: peces.length > 1 ? peces[peces.length - 2].tipo : null,
    basura: hechas.filter(x => !R.PIEZAS[x.tipo].pez && t - x.t > 2.4).map(x => x.tipo).slice(-6), captura: ult ? { tipo: ult.tipo, t: t - ult.t } : null, eventos: activos };
  for (let k = 1; k < CAN.length; k++) { const b = CAN[k].inicio, a = CAN[k - 1].escena, n = CAN[k].escena; if (a !== n && Math.abs(t - b) < 1) { est.escena = a; est.mezcla = { escena: n, f: (t - (b - 1)) / 2 }; } }
  return { est, c, i };
}

// ── elementos de la aventura ─────────────────────────────────────────────────────────
const T = new A.Lienzo();
function compa(L, fn, x, y, o = {}) { fn(L, x, y, o); }
function globo(L, ax, ay, s, tl, dur) {
  const n = Math.min(s.length, Math.floor(tl * 22)), w = anchoTexto(s) + 8, h = 13, a = Math.min(1, tl / .25, (dur - tl) / .3);
  const x = Math.round(Math.max(3, Math.min(W - w - 3, ax - w / 2))), y = Math.round(ay - h - 5);
  L.P(x + 1, y + 1, w, h, '#000014', .25 * a); L.P(x, y, w, h, '#fff8ec', .97 * a); L.P(x + 1, y - 1, w - 2, 1, '#fff8ec', .97 * a); L.P(x + 1, y + h, w - 2, 1, '#fff8ec', .97 * a);
  const tx = Math.max(x + 4, Math.min(x + w - 7, Math.round(ax))); for (let k = 0; k < 3; k++) L.P(tx + k, y + h + 1 + k, 4 - k * 2, 1, '#fff8ec', .97 * a);
  texto(L, s.slice(0, n), x + 4, y + 3, '#3a2a3a', null, a);
}
function botella(L, x, y, t) { y += Math.round(Math.sin(t * 2.2)); L.P(x, y - 1, 5, 2, '#bfe8d8', .5); L.P(x, y - 7, 5, 7, '#7ad0a8'); L.P(x + 1, y - 6, 1, 4, '#d8fff0'); L.P(x + 1, y - 10, 3, 3, '#7ad0a8'); L.P(x + 1, y - 12, 3, 2, '#c8a060'); L.P(x + 1, y - 5, 3, 3, '#f4ead8'); }
function pezDorado(L, x, y, t, guino) {
  L.brillo ? 0 : 0;
  for (let k = 0; k < 3; k++) L.P(x - 12 + k * 2, y - 6 + k, 24 - k * 4, 12 - k * 2, '#fff0a0', .07);
  L.P(x - 7, y - 3, 13, 7, '#e8a818'); L.P(x - 6, y - 4, 11, 9, '#ffd75e'); L.P(x - 5, y - 4, 7, 2, '#fff2a0'); L.P(x + 6, y - 5, 4, 11, '#e8a818'); L.P(x + 7, y - 4, 3, 9, '#ffd75e');
  if (guino) L.P(x - 5, y - 2, 3, 1, '#3a2418'); else { L.P(x - 5, y - 3, 2, 2, '#3a2418'); L.P(x - 5, y - 3, 1, 1, '#ffffff'); }
  const b = Math.floor(t * 3) % 2; L.P(x - 14, y - 10 - b, 1, 3, '#fff6a0'); L.P(x - 15, y - 9 - b, 3, 1, '#fff6a0'); L.P(x + 12, y - 8 + b, 1, 3, '#fff6a0'); L.P(x + 11, y - 7 + b, 3, 1, '#fff6a0');
}

function fotograma(t) {
  const { est, c, i } = estado(t), tl = t - c.inicio, d = c.fin - c.inicio, n = c.n;
  const L = new R.Lienzo();
  const campo0 = (est.mezcla && est.mezcla.f > .5 ? est.mezcla.escena : est.escena) === 'bosqueCampo', prog = tl / d;
  // en el campamento todos se van quedando dormidos (Pip el último)
  const duermen = { bruno: prog > .3, luna: prog > .5, mochi: prog > .68, pip: prog > (n === 8 ? .55 : .82) };
  const posada0 = (est.mezcla && est.mezcla.f > .5 ? est.mezcla.escena : est.escena) === 'posada';
  if (posada0) { for (const q of ['pip', 'bruno', 'luna', 'mochi']) duermen[q] = dormido(q, t, prog); est.captura = null; est.basura = []; est.eventos = duermen.pip ? { sueno: 1.3 + (t * .7) % 2.5 } : {}; }
  const esc0 = est.mezcla && est.mezcla.f > .5 ? est.mezcla.escena : est.escena, tierra2 = esc0 === 'bosqueOscuro' || esc0 === 'plazaNoche';
  if (tierra2) { est.captura = null; est.basura = []; est.eventos = {}; }
  if (campo0) { est.captura = null; est.basura = []; est.eventos = duermen.pip ? { sueno: 1.3 + (t * .7) % 2.5 } : {}; }
  R.dibujar(L, est, t);
  const esc = est.mezcla && est.mezcla.f > .5 ? est.mezcla.escena : est.escena, noche = NOCHE.has(esc);
  const po = POSE[n] || {};
  // el pato nada por la charca en las canciones 2 y 12
  let patoX = null;
  if (n === 2 || n === 12) { patoX = 200 - ((tl * 4) % 250); compa(L, PJ.pato, patoX, 92, { flip: 1, t, pose: 'idle' }); }
  // la botella flota hacia Pip en la canción 1
  if (n === 1) { const f = (tl - d * .35) / (d * .12); if (f > 0 && f < 1.4) botella(L, 190 - f * 120, 88, t); }
  // la posada: Luna junto al fuego, Mochi y Bruno en sus camas; al despertar dan un respingo y se toman un café
  if (posada0) {
    const lug = { luna: [38, 90, 0], mochi: [138, 86, 1], bruno: [176, 88, 1] }, nar = { pip: [77, 79], bruno: [166, 71], luna: [30, 82], mochi: [131, 79] };
    for (const q of ['luna', 'mochi', 'bruno']) {
      const [px, py, fl] = lug[q], dur = duermen[q], desp = !dur && dormido(q, t - .6, prog), pose = dur ? 'sleep' : desp ? 'cheer' : 'sit';
      compa(L, PJ[q], px, py, { t, flip: fl, pose });
      if (!dur && !desp) { const dx = fl ? -7 : 7; L.P(px + dx, py - 8, 4, 4, '#f4ead8'); L.P(px + dx, py - 8, 4, 1, '#ffffff'); L.P(px + dx, py - 7, 3, 1, '#5a3418'); POSADA.vapor(L, px + dx + 2, py - 9, t + px); }
    }
    for (const q of ['pip', 'bruno', 'luna', 'mochi']) if (duermen[q]) CAMPO.burbuja(L, nar[q][0], nar[q][1], t, { pip: .1, bruno: .35, luna: .6, mochi: .8 }[q]);
    POSADA.luz(L, t);
  }
  // compañeros en el muelle
  const MARN = n >= 21, tm = t;
  const poseMar = (q) => { if (duermen_mar(q)) return 'sleep'; const sh = (tm % 40) / 16, or = ((tm + 17) % 53) / 18, fo = ((tm + 5) % 31) / 9; if (q === 'mochi' && sh > .1 && sh < .85) return 'attack'; if (q === 'luna' && or > .1 && or < .6) return 'cheer'; if (q === 'bruno' && fo > .3 && fo < .7) return 'cheer'; if (q === 'bruno' && (tm + 8) % 26 < 6) return 'eat'; if (q === 'mochi' && (tm + 3) % 37 < 3) return 'cheer'; if (q === 'luna' && (tm + 11) % 29 < 2.5) return 'cheer'; return 'idle'; };
  const duermen_mar = (q) => n === 24 && prog > .7 && q === 'bruno';
  const sitio = tierra2 ? (esc0 === 'plazaNoche' ? { mochi: 6, luna: 24, bruno: 100 } : { mochi: 112, luna: 130, bruno: 152 }) : campo0 ? { mochi: 122, luna: 140, bruno: 160 } : { mochi: n >= 10 ? 9 : 24, luna: 25, bruno: n >= 21 ? 38 : 43 };
  const pres = { mochi: n >= 9, luna: n >= 10, bruno: n >= 10 };
  for (const q of ['mochi', 'luna', 'bruno']) if (pres[q] && !posada0) compa(L, PJ[q], sitio[q], tierra2 ? (esc0 === 'plazaNoche' ? 94 : 98) : campo0 ? 95 : 70, { t: t + (q === 'luna' ? 1 : 0), flip: campo0 ? 1 : 0, pose: tierra2 ? (po[q] || 'idle') : campo0 ? (duermen[q] ? 'sleep' : 'idle') : MARN ? poseMar(q) : (po[q] || (noche && q === 'bruno' ? 'sleep' : 'idle')) });
  if (campo0) {
    const fase = { pip: .1, bruno: .35, luna: .6, mochi: .8 }, nariz = { pip: [76, 78], bruno: [sitio.bruno - 9, 80], luna: [sitio.luna - 8, 86], mochi: [sitio.mochi - 7, 87] };
    for (const q of ['pip', 'bruno', 'luna', 'mochi']) if ((q === 'pip' || pres[q]) && duermen[q]) CAMPO.burbuja(L, nariz[q][0], nariz[q][1], t, fase[q]);
    CAMPO.luzFuego(L, t);
  }
  // pez dorado del final
  const finalDe = CAN[CAN.length - 1].fin;
  let pezPos = null;
  if (n === 24 && tl > d * .55) { const k = ((tl - d * .55) % 9) / 9, y = 86 - Math.sin(Math.min(1, k * 2) * Math.PI) * 22 * (k < .5 ? 1 : 0); pezPos = [150, y]; pezDorado(L, 150, y, t, (tl % 9) > 6 && (tl % 9) < 7); }
  // bocadillos
  const fr = FRASES[n] || [], paso = (d - 12) / Math.max(1, fr.length);
  fr.forEach(([q, s], k) => {
    const a0 = 7 + paso * k + paso * .25, dur = 6, x = t - c.inicio - a0;
    if (x < 0 || x > dur) return;
    const AN = posada0 ? { pip: [62, 42], mochi: [138, 64], luna: [38, 66], bruno: [176, 60], pato: [100, 76], pez: [150, 64] } : { pip: [62, 42], mochi: [sitio.mochi, 46], luna: [sitio.luna, 46], bruno: [sitio.bruno, 40], pato: [Math.max(10, Math.min(180, patoX == null ? 120 : patoX)), 76], pez: [150, 64] };
    if (q !== 'pip' && q !== 'pato' && q !== 'pez' && !pres[q]) return;
    if (q === 'pato' && patoX == null) return;
    if (q === 'pez' && !pezPos) return;
    globo(L, AN[q][0], AN[q][1], s, x, dur);
  });
  // pasa a 384×216 (cada píxel de la charca se duplica) y se añaden mapa, títulos y fundidos
  const G = new A.Lienzo();
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const k = (y * W + x) * 4; for (const [dx, dy] of [[0, 0], [1, 0], [0, 1], [1, 1]]) { const o = ((2 * y + dy) * A.W + 2 * x + dx) * 4; G.px[o] = L.px[k]; G.px[o + 1] = L.px[k + 1]; G.px[o + 2] = L.px[k + 2]; G.px[o + 3] = 255; } }
  const cap = CAP[n];
  if (cap && tl < MAPA_DUR) {
    MAPA.pantallaMapa(G, n - 1, t, cap, tl / MAPA_DUR);
    if (n === 1) UI.titulaco(G, 'A  LOFI  ADVENTURE', "PIP'S GREAT ADVENTURE", Math.min(1, tl, MAPA_DUR - tl));
    UI.fundido(G, Math.max(0, 1 - (MAPA_DUR - tl) / 1) * 0 + (tl > MAPA_DUR - .8 ? (tl - (MAPA_DUR - .8)) / .8 : 0));
    return G;
  }
  if (cap) UI.fundido(G, Math.max(0, 1 - (tl - MAPA_DUR) / .8));
  if (n === 24 && finalDe - t < 16) UI.titulaco(G, 'TO BE CONTINUED', 'THE END', Math.min(1, (16 - (finalDe - t)) / 3));
  if (t < .8) UI.fundido(G, 1 - t / .8);
  if (finalDe - t < 3) UI.fundido(G, 1 - (finalDe - t) / 3);
  return G;
}

const arg = process.argv[2], GW = A.W, GH = A.H;
const aPng = (L, out) => { fs.writeFileSync('/tmp/f384.rgba', Buffer.from(L.px)); execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${GW}x${GH}`, '-i', '/tmp/f384.rgba', '-vf', 'scale=1152:648:flags=neighbor', out]); };
if (arg === 'png') { aPng(fotograma(+process.argv[4]), process.argv[3]); }
else if (arg === 'pngs') { const out = process.argv[3]; fs.mkdirSync(out, { recursive: true }); for (const s of process.argv.slice(4)) aPng(fotograma(+s), path.join(out, `t${s}.png`)); }
else {
  const desde = arg === 'clip' ? +process.argv[3] : 0, hasta = arg === 'clip' ? +process.argv[4] : TOTAL;
  const salida = arg === 'clip' ? (process.argv[5] || 'clip.mp4') : path.join(RAIZ, 'salida', 'video', 'aventura.mp4');
  fs.mkdirSync(path.dirname(path.resolve(salida)), { recursive: true });
  const ff = spawn('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${GW}x${GH}`, '-r', String(FPS), '-i', '-',
    '-ss', String(desde), '-t', String(hasta - desde), '-i', MP3, '-vf', 'scale=1920:1080:flags=neighbor,format=yuv420p', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-tune', 'animation', '-g', '60',
    '-c:a', 'aac', '-b:a', '160k', '-shortest', '-movflags', '+faststart', salida], { stdio: ['pipe', 'inherit', 'inherit'] });
  const N = Math.round((hasta - desde) * FPS); let f = 0;
  const paso = () => { while (f < N) { const G = fotograma(desde + f / FPS); f++; if (!ff.stdin.write(Buffer.from(G.px))) { ff.stdin.once('drain', paso); return; } if (f % 3000 === 0) console.log(`${(f / N * 100).toFixed(0)}%`); } ff.stdin.end(); };
  ff.on('close', () => console.log('listo', salida)); paso();
}
