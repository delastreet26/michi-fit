// node render-album.js [9 10 ...]  → renderiza los temas 9–18 del álbum de la taberna, con su capa de ambiente
'use strict';
const fs = require('fs'), path = require('path');
const { execFileSync } = require('child_process');
require('./taberna4');
const { CANCIONES } = require('./canciones');
const { ALBUM, FICHAS } = require('./album');
Object.assign(CANCIONES, ALBUM);
const { renderizar } = require('./render');
const P = path.join(__dirname, 'salida', 'pistas');
const quiero = process.argv.slice(2).map(Number);
for (const F of FICHAS) {
  if (quiero.length && !quiero.includes(F.n)) continue;
  renderizar(F.id, 'alb_' + F.id, 'pista');
  fs.copyFileSync(P + '/' + F.id + '.mp3', P + '/' + F.titulo + '.mp3');
  // tiempos de las secciones (compases) para colocar la lluvia en el interludio y en la calma final, y el trueno al entrar el interludio
  const barra = 240 / F.bpm, orden = [4, 8, 8, 8, 8, 8, 8, 8, 8, 8, 2];
  const ini = []; let acc = .5; for (const b of orden) { ini.push(acc); acc += b * barra; }
  const args = [];
  if (F.gramofono) args.push('--gramofono');
  if (F.lluvia) args.push(`--lluvia=${Math.max(0, ini[4] - 4).toFixed(1)}-${(ini[5] + 2).toFixed(1)},${ini[7].toFixed(1)}-${(ini[8] + 2).toFixed(1)}`, (ini[4] + 3).toFixed(1));
  else args.push('--lluvia=none');
  execFileSync('python3', [path.join(__dirname, 'ambiente.py'), P + '/' + F.titulo + '.mp3', P + '/' + F.titulo + ' (ambiente).mp3', ...args], { stdio: 'inherit' });
}
