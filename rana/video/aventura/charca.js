// Prueba: los planos de la charca (192×108, con su agua y su Pip) con la aventura dibujada encima.
// Los compañeros se dibujan a 384×216 y se reducen a la rejilla de la charca para que casen con los píxeles de Pip.
'use strict';
const path = require('path'), fs = require('fs');
const { spawn } = require('child_process');
const R = require('../escena'), PJ = require('./personajes'), A = require('./arte');
const { texto, anchoTexto } = R;
const W = R.W, H = R.H;
const T = new A.Lienzo();

function compa(L, fn, x, y, o = {}) {
  T.px.fill(0); PJ.ajustes.sombra = false;
  const bx = 96, by = 150;                       // se dibuja en el centro del lienzo grande (pies en 192,150)
  fn(T, bx * 2, by, o); PJ.ajustes.sombra = true;
  for (let j = -34; j < 4; j++) for (let i = -30; i < 30; i++) {
    const sx = bx * 2 + i * 2, sy = by + j * 2; let r = 0, g = 0, b = 0, n = 0;
    for (const [dx, dy] of [[0, 0], [1, 0], [0, 1], [1, 1]]) { const k = ((sy + dy) * A.W + sx + dx) * 4; if (T.px[k + 3] > 128) { r += T.px[k]; g += T.px[k + 1]; b += T.px[k + 2]; n++; } }
    if (n >= 2) L.P(x + (o.flip ? -i : i), y + j, 1, 1, '#' + [r / n, g / n, b / n].map(v => Math.round(v).toString(16).padStart(2, '0')).join(''));
  }
}
function globo(L, ax, ay, s, tl) {
  const n = Math.min(s.length, Math.floor(tl * 22)), w = anchoTexto(s) + 8, h = 13, a = Math.min(1, tl / .25);
  const x = Math.round(Math.max(3, Math.min(W - w - 3, ax - w / 2))), y = Math.round(ay - h - 5);
  L.P(x + 1, y + 1, w, h, '#000014', .25 * a); L.P(x, y, w, h, '#fff8ec', .97 * a); L.P(x + 1, y - 1, w - 2, 1, '#fff8ec', .97 * a); L.P(x + 1, y + h, w - 2, 1, '#fff8ec', .97 * a);
  const tx = Math.max(x + 4, Math.min(x + w - 7, Math.round(ax))); for (let k = 0; k < 3; k++) L.P(tx + k, y + h + 1 + k, 4 - k * 2, 1, '#fff8ec', .97 * a);
  texto(L, s.slice(0, n), x + 4, y + 3, '#3a2a3a');
}
function botella(L, x, y, t) {
  const b = Math.round(Math.sin(t * 2.2)); y += b;
  L.P(x, y - 1, 5, 2, '#bfe8d8', .5); L.P(x, y - 7, 5, 7, '#7ad0a8'); L.P(x + 1, y - 6, 1, 4, '#d8fff0'); L.P(x + 1, y - 10, 3, 3, '#7ad0a8'); L.P(x + 1, y - 12, 3, 2, '#c8a060'); L.P(x + 1, y - 5, 3, 3, '#f4ead8');
}

function fotograma(L, t, escena) {
  const est = { escena, titulo: '', tCancion: t, tono: 0, peces: 0, basura: [], eventos: {}, captura: t >= 7 ? { tipo: 'bota', t: t - 7 } : null };
  R.dibujar(L, est, t);
  // compañeros sentados en el muelle, a la izquierda de Pip
  compa(L, PJ.mochi, 10, 70, { t }); compa(L, PJ.luna, 25, 71, { t });
  compa(L, PJ.bruno, 41, 71, { t });
  const decir = [[2, 6, 'bruno', 'ANY LUCK, PIP?'], [8.5, 13, 'pip', 'A VERY NICE BOOT.'], [13.5, 18, 'luna', 'WE HAVE 9999 KM TO GO.']];
  const pos = { pip: [68, 36], bruno: [41, 38], luna: [25, 42], mochi: [10, 44] };
  for (const [a, b, q, s] of decir) if (t >= a && t < b) globo(L, pos[q][0], pos[q][1], s, t - a);
  // botella que pasa flotando
  if (t > 14) botella(L, 190 - (t - 14) * 12, 86, t);
}
module.exports = { fotograma };

if (require.main === module) {
  const escena = process.argv[2] || 'sakura', dur = +process.argv[3] || 20, salida = process.argv[4] || 'prueba-charca.mp4';
  if (process.argv[5] === 'png') { const L = new R.Lienzo(); fotograma(L, +process.argv[6] || 9, escena); fs.writeFileSync('/tmp/f192.rgba', Buffer.from(L.px.buffer)); require('child_process').execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${W}x${H}`, '-i', '/tmp/f192.rgba', '-vf', 'scale=1152:648:flags=neighbor', salida]); process.exit(0); }
  const MP3 = path.join(__dirname, '..', '..', 'musica', 'salida', 'aventura', 'la-gran-aventura.mp3');
  const ff = spawn('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${W}x${H}`, '-r', '15', '-i', '-', '-ss', '12', '-t', String(dur), '-i', MP3,
    '-vf', 'scale=1920:1080:flags=neighbor,format=yuv420p', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-tune', 'animation', '-c:a', 'aac', '-shortest', salida], { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let k = 0; k < dur * 15; k++) { const L = new R.Lienzo(); fotograma(L, k / 15, escena); ff.stdin.write(Buffer.from(L.px.buffer)); }
  ff.stdin.end();
}
