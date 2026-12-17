#!/usr/bin/env node
// Genera escucha/index.html (la página para escuchar) a partir de lo renderizado en salida/.
// Copia los MP3 a escucha/audio/. Uso: node escucha/construir.js
'use strict';
const fs = require('fs');
const path = require('path');
const { CANCIONES } = require('../canciones');
const { VARIANTES } = require('../variantes');

const RAIZ = path.join(__dirname, '..');
const NOTAS = ['do', 'do♯', 're', 'mi♭', 'mi', 'fa', 'fa♯', 'sol', 'la♭', 'la', 'si♭', 'si'];
const MODOS = { MAY: 'mayor', MEN: 'menor', DOR: 'dórico', MIX: 'mixolidio', LID: 'lidio' };
const ORDEN = ['dia', 'noche', 'lofi', 'lluvia'];

const pistas = [];
for (const [id, c] of Object.entries(CANCIONES)) {
  const vs = [];
  for (const sub of ['pistas', 'muestras']) for (const v of ORDEN) {
    const j = path.join(RAIZ, 'salida', sub, `${id}-${v}.json`);
    if (!fs.existsSync(j) || vs.some(x => x.v === v && x.tipo === 'pista')) continue;
    const info = JSON.parse(fs.readFileSync(j, 'utf8'));
    const archivo = `audio/${sub === 'pistas' ? '' : 'muestra-'}${id}-${v}.mp3`;
    fs.mkdirSync(path.join(__dirname, 'audio'), { recursive: true });
    fs.copyFileSync(path.join(RAIZ, 'salida', sub, `${id}-${v}.mp3`), path.join(__dirname, archivo));
    const esc = (c.variantes && c.variantes[v] && c.variantes[v].escala) || c.escala;
    vs.push({ v, nombre: VARIANTES[v].nombre, archivo, dur: info.duracion, bpm: info.bpm, lufs: info.lufs, tipo: sub === 'pistas' ? 'pista' : 'muestra',
      tono: `${NOTAS[c.tonica % 12]} ${MODOS[esc]}` });
  }
  if (vs.length) pistas.push({ id, titulo: c.titulo, desc: c.descripcion || '', compas: c.compas, tono: `${NOTAS[c.tonica % 12]} ${MODOS[c.escala]}`, vs });
}

const escena = fs.readFileSync(path.join(__dirname, 'escena.js'), 'utf8');
const plantilla = fs.readFileSync(path.join(__dirname, 'plantilla.html'), 'utf8');
const html = plantilla
  .replace('/*ESCENA*/', () => escena)
  .replace('/*PISTAS*/[]', () => JSON.stringify(pistas))
  .replace('/*FECHA*/', new Date().toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' }));
fs.writeFileSync(path.join(__dirname, 'index.html'), html);
console.log(`✓ escucha/index.html · ${pistas.length} temas · ${pistas.reduce((a, p) => a + p.vs.length, 0)} audios`);
