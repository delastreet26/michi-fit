// Crea ribbit-01.json: el primer vídeo largo de Ribbit Radio.
// Primera mitad de día (amanece al empezar, atardece con «Long Way Home»), segunda mitad de noche.
// Cada versión de noche queda lejos de su versión de día.
//   node video/listas/ribbit-01.js && node video/generar.js video/listas/ribbit-01.json
'use strict';
const fs = require('fs'), path = require('path');
const PISTAS = path.join(__dirname, '..', '..', 'musica', 'salida', 'pistas');
const CRUCE = 4;
const DIA = [['primerPez', 'estanque'], ['rocio', 'sakura'], ['cometa', 'ruinas'], ['huerto', 'estanque'],
  ['gato', 'sakura'], ['libreria', 'lluvia'], ['charcaNeon', 'lluvia'], ['aldea', 'ruinas'], ['fideos', 'estanque'],
  ['festival', 'sakura'], ['recreativos', 'lluvia'], ['tren', 'ruinas'], ['estrellas', 'estanque'], ['caminoCasa', 'estanque']];
const NOCHE = [['festivalNoche', 'farolillos'], ['fideosNoche', 'neon'], ['rocioNoche', 'luciernagas'], ['libreriaNoche', 'neon'],
  ['gatoNoche', 'farolillos'], ['cometaNoche', 'luciernagas'], ['trenNoche', 'neon'], ['huertoNoche', 'farolillos'],
  ['primerPezNoche', 'luciernagas'], ['recreativosNoche', 'neon'], ['aldeaNoche', 'farolillos'], ['charcaNeonNoche', 'neon'],
  ['estrellasNoche', 'luciernagas'], ['caminoCasaNoche', 'farolillos']];
const dur = id => JSON.parse(fs.readFileSync(path.join(PISTAS, id + '.json'), 'utf8')).duracion;
const finDia = DIA.reduce((a, [id]) => a + dur(id), 0) - CRUCE * (DIA.length - 1);
const ultimo = dur(DIA[DIA.length - 1][0]);
const lista = {
  salida: 'ribbit-01', fps: 15, cruce: CRUCE, semilla: 11, preset: 'medium',
  tono: [[0, -1], [90, 0], [finDia - ultimo, 0], [finDia - 10, 1], [finDia + 30, 1]],
  pistas: [...DIA, ...NOCHE].map(([id, escena]) => ({ id, escena })),
};
fs.writeFileSync(path.join(__dirname, 'ribbit-01.json'), JSON.stringify(lista, null, 1) + '\n');
console.log(`✓ ribbit-01.json · ${lista.pistas.length} temas · el día acaba en ${(finDia / 60).toFixed(1)} min`);
