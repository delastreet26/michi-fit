// node render-balada.js            → «Strings of Gold» (LEAD=ocarina para el otro solista)
// node render-balada.js luz        → «Ember Light», y la unión de las dos con 4,5 s de solape
'use strict';
const fs = require('fs'), path = require('path');
const { execFileSync } = require('child_process');
const { CANCIONES } = require('./canciones');
const { BALADA } = require('./balada');
const { BALADA2 } = require('./balada2');
const { BALADA3 } = require('./balada3');
Object.assign(CANCIONES, BALADA, BALADA2, BALADA3);
const { renderizar } = require('./render');
const P = path.join(__dirname, 'salida', 'pistas');
if (process.argv[2] === 'luz') {
  renderizar('luzDeBrasa', 'balada2', 'pista');
  fs.copyFileSync(P + '/luzDeBrasa.mp3', P + '/Ember Light.mp3');
  if (fs.existsSync(P + '/miCuerdaDeOro.mp3')) {
    // unión: el final de «Strings of Gold» se apaga mientras entra el principio de «Ember Light»
    execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-i', P + '/miCuerdaDeOro.mp3', '-i', P + '/luzDeBrasa.mp3',
      '-filter_complex', '[0][1]acrossfade=d=4.5:c1=tri:c2=tri', '-c:a', 'libmp3lame', '-q:a', '2', P + '/Strings of Gold + Ember Light.mp3']);
  }
} else if (process.argv[2] === 'sombra') {
  renderizar('filoDeSombra', 'balada3', 'pista');
  fs.copyFileSync(P + '/filoDeSombra.mp3', P + '/Edge of Shadow.mp3');
  if (fs.existsSync(P + '/luzDeBrasa.mp3'))
    execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-i', P + '/luzDeBrasa.mp3', '-i', P + '/filoDeSombra.mp3',
      '-filter_complex', '[0][1]acrossfade=d=4.5:c1=tri:c2=tri', '-c:a', 'libmp3lame', '-q:a', '2', P + '/Ember Light + Edge of Shadow.mp3']);
} else {
  renderizar('miCuerdaDeOro', 'balada', 'pista');
  fs.copyFileSync(P + '/miCuerdaDeOro.mp3', P + '/Strings of Gold - ' + (process.env.LEAD || 'violinSuave') + '.mp3');
}
