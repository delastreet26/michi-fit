// Canciones de «Torre de Baldosas · Música para concentrarse».
// Formato descrito en ESTILO.md. Resumen:
//   - melodía en grados de escala: 0 = tónica, negativos debajo, 7 = octava
//   - '-' mantiene la nota, '_' silencio, 'a.b' = nota de adorno a → b
//   - un token por paso: corchea (4/4 → 8 por compás · 6/8 → 6 por compás)
//   - '|' separa compases (solo para leer; se ignora)
//   - acordes: grado de la fundamental, uno por compás (o cada chordLen pasos)
//   - forma: lista de secciones; cada entrada puede cambiar capas, p. ej.
//       { s:'A', terceras:1, contra:1, bateria:0, lead:'flauta', oct:-1 }
'use strict';

const CANCIONES = {

  // ─────────────────────────────────────────────────────────────────────────
  amanecer: {
    titulo: 'Amanecer en el ventanal',
    descripcion: 'La primera luz entra por el ventanal y calienta las baldosas.',
    tonica: 62, escala: 'MAY', compas: '4/4', bpm: 96, registro: 62,
    secciones: {
      intro: { acordes: [0, 4], bateria: 0 },
      A: {
        melodia: '2 - 4 - 7 - 6 4 | 5 - - - 4 - 3 - | 2 - 4 - 7 - 8 7 | 6 - - - - - _ _ |' +
              '2 - 4 - 7 - 6 4 | 5 - 7 - 9 - - 8 | 7 - 6 - 4 - 1 - | 0 - - - - - _ _',
        acordes: [0, 3, 5, 4, 0, 3, 4, 0],
      },
      B: {
        melodia: '9 - - 8 7 - 8 - | 7 - - - - - 4 5 | 6 - - 5 4 - 5 - | 4 - - - - - _ _ |' +
              '9 - - 8 7 - 8 - | 11 - - - 10 - 9 - | 8 - - 7 8 - 9 - | 8 - - - - - _ _',
        acordes: [5, 3, 0, 4, 5, 3, 1, 4],
      },
      fin: { melodia: '2 - 4 - 7 - - - | - - - - - - - -', acordes: [3, 0], rit: .35, final: 1 },
    },
    forma: ['intro', 'A', { s: 'A', terceras: 1 }, 'B', { s: 'A', lead: 'flauta', contra: 1, bateria: 0 },
      { s: 'B', terceras: 1 }, { s: 'A', terceras: 1, contra: 1 }, 'fin'],
    muestra: ['intro', 'A', { s: 'B', terceras: 1 }, 'fin'],
    variantes: {
      noche: { escala: 'MEN', secciones: { B: { acordes: [5, 3, 0, 4, 5, 3, 6, 4] } } },
      lofi: {},
    },
  },

  // ─────────────────────────────────────────────────────────────────────────
  nocturno: {
    titulo: 'Nocturno del tejado',
    descripcion: 'Sobre las tejas, con la ciudad dormida y el viento tibio.',
    tonica: 57, escala: 'DOR', compas: '6/8', bpm: 70,
    secciones: {
      intro: { acordes: [0, 3], bateria: 0 },
      A: {
        melodia: '4 - - 2 3 4 | 5 - 4 3 - 2 | 4 - 3 2 - 0 | 1 - - - - _ |' +
              '2 - - 4 - 7 | 5 - 7 8 - 7 | 6 - 4 3 - 1 | 0 - - - - _',
        acordes: [0, 3, 0, 6, 2, 3, 6, 0],
      },
      B: {
        melodia: '9 - 8 7 - 4 | 8 - - 6 - - | 7 - 8 7 5 3 | 4 - - - - _ |' +
              '9 - 8 7 - 9 | 11 - - 10 - 8 | 7 - 8 9 - 8 | 8 - - - - _',
        acordes: [2, 6, 3, 0, 2, 6, 3, 4],
      },
      fin: { melodia: '4 - - 3 - 1 | 0 - - - - -', acordes: [3, 0], rit: .4, final: 1 },
    },
    forma: ['intro', 'A', { s: 'A', terceras: 1 }, 'B', { s: 'A', contra: 1, oct: -1 },
      { s: 'B', terceras: 1 }, { s: 'A', contra: 1 }, 'fin'],
    muestra: ['intro', 'A', { s: 'B', contra: 1 }, 'fin'],
    variantes: {
      dia: {
        escala: 'MIX', bajo: { modo: 'arp6' },
        secciones: { A: { acordes: [0, 3, 0, 6, 5, 3, 6, 0] }, B: { acordes: [5, 6, 3, 0, 5, 6, 3, 4] } },
      },
      noche: { tempo: .88 },
      lofi: {},
    },
  },

  // ─────────────────────────────────────────────────────────────────────────
  te: {
    titulo: 'Té en la sala de mapas',
    descripcion: 'Una taza humeante sobre los planos de la torre.',
    tonica: 53, escala: 'MAY', compas: '4/4', bpm: 92,
    secciones: {
      intro: { acordes: [3, 2], bateria: 0 },
      A: {
        melodia: '_ 2 4 5 4 - 2 - | 4 - - - _ _ 2 4 | 5 - 4 3 1 - - - | _ _ _ _ 1 2 3 4 |' +
              '7 - 5 4 5 - 2 - | 4 - - - _ 4 6 7 | 8 - 7 5 4 - 2 1 | 0 - - - _ _ _ _',
        acordes: [3, 2, 1, 4, 3, 2, 1, 0],
      },
      B: {
        melodia: '9 - 7 - 5 - 4 - | 5 - 4 - 3 - 1 - | 2 - 3 - 4 - 6 - | 4 - - - - - _ _ |' +
              '9 - 7 - 5 - 4 - | 8 - 7 - 5 - 3 - | 4 - 6 - 8 - 9 - | 8 - - - _ _ _ _',
        acordes: [5, 1, 4, 0, 5, 1, 4, 4],
      },
      fin: { melodia: '_ 2 4 5 4 - 2 - | 0 - - - - - - -', acordes: [3, 0], rit: .3, final: 1 },
    },
    forma: ['intro', 'A', { s: 'A', terceras: 1 }, 'B', { s: 'A', lead: 'flauta', contra: 1 },
      { s: 'B', terceras: 1 }, { s: 'A', contra: 1, bateria: 0 }, 'fin'],
    muestra: ['intro', 'A', { s: 'B', terceras: 1 }, 'fin'],
    variantes: {
      noche: { escala: 'DOR', secciones: { B: { acordes: [3, 1, 4, 0, 3, 1, 4, 4] } } },
      lofi: {},
    },
  },
};

