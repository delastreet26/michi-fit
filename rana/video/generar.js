#!/usr/bin/env node
// Genera un vídeo 1920×1080 a partir de una lista de canciones ya renderizadas.
//
//   node video/generar.js video/listas/demo.json
//
// Lista (JSON):
//   { "salida": "demo", "fps": 15, "cruce": 4,
//     "pistas": [ { "id": "primerPez", "desde": 0, "hasta": 50 }, { "id": "charcaNeon" } ] }
// «desde» y «hasta» (segundos) son opcionales: sirven para hacer pruebas cortas.
// Cada canción aporta su título y su charca (canciones.js → escena). Las capturas de peces
// se reparten solas: una a los ~8 s de empezar cada tema y otra hacia la mitad.
'use strict';
const fs = require('fs');
const path = require('path');
const { spawn, execFileSync } = require('child_process');
const R = require('./escena');
const { CANCIONES } = require('../musica/canciones');

const RAIZ = path.join(__dirname, '..');
const lista = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const FPS = lista.fps || 15, CRUCE = lista.cruce != null ? lista.cruce : 4;
const dirSal = path.join(RAIZ, 'salida', 'video'); fs.mkdirSync(dirSal, { recursive: true });
const dur = f => +execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).toString();

// ── línea de tiempo ──────────────────────────────────────────────────────────
const pistas = lista.pistas.map(p => {
  const c = CANCIONES[p.id]; if (!c) throw new Error('canción desconocida: ' + p.id);
  const archivo = path.join(RAIZ, 'musica', 'salida', 'pistas', p.id + '.wav');
  const total = dur(archivo), desde = p.desde || 0, hasta = Math.min(p.hasta || total, total);
  // «escena» en la lista manda sobre la de la canción (para repartir charcas en el vídeo)
  return { ...p, c, escena: p.escena || c.escena, archivo, desde, hasta, len: hasta - desde, recortada: hasta < total - .5 };
});
let s = 0;
pistas.forEach((p, i) => { p.inicio = s; p.cambio = i ? s + CRUCE / 2 : 0; s += p.len - CRUCE; });
const TOTAL = s + CRUCE;
// capturas (dos por tema) y barquitos (uno de cada dos temas), repartidos con azar reproducible
let semilla = lista.semilla || 7;
const azar = () => { semilla = (semilla * 1664525 + 1013904223) >>> 0; return semilla / 4294967296; };
const PESOS = [['naranja', 28], ['azul', 24], ['plata', 22], ['rosa', 14], ['koi', 4]];
const BASURA = lista.basura != null ? lista.basura : .25;
function tipoCaptura(n, escena) {
  if (n > 0 && azar() < BASURA) { const b = escena === 'neon' ? ['chip', 'lata'] : ['bota', 'lata', 'rueda']; return b[Math.floor(azar() * b.length)]; }
  let r = azar() * PESOS.reduce((a, p) => a + p[1], 0);
  for (const [tp, w] of PESOS) { if ((r -= w) < 0) return tp; }
  return 'naranja';
}
// Sucesos por tema: dos capturas (+8 s y hacia la mitad) y uno o dos extras (barco, mosca,
// globo, sueño, ovni) en los huecos. Todo se puede fijar a mano en la lista con «capturas» y «eventos».
const EXTRAS_DIA = [['barco', 25], ['mosca', 25], ['sueno', 20], ['globo', 15], ['ovni', 8]];
const EXTRAS_NOCHE = [['estrella', 28], ['barco', 20], ['mosca', 15], ['sueno', 25], ['ovni', 8]];
const DE_NOCHE = new Set(['farolillos', 'neon', 'luciernagas']);
const elegir = tabla => { let r = azar() * tabla.reduce((a, p) => a + p[1], 0); for (const [x, w] of tabla) if ((r -= w) < 0) return x; return tabla[0][0]; };
let capturas = [], eventos = [];
pistas.forEach((p, i) => {
  const fin = i < pistas.length - 1 ? pistas[i + 1].cambio : TOTAL, len = fin - p.cambio;
  for (const tc of [p.cambio + 8, p.cambio + len * .55]) if (tc < fin - 6) capturas.push({ t: tc, tipo: tipoCaptura(capturas.length, p.escena) });
  for (const f of [.22, .8]) {
    const te = p.cambio + len * f, tipo = elegir(DE_NOCHE.has(p.escena) ? EXTRAS_NOCHE : EXTRAS_DIA);
    if (te + (R.DUR[tipo] || 10) < fin - 2 && (f < .5 || azar() < .6)) eventos.push({ t: te, tipo });
  }
});
if (Array.isArray(lista.capturas) && typeof lista.capturas[0] === 'object') capturas = lista.capturas;
if (Array.isArray(lista.eventos)) eventos = lista.eventos;
// hora del día: amanecer al principio, atardecer al final (solo afecta a las charcas de día)
const TONO = lista.tono || [[0, -1], [TOTAL * .15, 0], [TOTAL * .85, 0], [TOTAL, 1]];
function tonoEn(t) {
  for (let k = 1; k < TONO.length; k++) if (t <= TONO[k][0]) { const [t0, v0] = TONO[k - 1], [t1, v1] = TONO[k], f = (t - t0) / (t1 - t0 || 1); return v0 + (v1 - v0) * (.5 - .5 * Math.cos(Math.PI * f)); }
  return TONO[TONO.length - 1][1];
}

