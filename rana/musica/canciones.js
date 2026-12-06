// Temas del canal de la rana pescadora. Formato de grados (ver torre/musica/ESTILO.md).
// Sabor japonés sin salir del sistema de 7 grados:
//   - escala «yo»: en dórico, melodía con los grados 0 1 3 4 5 (re mi sol la si)
//   - escala «in»: en frigio, melodía con los grados 0 1 3 4 5 (la si♭ re mi fa)
// Cada canción lleva su escena (charca) para el vídeo.
'use strict';

const CANCIONES = {

  // ─────────────────────────────────────────────────────────────────────────
  primerPez: {
    titulo: 'First Catch of the Day', tituloEs: 'Primer pez del día',
    escena: 'estanque', variante: 'estanque',
    tonica: 62, escala: 'DOR', compas: '4/4', bpm: 78, registro: 62,
    secciones: {
      // armonía: grados romanos con calidad (ver motor/acordes.js); la melodía sigue en grados de re dórico
      intro: { acordes: ['i9', 'IV13'], bateria: 0, lead: 0 },
      A: {
        melodia: '4 - 5 4 3 - 1 - | 3 - - - _ _ 1 3 | 4 - 3 1 0 - - - | _ _ _ _ 0 1 3 4 |' +
                 '7 - 8 7 5 - 4 - | 5 - - - _ _ 4 5 | 7 - 5 4 3 - 1 - | 1 - - - _ _ _ _',
        acordes: ['i9', 'IV13', 'bVIImaj9', 'v9', 'i9', 'IV13', 'bVIImaj9', 'V7sus4'],
      },
      B: {
        melodia: '8 - - 7 8 - 10 - | 8 - - - - - 7 5 | 4 - 5 7 5 - 4 - | 4 - - - _ _ _ _ |' +
                 '8 - - 7 8 - 10 - | 11 - - 10 8 - 7 - | 8 - 7 5 4 - 5 - | 4 - - - _ _ _ _',
        acordes: ['bIIImaj7', 'bVIImaj9', 'IV9', 'i11', 'bIIImaj7', 'bVIImaj9', 'IV9', 'bVImaj7'],
      },
      fin: { melodia: '4 - 5 4 3 - 1 - | 0 - - - - - - -', acordes: ['IV9', 'i9'], rit: .3, final: 1 },
    },
    forma: ['intro', 'A', { s: 'A', terceras: 1 }, 'B', { s: 'A', contra: 1 }, { s: 'B', terceras: 1 },
      { s: 'A', lead: 'koto', bateria: 0 }, { s: 'A', terceras: 1, contra: 1 }, 'B', 'fin'],
  },

  // ─────────────────────────────────────────────────────────────────────────
  charcaNeon: {
    titulo: 'Neon Pond', tituloEs: 'Charca de neón',
    escena: 'neon', variante: 'neonLluvia',
    tonica: 57, escala: 'FRI', compas: '4/4', bpm: 74,
    secciones: {
      intro: { acordes: [0, 1], bateria: 0, lead: 0 },
      A: {
        melodia: '4 - - 3 4 - 7 - | 5 - - - 4 3 1 - | 0 - 1 3 4 - - - | 5 - 4 - 1 - - - |' +
                 '7 - - 8 7 - 5 - | 4 - 5 4 3 - - - | 1 - 3 4 5 - 4 - | 0 - - - - - _ _',
        acordes: [0, 1, 0, 1, 5, 6, 1, 0],
      },
      B: {
        melodia: '10 - - 8 7 - 5 - | 8 - - - 7 - 5 - | 10 - 11 10 8 - 7 - | 5 - - - - - _ _ |' +
                 '12 - - 11 10 - 8 - | 11 - 10 8 10 - - - | 8 - 7 5 4 - 3 - | 1 - - - _ _ _ _',
        acordes: [3, 1, 3, 1, 5, 6, 1, 1],
      },
      fin: { melodia: '5 - 4 3 1 - - - | 0 - - - - - - -', acordes: [1, 0], rit: .3, final: 1 },
    },
    forma: ['intro', 'A', { s: 'A', terceras: 1 }, 'B', { s: 'A', lead: 'shaku', contra: 1 },
      { s: 'B', terceras: 1 }, { s: 'A', lead: 'koto', bateria: 0 }, { s: 'A', contra: 1 }, 'B', 'fin'],
  },
};

for (const [id, c] of Object.entries(CANCIONES)) c.id = id;
// ideas del laboratorio de ganchos: se pueden renderizar igual que un tema (node render.js pista musgo)
const { GANCHOS } = require('./ganchos');
for (const [id, g] of Object.entries(GANCHOS)) if (!CANCIONES[id]) CANCIONES[id] = g;
module.exports = { CANCIONES, GANCHOS };
