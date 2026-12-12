// node render-taberna.js  → «Neon Nightcap» (tema 1 de la taberna)
'use strict';
const fs = require('fs'), path = require('path');
const { CANCIONES } = require('./canciones');
const { TABERNA1 } = require('./taberna1');
Object.assign(CANCIONES, TABERNA1);
const { renderizar } = require('./render');
const P = path.join(__dirname, 'salida', 'pistas');
renderizar('neonNightcap', 'tabernaJazz', 'pista');
fs.copyFileSync(P + '/neonNightcap.mp3', P + '/Neon Nightcap.mp3');