// ── audio: recortes + fundidos cruzados ──────────────────────────────────────────
const audio = path.join(dirSal, lista.salida + '.audio.wav');
{
  const args = ['-hide_banner', '-loglevel', 'error', '-y'];
  pistas.forEach(p => args.push('-i', p.archivo));
  const f = pistas.map((p, i) => {
    let ch = `[${i}:a]atrim=${p.desde}:${p.hasta},asetpts=PTS-STARTPTS`;
    if (p.desde > 0) ch += `,afade=t=in:d=1.5`;
    if (p.recortada) ch += `,afade=t=out:st=${(p.len - 3).toFixed(2)}:d=3`;
    return ch + `[a${i}]`;
  });
  let prev = 'a0';
  for (let i = 1; i < pistas.length; i++) { f.push(`[${prev}][a${i}]acrossfade=d=${CRUCE}:c1=qsin:c2=qsin[x${i}]`); prev = `x${i}`; }
  args.push('-filter_complex', f.join(';'), '-map', `[${prev}]`, '-c:a', 'pcm_s16le', audio);
  execFileSync('ffmpeg', args);
}

// ── vídeo ───────────────────────────────────────────────────────────────────────
function estadoEn(t) {
  let i = 0; while (i + 1 < pistas.length && t >= pistas[i + 1].cambio) i++;
  const p = pistas[i];
  const hechas = capturas.filter(c => c.t <= t), peces = hechas.filter(c => R.PIEZAS[c.tipo].pez);
  const ult = hechas[hechas.length - 1];
  const activos = {};
  for (const e of eventos) if (e.t <= t && t - e.t <= (R.DUR[e.tipo] || 10)) activos[e.tipo] = t - e.t;
  const est = { escena: p.escena, titulo: p.c.titulo, tCancion: t - p.cambio, tono: tonoEn(t),
    peces: peces.length, ultimoPez: peces.length ? peces[peces.length - 1].tipo : null, penultimoPez: peces.length > 1 ? peces[peces.length - 2].tipo : null,
    basura: hechas.filter(c => !R.PIEZAS[c.tipo].pez && t - c.t > 2.4).map(c => c.tipo),
    captura: ult ? { tipo: ult.tipo, t: t - ult.t } : null, eventos: activos };
  // transición de charca de 2 s centrada en el cambio de canción
  for (let k = 1; k < pistas.length; k++) {
    const b = pistas[k].cambio, a = pistas[k - 1].escena, n = pistas[k].escena;
    if (a !== n && Math.abs(t - b) < 1) { est.escena = a; est.mezcla = { escena: n, f: (t - (b - 1)) / 2 }; }
  }
  return est;
}

(async () => {
  const mp4 = path.join(dirSal, lista.salida + '.mp4');
  const ff = spawn('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y',
    '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${R.W}x${R.H}`, '-r', String(FPS), '-i', '-',
    '-i', audio, '-vf', 'scale=1920:1080:flags=neighbor,format=yuv420p',
    '-c:v', 'libx264', '-preset', lista.preset || 'medium', '-tune', 'animation', '-crf', '20', '-g', String(FPS * 4),
    '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', mp4], { stdio: ['pipe', 'inherit', 'inherit'] });
  const n = Math.ceil(TOTAL * FPS), t0 = Date.now();
  for (let k = 0; k < n; k++) {
    const t = k / FPS, L = new R.Lienzo();
    R.dibujar(L, estadoEn(t), t);
    if (!ff.stdin.write(Buffer.from(L.px.buffer))) await new Promise(r => ff.stdin.once('drain', r));
    if (k % (FPS * 60) === 0 && k) process.stdout.write(`  ${Math.round(t / 60)} min de ${Math.round(TOTAL / 60)}…\n`);
  }
  ff.stdin.end();
  await new Promise(r => ff.on('close', r));
  // capítulos para la descripción de YouTube
  const mmss = x => `${Math.floor(x / 3600) ? Math.floor(x / 3600) + ':' : ''}${String(Math.floor(x / 60) % 60).padStart(Math.floor(x / 3600) ? 2 : 1, '0')}:${String(Math.floor(x % 60)).padStart(2, '0')}`;
  const caps = pistas.map(p => `${mmss(p.cambio)} ${p.c.titulo}`).join('\n');
  fs.writeFileSync(path.join(dirSal, lista.salida + '.capitulos.txt'), caps + '\n');
  fs.unlinkSync(audio);
  console.log(`✓ ${mp4} · ${(TOTAL).toFixed(1)} s · capturas: ${capturas.map(c => c.tipo).join(', ')} · sucesos: ${eventos.map(e => e.tipo).join(', ')} · ${((Date.now() - t0) / 1000).toFixed(0)} s\n${caps}`);
})();
