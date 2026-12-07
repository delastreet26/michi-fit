#!/usr/bin/env node
// Monta «La gran aventura»: renderiza las 23 mini canciones en orden, empareja volúmenes, solapa el final de cada una
// con el principio de la siguiente para que suenen como una sola pieza, masteriza a −14 LUFS y escribe el mapa de tiempos.
//   node herramientas/montar.js            → salida/aventura/la-gran-aventura.mp3 + ../aventura/mapa-tiempos.{json,md}
'use strict';
const fs = require('fs'), path = require('path');
const { spawnSync, execFileSync } = require('child_process');
const { SR } = require('../motor/sinte');
const { mezclar } = require('../render');
const { CANCIONES } = require('../canciones');

const ORDEN = [
  ['mov1', 'INICIO DEL JUEGO: Pip se despierta en casa; la luz entra por la ventana, tema del hogar en voz baja.'],
  ['mov1b', 'Pip sale al jardín con su caña; saludo a la aldea que despierta.'],
  ['mov1c', 'Pip mete cosas en la mochila (caña, mapa, bocadillo); prisa alegre.'],
  ['mov2', 'Pip echa a andar por el camino; cada ola, más rápido (saltitos, corre).'],
  ['mov2b', 'Pradera en calma: Pip camina despacio, mariposas y flores que se mecen.'],
  ['mov2e', 'MOMENTO DE PESCA: Pip en un muelle de madera lanza la caña, espera, pica un pez grande y lo saca (sección C = el tirón).'],
  ['mov2c', 'Pip sube la montaña con la mochila; viento y nubes; coronan la cima.'],
  ['mov2d', 'Campamento nocturno: Pip junto a una hoguera, estrellas y luciérnagas.'],
  ['mov3a', 'PRIMER COMPAÑERO: una figura encapuchada aparece entre las ruinas; Pip se asusta y luego se acerca y se hacen amigos.'],
  ['mov3b', 'Pip y sus nuevos compañeros caminan juntos (siluetas de grupo).'],
  ['mov3c', 'Comida junto al fuego, brindis con linternas.'],
  ['mov4a', 'MOMENTO DE PUEBLO: llegan a una plaza con farolillos; Pip mira todo asombrado.'],
  ['mov4b', 'Puestos del mercado; Pip compra peces; neones y ajetreo.'],
  ['mov4c', 'Posada de noche con lluvia en la ventana; Pip descansa con una taza.'],
  ['mov4d', 'Fiesta de farolillos; baile y fuegos.'],
  ['mov5a', 'Cielo que se oscurece, sombras que se alargan por el camino.'],
  ['mov5b', 'MOMENTO DE BATALLA (rápida, orquesta): Pip y su grupo contra criaturas de sombra (destellos, golpes).'],
  ['mov5c', 'Descenso a una mazmorra; antorchas, ojos que brillan.'],
  ['mov5d', 'Jefe final: el combate más intenso; cámara temblando.'],
  ['mov5e', 'Victoria: amanece, confeti de pétalos, Pip salta de alegría.'],
  ['mov6a', 'MOMENTO DE BARCO: marcha militar hacia el puerto; Pip y la tripulación suben al barco.'],
  ['mov6b', 'El barco zarpa; mar abierta, gaviotas, olas; clímax de la pieza.'],
  ['mov6c', 'Atardecer en el mar con el horizonte al frente; Pip mira lejos.'],
  ['mov6d', 'Pip en la proa recuerda su casa (luciérnagas); el tema del hogar cierra la pieza.'],
];
const OV = 4.5;                                    // segundos de solape entre canciones
const dir = path.join(__dirname, '..', 'salida', 'aventura'); fs.mkdirSync(dir, { recursive: true });
const raw = path.join(dir, 'la-gran-aventura.f32');
const fd = fs.openSync(raw, 'w');
const ovN = Math.round(OV * SR);
const escribir = (L, R, a, b) => {
  const buf = Buffer.alloc((b - a) * 8);
  for (let i = a, o = 0; i < b; i++, o += 8) { buf.writeFloatLE(L[i], o); buf.writeFloatLE(R[i], o + 4); }
  fs.writeSync(fd, buf); return b - a;
};
let escritas = 0, tail = null;
const mapa = [];
const rmsDe = b => { let s = 0; for (let k = 0; k < b.n; k++) s += b.L[k] * b.L[k] + b.R[k] * b.R[k]; return Math.sqrt(s / b.n / 2); };
let objetivo = null;
ORDEN.forEach(([id, nota], k) => {
  const c = CANCIONES[id];
  const t0 = Date.now();
  const ultima = k === ORDEN.length - 1;
  const { bus, duracion, marcas } = mezclar(c, c.variante, { cola: ultima ? 8 : 5.5, fundidoEntrada: k ? 2.5 : .8 });
  const r = rmsDe(bus); if (!objetivo) objetivo = r;
  // las canciones de respiro (campamento, posada) pueden ir algo más bajas: se iguala al 85-100 % según su carácter
  const g = objetivo / r * (['mov2d', 'mov4c', 'mov5c', 'mov6d'].includes(id) ? .85 : 1);
  for (let i = 0; i < bus.n; i++) { bus.L[i] *= g; bus.R[i] *= g; }
  const inicio = escritas / SR;
  if (tail) { for (let i = 0; i < ovN; i++) { tail.L[i] += bus.L[i]; tail.R[i] += bus.R[i]; } escritas += escribir(tail.L, tail.R, 0, ovN); }
  const desde = tail ? ovN : 0, hasta = ultima ? bus.n : bus.n - ovN;
  escritas += escribir(bus.L, bus.R, desde, hasta);
  tail = ultima ? null : { L: Float32Array.from(bus.L.subarray(bus.n - ovN)), R: Float32Array.from(bus.R.subarray(bus.n - ovN)) };
  mapa.push({ n: k + 1, id, titulo: c.titulo, tituloEs: c.tituloEs, movimiento: c.mov || +/mov(\d)/.exec(id)[1],
    inicio, escena: c.escena, tonica: c.tonica, escala: c.escala, bpm: c.bpm, nota,
    secciones: marcas.filter(m => m.seccion !== 'intro' || true).map(m => ({ seccion: m.seccion, t: +(inicio + m.t).toFixed(1) })) });
  console.log(`${String(k + 1).padStart(2)} ${id}: ${duracion.toFixed(0)} s (${((Date.now() - t0) / 1000).toFixed(0)} s de cálculo, ganancia ${g.toFixed(2)})`);
});
fs.closeSync(fd);
const total = escritas / SR;
mapa.forEach((m, i) => { m.fin = i + 1 < mapa.length ? mapa[i + 1].inicio : total; });
const mm = s => { s = Math.round(s); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60; return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(x).padStart(2, '0'); };
const NOMBRE = { 1: 'I · El hogar', 2: 'II · El camino', 3: 'III · El encuentro', 4: 'IV · El poblado', 5: 'V · Enemigos', 6: 'VI · Zarpar' };
let md = `# La gran aventura · mapa de tiempos\n\nDuración total: **${mm(total)}**. Cada mini canción empieza donde acaba de entrar su intro; el final de la anterior se solapa ${OV} s con ella (el inicio de cada una es el momento en que empieza a sonar la nueva).\nPara las animaciones de Pip: \`inicio\`–\`fin\` es el tramo de la canción; \`secciones\` marca los cambios internos (cada «A» con subida de tono es una ola nueva).\n`;
let mov = 0;
for (const m of mapa) {
  if (m.movimiento !== mov) { mov = m.movimiento; md += `\n## ${NOMBRE[mov]}\n\n| # | Minutos | Canción | Escena | Tono · bpm | Animación de Pip |\n|---|---|---|---|---|---|\n`; }
  md += `| ${m.n} | ${mm(m.inicio)} – ${mm(m.fin)} | ${m.titulo.replace(/^[IV]+\. /, '')} | ${m.escena} | ${m.escala} · ${m.bpm} | ${m.nota} |\n`;
}
fs.mkdirSync(path.join(__dirname, '..', '..', 'aventura'), { recursive: true });
fs.writeFileSync(path.join(__dirname, '..', '..', 'aventura', 'mapa-tiempos.md'), md);
fs.writeFileSync(path.join(__dirname, '..', '..', 'aventura', 'mapa-tiempos.json'), JSON.stringify({ duracion: +total.toFixed(1), solape: OV, canciones: mapa }, null, 1));
// capítulos para el mp3 y para la descripción de YouTube
let meta = ';FFMETADATA1\ntitle=La gran aventura\nartist=Ribbit Radio\nalbum=La gran aventura\n';
mapa.forEach(m => { meta += `[CHAPTER]\nTIMEBASE=1/1000\nSTART=${Math.round(m.inicio * 1000)}\nEND=${Math.round(m.fin * 1000)}\ntitle=${m.titulo}\n`; });
fs.writeFileSync(path.join(dir, 'capitulos.ffmeta'), meta);
fs.writeFileSync(path.join(dir, 'capitulos-youtube.txt'), mapa.map(m => `${mm(m.inicio).padStart(5, '0')} ${m.titulo}`).join('\n') + '\n');
// masterización: −14 LUFS en dos pasadas
const ent = ['-f', 'f32le', '-ar', String(SR), '-ac', '2', '-i', raw];
const err = spawnSync('ffmpeg', ['-hide_banner', '-nostats', ...ent, '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json', '-f', 'null', '-'], { encoding: 'utf8' }).stderr;
const j = JSON.parse(err.slice(err.lastIndexOf('{'), err.lastIndexOf('}') + 1));
const af = `loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=${j.input_i}:measured_TP=${j.input_tp}:measured_LRA=${j.input_lra}:measured_thresh=${j.input_thresh}:offset=${j.target_offset}:linear=true,aresample=${SR}`;
execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', ...ent, '-i', path.join(dir, 'capitulos.ffmeta'), '-map_metadata', '1', '-af', af, '-c:a', 'libmp3lame', '-q:a', '2', path.join(dir, 'la-gran-aventura.mp3')]);
fs.unlinkSync(raw);
console.log('listo:', mm(total), '· LUFS entrada', j.input_i);