// Las canciones del juego, pasadas al formato nuevo (se reorquestarán más adelante).
const DEL_JUEGO = {
  ventanal: { titulo: 'Ventanal', tonica: 62, escala: 'MIX', compas: '4/4', bpm: 104,
    secciones: { A: { melodia: '4 - 5 4 2 - 0 2  1 - 0 -1 0 - - _  3 - 4 5 6 - 5 4  4 - - - - _ 2 4 ' +
                            '7 - 6 7 9 - 7 6  5 - 4 3 4 - - _  1 - 3 4 6 - 4 3  2 - 1 - 0 - - _',
                      acordes: [0, 6, 3, 0, 0, 3, 6, 0] } }, forma: ['A', 'A'] },
  aliento: { titulo: 'Aliento helado', tonica: 64, escala: 'DOR', compas: '6/8', bpm: 67,
    secciones: { A: { melodia: '0 - 2 4 - 5  5 - 4 3 - -  4 - 2 0 - 2  3 - - 5 - -  6 - 5.6 - 6 8  7 - 6 4 - 2  3 - 5 4 - 3  2 - 1 0 - -',
                      acordes: [0, 3, 0, 3, 6, 2, 3, 0] } }, forma: ['A', 'A'] },
  engranajes: { titulo: 'Engranajes', tonica: 55, escala: 'MIX', compas: '6/8', bpm: 90,
    secciones: { A: { melodia: '4 2 0 2 4 7  6 4 3 1 3 4  4 2 0 2 4 7  8 7 5 3 5 7  9 7 4 7 9 11  10 8 6 8 10 8  7 5 3 5 4 2  0 - 4 0 - _',
                      acordes: [0, 6, 0, 3, 0, 6, 3, 0] } }, forma: ['A', 'A'] },
  pulso: { titulo: 'Pulso', tonica: 62, escala: 'MEN', compas: '4/4', bpm: 140,
    secciones: { A: { melodia: '0 - 0 2 3 - 2 0  2 - 0 -2 0 - - _  1 - 1 3 4 - 3 1  0 - - _ 4 - 7 -  ' +
                            '7 - 7 9 10 - 9 7  9 - 7 5 7 - - _  8 - 8 10 11 - 10 8  7 - - - - - - _',
                      acordes: [0, 5, 6, 0, 0, 5, 6, 0] } }, forma: ['A', 'A'] },
};

for (const [id, c] of Object.entries(CANCIONES)) c.id = id;
for (const [id, c] of Object.entries(DEL_JUEGO)) c.id = id;
module.exports = { CANCIONES, DEL_JUEGO };
