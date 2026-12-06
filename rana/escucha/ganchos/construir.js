// Rehace la parte de arriba de la página del laboratorio: temas completos + día/noche.
// Lee duraciones de musica/salida/pistas/<id>.json y copia los mp3 como completa-<id>.mp3.
//   node escucha/ganchos/construir.js
'use strict';
const fs = require('fs');
const path = require('path');
const { CANCIONES } = require('../../musica/canciones');

const DIR = __dirname, PISTAS = path.join(__dirname, '..', '..', 'musica', 'salida', 'pistas');
const COMPLETAS = ['primerPez', 'charcaNeon', 'libreria', 'estrellas', 'caminoCasa', 'aldea', 'fideos',
  'rocio', 'festival', 'gato', 'cometa', 'recreativos', 'huerto', 'tren'];
const NOCHE = ['libreria', 'caminoCasa'];
const ESC = { estanque: 'estanque', farolillos: 'farolillos', sakura: 'cerezos', lluvia: 'lluvia', neon: 'neón' };
const INST = { estanque: 'shakuhachi y koto', estanqueLluvia: 'flauta y Rhodes', neon: 'guitarra y neón', neonLluvia: 'guitarra, neón y lluvia',
  piano: 'piano', nailon: 'guitarra', nailonLluvia: 'guitarra y lluvia', bosque: 'ocarina', ruinas: 'flauta' };
const mmss = s => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`;
const dur = id => { try { return JSON.parse(fs.readFileSync(path.join(PISTAS, id + '.json'), 'utf8')).duracion; } catch (e) { return null; } };
const copiar = id => { const src = path.join(PISTAS, id + '.mp3'); if (fs.existsSync(src)) fs.copyFileSync(src, path.join(DIR, 'completa-' + id + '.mp3')); };

let n = 0;
const tarjetas = COMPLETAS.map(id => {
  const c = CANCIONES[id], d = dur(id); copiar(id); n++;
  const bpm = (c.variantes && c.variantes[c.variante] && c.variantes[c.variante].bpm) || c.bpm;
  return `    <div class="t"><span class="num">${n}</span><div class="tx"><h3>${c.titulo}</h3>
      <p class="es">${c.tituloEs} · ${ESC[c.escena]} · ${INST[c.variante] || c.variante} · ${bpm} bpm${d ? ' · ' + mmss(d) : ''}</p>
      <audio controls preload="none" src="completa-${id}.mp3"></audio></div></div>`;
}).join('\n');
const total = COMPLETAS.reduce((a, id) => a + (dur(id) || 0), 0);

const parejas = NOCHE.map(id => {
  const c = CANCIONES[id], cn = CANCIONES[id + 'Noche']; copiar(id + 'Noche');
  return `    <div class="g"><h3>${c.titulo}</h3>
      <p class="meta">Día · ${c.bpm} bpm · ${ESC[c.escena]}</p><audio controls preload="none" src="completa-${id}.mp3"></audio>
      <p class="meta noche">Noche · ${cn.variantes[cn.variante].bpm} bpm · ${ESC[cn.escena]}</p><audio controls preload="none" src="completa-${id}Noche.mp3"></audio></div>`;
}).join('\n');

const bloque = `<!-- COMPLETAS -->
  <h2>Los temas completos (${COMPLETAS.length} · ${Math.round(total / 60)} min)</h2>
  <p class="sub">Lo que irá al vídeo. Cada uno: intro que se abre · tema · parte B · pausa sin batería · final. Con las versiones de noche serán ${COMPLETAS.length * 2} pistas.</p>
  <div class="temas">
${tarjetas}
  </div>

  <h2>Día y noche</h2>
  <p class="sub">La versión de noche de cada tema: un poco más lenta (nunca por debajo de 64 bpm), batería con escobillas, sonido más apagado y cálido, más reverb, y en una charca nocturna. En el vídeo irán en la segunda mitad, nunca pegadas a su versión de día. Compara y dime si van por buen camino.</p>
  <div class="lista">
${parejas}
  </div>
<!-- /COMPLETAS -->`;

let s = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8');
if (s.includes('<!-- COMPLETAS -->')) s = s.replace(/<!-- COMPLETAS -->[\s\S]*<!-- \/COMPLETAS -->/, bloque);
else {
  // primera vez: quita la sección antigua de favoritas y pone la nueva arriba del todo
  s = s.replace(/  <h2>Tus favoritas, ya como temas completos<\/h2>[\s\S]*?<h2>Primera tanda<\/h2>/, '  <h2>Primera tanda</h2>');
  s = s.replace('  <h2>Tercera tanda: 68–74 bpm</h2>', bloque + '\n\n  <h2>Tercera tanda: 68–74 bpm</h2>');
  s = s.replace('.lista{display:grid;', `.temas{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.t{display:flex;gap:12px;background:var(--panel);border:3px solid var(--line);border-left:4px solid var(--rana);border-radius:10px;padding:10px 14px}
.t .tx{flex:1}.t .num{color:var(--rana);padding-top:2px}.t h3{font-size:17px}.t audio{margin-top:6px;height:40px}
.meta.noche{color:#9fb4ff;margin-top:12px}
@media(max-width:700px){.temas{grid-template-columns:minmax(0,1fr)}}
.lista{display:grid;`);
  s = s.replace(/<h1>Laboratorio de <span>ganchos<\/span><\/h1>\s*<p class="sub">[^<]*<\/p>/,
    '<h1>Ribbit Radio · <span>temas</span></h1>\n  <p class="sub">Arriba, los temas completos que irán al vídeo. Abajo, el laboratorio de ganchos donde los fuimos eligiendo: marca con ♥ y copia tu lista para pedirme más.</p>');
}
fs.writeFileSync(path.join(DIR, 'index.html'), s);
console.log(`✓ ${COMPLETAS.length} temas (${mmss(total)}) + ${NOCHE.length} parejas día/noche`);
