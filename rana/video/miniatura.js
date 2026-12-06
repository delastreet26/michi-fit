// Miniatura de YouTube (1920×1080, pixel art): mitad de día y mitad de noche, con letras grandes.
//   node video/miniatura.js [salida.png]
'use strict';
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const R = require('./escena');
const { W, H } = R;
const salida = process.argv[2] || path.join(__dirname, '..', 'salida', 'video', 'ribbit-01-miniatura.png');

const t = 21.3, base = { titulo: '', tCancion: 99, peces: 3, eventos: {} };
const dia = new R.Lienzo(), noche = new R.Lienzo();
R.dibujarFondoYRana(dia, 'sakura', { ...base, tono: -.35 }, t);
R.dibujarFondoYRana(noche, 'luciernagas', { ...base, tono: 0 }, t);
// corte en diagonal: día a la izquierda, noche a la derecha
const L = new R.Lienzo();
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
  const k = (y * W + x) * 4, src = x < 104 + (y - 54) * .35 ? dia : noche;
  for (let c = 0; c < 4; c++) L.px[k + c] = src.px[k + c];
}
// franja de arriba para el título y de abajo para el subtítulo
L.P(0, 0, W, 21, '#1b1328', .7); L.P(0, 21, W, 1, '#e6c27a', .9);
L.P(0, H - 13, W, 13, '#1b1328', .7); L.P(0, H - 14, W, 1, '#e6c27a', .9);
// letras al doble de tamaño: se dibujan en un lienzo y se copian píxel a píxel ×2
function grande(s, cx, y, col, sombra) {
  const T = new R.Lienzo(), w = R.anchoTexto(s);
  R.texto(T, s, 2, 2, col, sombra);
  for (let j = 0; j < 12; j++) for (let i = 0; i < w + 4; i++) {
    const k = (j * W + i) * 4; if (!T.px[k + 3]) continue;
    const [r, g, b] = [T.px[k], T.px[k + 1], T.px[k + 2]];
    for (let dy = 0; dy < 2; dy++) for (let dx = 0; dx < 2; dx++) {
      const X = Math.round(cx - w) + (i - 2) * 2 + dx, Y = y + (j - 2) * 2 + dy;
      if (X >= 0 && X < W && Y >= 0 && Y < H) L.set(X, Y, r, g, b);
    }
  }
}
grande('LOFI DAY & NIGHT', W / 2, 5, '#fff6ea', '#3a2a4a');
const sub = 'PIANO · GUITAR · SOFT RAIN · 1.5 HOURS';
R.texto(L, sub, Math.round((W - R.anchoTexto(sub)) / 2), H - 10, '#e6c27a');


const crudo = salida + '.rgba'; fs.mkdirSync(path.dirname(salida), { recursive: true });
fs.writeFileSync(crudo, Buffer.from(L.px.buffer));
execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${W}x${H}`,
  '-i', crudo, '-vf', 'scale=1920:1080:flags=neighbor', '-frames:v', '1', salida]);
fs.unlinkSync(crudo);
console.log('✓', salida, (fs.statSync(salida).size / 1024).toFixed(0) + ' KB');
