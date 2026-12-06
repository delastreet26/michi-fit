// Imágenes del canal de YouTube: icono (800×800) y banner (2560×1440, zona segura centrada de 1546×423).
//   node video/canal.js
'use strict';
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const R = require('./escena');
const { W, H } = R;
const DIR = path.join(__dirname, '..', 'salida', 'canal'); fs.mkdirSync(DIR, { recursive: true });
const est = { titulo: '', tCancion: 99, peces: 3, eventos: {}, tono: -.2 };

function png(L, nombre, filtro) {
  const crudo = path.join(DIR, nombre + '.rgba');
  fs.writeFileSync(crudo, Buffer.from(L.px.buffer));
  execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${W}x${H}`,
    '-i', crudo, '-vf', filtro, '-frames:v', '1', path.join(DIR, nombre + '.png')]);
  fs.unlinkSync(crudo); console.log('✓', path.join(DIR, nombre + '.png'));
}

// icono: Pip de cerca (YouTube lo recorta en círculo)
{ const L = new R.Lienzo(); R.dibujarFondoYRana(L, 'estanque', est, 3.1);
  png(L, 'icono', 'crop=40:40:49:36,scale=800:800:flags=neighbor'); }

// banner: Pip a la izquierda de la zona segura, nombre del canal a su derecha
{ const L = new R.Lienzo(); R.dibujarFondoYRana(L, 'sakura', est, 8.4);
  const x = 87, y = 46, t1 = 'RIBBIT RADIO', t2 = 'LOFI BEATS';
  const w = Math.max(R.anchoTexto(t1), R.anchoTexto(t2)) + 8;
  L.P(x - 4, y - 4, w, 22, '#1b1328', .7); L.P(x - 4, y + 17, w, 1, '#e6c27a', .9);
  R.texto(L, t1, x, y, '#fff6ea', '#3a2a4a'); R.texto(L, t2, x, y + 9, '#e6c27a');
  png(L, 'banner', 'scale=2560:1440:flags=neighbor'); }
