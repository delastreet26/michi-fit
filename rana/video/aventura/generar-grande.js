#!/usr/bin/env node
// Vídeo de «Pip's Great Adventure»: láminas casi quietas sobre la suite de 1 h.
//   node generar.js            → vídeo completo (salida/video/aventura.mp4)
//   node generar.js frames t1 t2 …   → PNG de prueba en el directorio dado por FR (segundos de vídeo)
//   node generar.js clip desde hasta → clip de prueba
'use strict';
const fs = require('fs'), path = require('path');
const { spawn, execFileSync } = require('child_process');
const A = require('./arte'), { Lienzo, W, H, vineta, kf } = A;
const PJ = require('./personajes'), DC = require('./decorados'), UI = require('./ui'), MAPA = require('./mapa'), { S, CAP } = require('./guion');
const RAIZ = path.join(__dirname, '..', '..');
const MAPT = JSON.parse(fs.readFileSync(path.join(RAIZ, 'aventura', 'mapa-tiempos.json'), 'utf8'));
const CAN = MAPT.canciones, TOTAL = MAPT.duracion, FPS = 15, MAPA_DUR = 8;
const MP3 = path.join(RAIZ, 'musica', 'salida', 'aventura', 'la-gran-aventura.mp3');
const lienzo = new Lienzo();

const ACT = { pip: PJ.pip, mochi: PJ.mochi, bruno: PJ.bruno, luna: PJ.luna, pato: PJ.pato, gallo: PJ.gallo, slime: PJ.slime, murcielago: PJ.murcielago, jefe: PJ.jefe, caracol: PJ.caracol, botella: PJ.botella, bota: PJ.bota };
function dibujaActor(L, e, t, tl) {
  const [n, x, y, o = {}] = e;
  if (n === 'pez') return PJ.pez(L, x, y + Math.sin(t * 2) * 3, o.flip || 0, o.c, o.esc || 1);
  if (n === 'hoguera') return DC.hoguera(L, x, y, t, 1);
  if (n === 'cofre') return DC.cofre(L, x, y, 0, t);
  if (n === 'cama') return DC.cama(L, x, y, o.c);
  if (n === 'fuente') return DC.fuente(L, x, y, t);
  if (n === 'cartelMadera') return DC.cartelMadera(L, x, y, o.s);
  const f = ACT[n]; if (f) f(L, x, y, { ...o, t });
}
// profundidad: lo que está más abajo se pinta después
const FONDO_N = ['cama', 'fuente', 'cartelMadera', 'hoguera', 'cofre', 'jefe'];
function lamina(L, sh, t, ts, dur, lin) {
  DC.dibujar(L, sh.bg, t, {});
  const ents = sh.cast.slice().sort((a, b) => (FONDO_N.includes(a[0]) ? -1 : 0) - (FONDO_N.includes(b[0]) ? -1 : 0) || a[2] - b[2]);
  for (const e of ents) dibujaActor(L, e, t, ts);
  for (const p of sh.pri || []) UI.primer(L, p, t, p === 'rayos' ? sh.rayos : p === 'polvo' ? sh.polvo : null);
  // bocadillos: cada línea ocupa un tramo del plano
  const n = (sh.lines || []).length;
  for (let i = 0; i < n; i++) {
    const slot = dur / n, a0 = slot * i + slot * .18, len = Math.min(slot * .7, 7), tl = ts - a0;
    if (tl >= 0 && tl <= len) {
      const [q, txt] = sh.lines[i], e = sh.cast.find(c => c[0] === q) || sh.cast[0];
      UI.bocadillo(L, e[1], e[2] - (e[0] === 'jefe' ? 120 : e[0] === 'pez' ? 40 : 72), txt, tl);
    }
  }
}

function fotograma(t) {
  const L = lienzo;
  let i = CAN.findIndex(c => t < c.fin); if (i < 0) i = CAN.length - 1;
  const c = CAN[i], tl = t - c.inicio, d = c.fin - c.inicio;
  const shots = S[c.id], pesoT = shots.reduce((s, x) => s + x.w, 0);
  let acc = 0, k = 0, ini = 0, dur = 0;
  for (k = 0; k < shots.length; k++) { dur = d * shots[k].w / pesoT; if (tl < acc + dur || k === shots.length - 1) { ini = acc; break; } acc += dur; }
  const sh = shots[k], ts = tl - ini;
  const cap = CAP[c.n];
  if (cap && tl < MAPA_DUR) {
    MAPA.pantallaMapa(L, (c.n - 1) + (c.n === 1 ? 0 : 0), t, cap, tl / MAPA_DUR);
    if (c.n === 1) UI.titulaco(L, 'A  LOFI  ADVENTURE', "PIP'S GREAT ADVENTURE", Math.min(1, tl, MAPA_DUR - tl));
    UI.fundido(L, Math.max(0, 1 - tl * 1.5) * .0);
    return L;
  }
  const tc = cap ? tl - MAPA_DUR : tl;
  lamina(L, sh, t, ts, dur);
  if (sh.final && ts > dur - 14) UI.titulaco(L, 'TO BE CONTINUED', 'THE END', Math.min(1, (ts - (dur - 14)) / 3));
  vineta(L, .55);
  UI.ahoraSuena(L, c.titulo, tc - 1, 7);
  // fundidos entre láminas, canciones y mapas
  const ent = Math.max(k > 0 || c.n > 1 ? 1 - ts / .8 : 0, cap && tl < MAPA_DUR + .8 ? 1 - (tl - MAPA_DUR) / .8 : 0), sal = k === shots.length - 1 ? 1 - (c.fin - t) / .8 : 1 - (ini + dur - tl) / .8;
  UI.fundido(L, Math.max(0, ent, sal) > 0 ? Math.max(0, ent, sal) : 0);
  return L;
}

const arg = process.argv[2];
if (arg === 'frames') {
  const out = process.env.FR || '.'; fs.mkdirSync(out, { recursive: true });
  for (const s of process.argv.slice(3)) { const t = +s; fotograma(t); fs.writeFileSync('/tmp/f.rgba', Buffer.from(lienzo.px)); execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${W}x${H}`, '-i', '/tmp/f.rgba', '-vf', 'scale=1152:648:flags=neighbor', path.join(out, `t${s}.png`)]); }
} else {
  const desde = arg === 'clip' ? +process.argv[3] : 0, hasta = arg === 'clip' ? +process.argv[4] : TOTAL;
  const salida = arg === 'clip' ? path.join(process.env.FR || '.', 'clip.mp4') : path.join(RAIZ, 'salida', 'video', 'aventura.mp4');
  fs.mkdirSync(path.dirname(salida), { recursive: true });
  const ff = spawn('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${W}x${H}`, '-r', String(FPS), '-i', '-',
    '-ss', String(desde), '-t', String(hasta - desde), '-i', MP3, '-vf', 'scale=1920:1080:flags=neighbor,format=yuv420p', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-tune', 'animation', '-c:a', 'aac', '-b:a', '160k', '-shortest', salida], { stdio: ['pipe', 'inherit', 'inherit'] });
  const n = Math.round((hasta - desde) * FPS); let f = 0;
  const paso = () => { while (f < n) { fotograma(desde + f / FPS); f++; if (!ff.stdin.write(Buffer.from(lienzo.px))) { ff.stdin.once('drain', paso); return; } if (f % 1500 === 0) console.log(`${(f / n * 100).toFixed(0)}%`); } ff.stdin.end(); };
  ff.on('close', () => console.log('listo', salida)); paso();
}
