// node render-taberna.js [1|2|3]  → tema de la taberna (por defecto 1) y su versión con ambiente
'use strict';
const fs = require('fs'), path = require('path');
const { execFileSync } = require('child_process');
const { CANCIONES } = require('./canciones');
const { TABERNA1 } = require('./taberna1');
const { TABERNA2 } = require('./taberna2');
const { TABERNA3 } = require('./taberna3');
const { TABERNA4 } = require('./taberna4');
const { TABERNA5 } = require('./taberna5');
Object.assign(CANCIONES, TABERNA1, TABERNA2, TABERNA3, TABERNA4, TABERNA5);
const { renderizar } = require('./render');
const P = path.join(__dirname, 'salida', 'pistas');
const T = {
  1: ['neonNightcap', 'tabernaJazz', 'Neon Nightcap', ['--lluvia=none', '80']],
  2: ['lluviaEnElCristal', 'tabernaSax', 'Rain on the Glass', ['--lluvia=20-70,105-175', '58']],
  3: ['humoYMetal', 'tabernaNoir', 'Smoke & Brass', ['--lluvia=none']],
  4: ['ultimoTren', 'tabernaPiano', 'Last Train to Neon Street', ['--lluvia=none']],
  5: ['suenosCromados', 'tabernaVibra', 'Chrome Dreams', ['--lluvia=30-95', '72']],
}[process.argv[2] || 1];
renderizar(T[0], T[1], 'pista');
fs.copyFileSync(P + '/' + T[0] + '.mp3', P + '/' + T[2] + '.mp3');
execFileSync('python3', [path.join(__dirname, 'ambiente.py'), P + '/' + T[2] + '.mp3', P + '/' + T[2] + ' (ambiente).mp3', ...T[3]], { stdio: 'inherit' });
