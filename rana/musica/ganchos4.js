// Ronda de leitmotivs para «la pieza de 1 hora» (6 movimientos). Ocho candidatos a motivo principal:
// una melodía corta, cantable, que luego volverá transformada en cada movimiento.
// Originales; la inspiración es la forma de suite con un tema que regresa, no ninguna melodía ajena.
'use strict';

const g = (titulo, tituloEs, escena, variante, tonica, escala, bpm, registro, A, acordes, finM, finA, extra = {}) => Object.assign({
  titulo, tituloEs, escena, variante, tonica, escala, compas: '4/4', bpm, registro,
  secciones: { A: { melodia: A, acordes }, fin: { melodia: finM, acordes: finA, rit: .3, final: 1 } },
  forma: ['A', 'fin'],
}, extra);

const GANCHOS4 = {
  // 31 · Tres notas que suben y una que cae. Mayor, piano.
  lm1: g('Motif 1 · Rising Light', 'Luz que sube', 'estanque', 'piano', 55, 'MAY', 70, 66,
    '0 - 2 - 4 - - - | 3 - 2 - 1 - - - | 0 - 2 - 4 - 6 - | 5 - - - _ _ _ _ |' +
    '0 - 2 - 4 - - - | 3 - 2 - 1 - - - | 2 - 4 - 6 - 7 - | 7 - - - _ _ _ _',
    ['Imaj9', 'ii9', 'IVmaj7', 'V13', 'Imaj9', 'ii9', 'IVmaj9', 'V7sus4'],
    '4 - 2 - 0 - - - | 0 - - - - - - -', ['IVmaj7', 'Imaj9']),

  // 32 · Un suspiro que baja por grados. Menor, guitarra.
  lm2: g('Motif 2 · A Slow Sigh', 'Suspiro', 'lluvia', 'nailon', 52, 'MEN', 68, 52,
    '11 - - 10 9 - - - | 8 - - 7 6 - - - | 11 - - 10 9 - 10 - | 8 - - - _ _ _ _ |' +
    '11 - - 10 9 - - - | 8 - - 7 6 - - - | 9 - - 8 7 - 6 - | 7 - - - _ _ _ _',
    ['i9', 'bIIImaj7', 'iv9', 'V7', 'i9', 'bIIImaj7', 'bVImaj7', 'V7sus4'],
    '9 - 8 - 7 - - - | 7 - - - - - - -', ['iv9', 'i9']),

  // 33 · Pregunta y respuesta, dórico, piano.
  lm3: g('Motif 3 · Question and Answer', 'Pregunta y respuesta', 'sakura', 'piano', 50, 'DOR', 72, 62,
    '2 - 4 - 5 - - - | 4 - 2 - 1 - - - | 2 - 4 - 5 - 7 - | 6 - - - _ _ _ _ |' +
    '2 - 4 - 5 - - - | 7 - 5 - 4 - - - | 5 - 4 - 3 - 1 - | 0 - - - _ _ _ _',
    ['i9', 'IV9', 'i9', 'bVIImaj7', 'i9', 'IV9', 'v9', 'V7sus4'],
    '2 - 1 - 0 - - - | 0 - - - - - - -', ['IV9', 'i9']),

  // 34 · Cinco notas para tararear (escala «yo»), guitarra y koto.
  lm4: g('Motif 4 · Five Notes to Hum', 'Cinco notas para tararear', 'estanque', 'estanque', 52, 'DOR', 70, 64,
    '0 - 1 - 3 - 4 - | 3 - 1 - 0 - - - | 0 - 1 - 3 - 4 - | 5 - - - _ _ _ _ |' +
    '0 - 1 - 3 - 4 - | 3 - 1 - 0 - - - | 1 - 3 - 4 - 5 - | 4 - - - _ _ _ _',
    ['i9', 'IV9', 'bVIImaj7', 'v9', 'i9', 'IV9', 'bIIImaj7', 'V7sus4'],
    '3 - 1 - 0 - - - | 0 - - - - - - -', ['bVIImaj7', 'i9'],
    { variantes: { estanque: { lead: { inst: 'koto', vel: .9 }, arp: { modo: 'harp', inst: 'guitarra', vel: .1, pan: 'abierto' } } } }),

  // 35 · Nota repetida y salto: un reclamo, como un pájaro. Lidio, guitarra.
  lm5: g('Motif 5 · Birdcall', 'Reclamo', 'luciernagas', 'nailon', 57, 'LID', 70, 67,
    '4 - 4 - 4 - 7 - | 6 - 4 - 2 - - - | 4 - 4 - 4 - 8 - | 7 - - - _ _ _ _ |' +
    '4 - 4 - 4 - 7 - | 6 - 4 - 2 - - - | 3 - 4 - 6 - 7 - | 4 - - - _ _ _ _',
    ['Imaj9', 'II13', 'IVmaj7#11', 'Imaj7', 'Imaj9', 'II13', 'vi9', 'V7sus4'],
    '4 - 2 - 0 - - - | 0 - - - - - - -', ['IVmaj7#11', 'Imaj9']),

  // 36 · Sincopa suave: entra antes del tiempo. Mayor, piano.
  lm6: g('Motif 6 · Before the Beat', 'Antes del tiempo', 'neon', 'piano', 53, 'MAY', 72, 65,
    '_ 2 4 - 5 - 4 - | 2 - - 1 0 - - - | _ 2 4 - 5 - 7 - | 6 - - - _ _ _ _ |' +
    '_ 2 4 - 5 - 4 - | 2 - - 1 0 - - - | _ 4 5 - 7 - 8 - | 7 - - - _ _ _ _',
    ['Imaj9', 'ii9', 'IVmaj9', 'II13', 'Imaj9', 'vi9', 'IVmaj7', 'V7sus4'],
    '4 - 2 - 0 - - - | 0 - - - - - - -', ['IVmaj7', 'Imaj9']),

  // 37 · Nana en 6/8, piano suave.
  lm7: g('Motif 7 · Lullaby', 'Nana', 'farolillos', 'piano', 50, 'MAY', 66, 62,
    '0 - 2 4 - - | 3 - - 2 - - | 0 - 2 4 - 6 | 5 - - - - - |' +
    '0 - 2 4 - - | 3 - - 2 - - | 2 - 4 6 - 7 | 7 - - - - -',
    ['Imaj7', 'IVmaj7', 'vi9', 'V13', 'Imaj7', 'iii7', 'IVmaj7', 'V7sus4'],
    '4 - 2 - 0 - | 0 - - - - -', ['IVmaj7', 'Imaj9'],
    { compas: '6/8' }),

  // 38 · Un arpegio que sube y se queda en el aire: pregunta sin resolver. Mi frigio con luz, guitarra.
  lm8: g('Motif 8 · Held Breath', 'Aire contenido', 'ruinas', 'nailon', 52, 'FRI', 68, 64,
    '0 - 2 - 4 - 7 - | 5 - - - 4 - - - | 0 - 2 - 4 - 7 - | 8 - - - 7 - - - |' +
    '0 - 2 - 4 - 7 - | 5 - - - 4 - - - | 3 - 4 - 5 - 4 - | 0 - - - _ _ _ _',
    ['i7', 'bIImaj7', 'iv7', 'i7', 'bVImaj7', 'bvii7', 'iv7', 'bIImaj7#11'],
    '3 - 1 - 0 - - - | 0 - - - - - - -', ['bIImaj7', 'i7']),
};

for (const [id, c] of Object.entries(GANCHOS4)) { c.id = id; c.gancho = 4; }
module.exports = { GANCHOS4 };
