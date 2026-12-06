// Laboratorio de ganchos · tercera tanda (21–30). Hecha con lo aprendido en GUSTOS.md:
// 68–74 bpm, tranquilas y nostálgicas con algo de luz, piano y guitarra, acordes de jazz y un «pellizco».
'use strict';

const fin = (melodia, acordes) => ({ melodia, acordes, rit: .3, final: 1 });
const g = (titulo, tituloEs, escena, variante, tonica, escala, bpm, registro, A, acordes, finM, finA, extra = {}) => Object.assign({
  titulo, tituloEs, escena, variante, tonica, escala, compas: '4/4', bpm, registro,
  secciones: { A: { melodia: A, acordes }, fin: fin(finM, finA) },
  forma: ['A', 'fin'],
}, extra);

const GANCHOS3 = {
  // 21 · Rocío de la mañana. Sol mayor, piano: motivo con salto que se repite; cierra con do menor prestado.
  rocio: g('Morning Dew', 'Rocío de la mañana', 'estanque', 'piano', 55, 'MAY', 72, 67,
    '4 - 2 4 5 - 4 - | 2 - - - 1 - - - | 4 - 2 4 5 - 7 - | 8 - - - 6 - - - |' +
    '4 - 2 4 5 - 4 - | 6 - - - 4 - 2 - | 3 - 2 1 2 - 4 - | 1 - - - _ _ _ _',
    ['Imaj9', 'iii7', 'IVmaj9', 'II13', 'vi9', 'iii7', 'IVmaj7', 'iv6'],
    '1 - - - 0 - - - | 0 - - - - - - -', ['iv6', 'Imaj9']),

  // 22 · Puente de musgo. Mi menor, guitarra; la shakuhachi contesta por debajo.
  puente: g('Mossy Bridge', 'Puente de musgo', 'estanque', 'nailon', 52, 'MEN', 70, 64,
    '7 - 6 4 2 - 4 - | 5 - 4 2 0 - - - | 6 - 4 2 1 - 2 - | 3 - - - _ _ _ _ |' +
    '7 - 6 4 2 - 4 7 | 9 - 8 7 5 - 4 - | 3 - 4 5 4 - 2 - | 1 - - - _ _ _ _',
    ['i9', 'bVImaj7', 'bIIImaj7', 'bVII6', 'i9', 'bVImaj7', 'iv9', 'V7'],
    '2 - 1 - 0 - - - | 0 - - - - - - -', ['iv9', 'i9'],
    { forma: [{ s: 'A', contra: 'shaku' }, 'fin'] }),

  // 23 · Noche de festival. Re mayor en 6/8, piano con arpegio de koto, bajo los farolillos.
  festival: g('Festival Night', 'Noche de festival', 'farolillos', 'piano', 50, 'MAY', 70, 62,
    '2 - 4 7 - 6 | 5 - - 4 - - | 2 - 4 6 - 5 | 4 - - - - - |' +
    '3 - 4 5 - 7 | 8 - - 7 - - | 5 - 4 2 - 4 | 2 - - - - -',
    ['Imaj7', 'IVmaj7', 'iii7', 'vi9', 'ii9', 'V7sus4', 'IVmaj9', 'Imaj7'],
    '1 - 2 1 - 0 | 0 - - - - -', ['V7sus4', 'Imaj9'],
    { compas: '6/8', forma: ['A', { s: 'A', contra: 1 }, 'fin'], variantes: { piano: { arp: { modo: 'harp', inst: 'koto', vel: .075 } } } }),

  // 24 · Gato en el tejado. Si dórico, piano: arpegio que sube a saltitos, juguetón pero tranquilo.
  gato: g('Cat on the Roof', 'Gato en el tejado', 'sakura', 'piano', 47, 'DOR', 72, 59,
    '0 - 2 4 - 2 4 6 | 7 - - - 5 - 4 - | 0 - 2 4 - 2 4 7 | 8 - - - 6 - - - |' +
    '9 - 8 6 - - 4 - | 5 - - - 4 - 3 - | 1 - 3 4 - - 6 - | 4 - - - _ _ _ _',
    ['i9', 'IV9', 'i9', 'bVIImaj7', 'bIIImaj7', 'IV9', 'v9', 'V7sus4'],
    '2 - 1 - 0 - - - | 0 - - - - - - -', ['IV9', 'i9']),

  // 25 · Paraguas para dos. La♭ mayor, guitarra con lluvia suave.
  paraguas: g('Umbrella for Two', 'Paraguas para dos', 'lluvia', 'nailonLluvia', 56, 'MAY', 70, 68,
    '2 - 4 - 5 - 4 2 | 1 - - - _ _ 0 1 | 2 - 4 - 5 - 4 2 | 1 - - - _ _ 4 5 |' +
    '7 - 6 4 2 - 4 - | 6 - 5 4 2 - - - | 3 - 2 1 2 - 4 - | 1 - - - _ _ _ _',
    ['IVmaj9', 'iii7', 'ii9', 'V13', 'Imaj7', 'vi9', 'IVmaj7', 'V7sus4'],
    '1 - - - 0 - - - | 0 - - - - - - -', ['ii9', 'Imaj9']),

  // 26 · Cometa sobre el arrozal. Mi dórico con escala «yo», shakuhachi y arpegio de guitarra.
  cometa: g('Kite over the Paddy', 'Cometa sobre el arrozal', 'estanque', 'estanque', 52, 'DOR', 74, 64,
    '4 - - 3 4 - 7 - | 5 - 4 - 3 - - - | 4 - - 3 4 - 8 7 | 5 - - - 4 - 3 - |' +
    '1 - 3 4 - - 1 - | 0 - 1 3 4 - - - | 7 - 5 4 - - 3 - | 1 - - - _ _ _ _',
    ['i9', 'IV9', 'i9', 'bVIImaj9', 'bIIImaj7', 'IV9', 'v11', 'V7sus4'],
    '1 - 3 - 0 - - - | 0 - - - - - - -', ['bVIImaj9', 'i9'],
    { variantes: { estanque: { arp: { modo: 'harp', inst: 'guitarra', vel: .1, pan: 'abierto' } } } }),

  // 27 · Recreativos bajo la lluvia. Fa menor, guitarra en el neón con lluvia.
  recreativos: g('Arcade Rain', 'Recreativos bajo la lluvia', 'neon', 'neonLluvia', 53, 'MEN', 72, 65,
    '4 - 6 - 7 - 8 - | 9 - - - 8 - 7 - | 6 - 4 - 2 - 4 - | 3 - - - _ _ _ _ |' +
    '4 - 6 - 7 - 8 9 | 10 - - - 9 - 7 - | 8 - 7 6 4 - 3 - | 1 - - - 4 - - -',
    ['i9', 'bVImaj7', 'bIIImaj7', 'bVII6', 'i9', 'bVImaj13', 'iv9', 'V7'],
    '2 - 1 - 0 - - - | 0 - - - - - - -', ['bVImaj7', 'i9'],
    { variantes: { neonLluvia: { lead: { inst: 'guitarraBrillante', vel: .7 }, arp: { modo: 'harp', inst: 'piano', vel: .045 } } } }),

  // 28 · El huerto de la abuela. La mayor, piano y flauta: cálida, de tarde de verano.
  huerto: g("Grandma's Garden", 'El huerto de la abuela', 'estanque', 'piano', 57, 'MAY', 72, 69,
    '2 - 1 0 - - 4 - | 5 - - - 4 - 2 - | 3 - 2 1 - - 5 - | 4 - - - _ _ _ _ |' +
    '2 - 1 0 - - 7 - | 6 - - - 4 - - - | 5 - 4 3 2 - 3 - | 4 - - - _ _ _ _',
    ['Imaj7', 'vi9', 'ii9', 'V13', 'Imaj7', 'iii7', 'IVmaj7', 'V7sus4'],
    '2 - 1 - 0 - - - | 0 - - - - - - -', ['IVmaj7', 'Imaj9'],
    { forma: [{ s: 'A', contra: 1 }, 'fin'] }),

  // 29 · Grullas de papel. Escala «in» (mi frigio), koto con piano; prima de Starlit Shrine.
  grullas: g('Paper Cranes', 'Grullas de papel', 'farolillos', 'estanque', 52, 'FRI', 68, 64,
    '7 - - 5 4 - 3 - | 1 - - - 3 - 4 - | 5 - - 4 3 - 1 - | 0 - - - _ _ _ _ |' +
    '7 - - 8 7 - 5 - | 3 - - - 1 - - - | 0 - 1 3 4 - 5 - | 4 - - - 3 - - -',
    ['i7', 'bIImaj7', 'iv7', 'i7', 'bVImaj7', 'bvii7', 'iv7', 'bIImaj7#11'],
    '3 - 1 - 0 - - - | 0 - - - - - - -', ['bIImaj7', 'i7'],
    { variantes: { estanque: { lead: { inst: 'koto', vel: .95 }, arp: { modo: 'harp', inst: 'piano', vel: .05 }, teclas: { novenas: 0, septimas: 1 } } } }),

  // 30 · Último tren a casa. Sol menor, piano en la ciudad de neón: nostalgia de vuelta de noche.
  tren: g('Last Train Home', 'Último tren a casa', 'neon', 'piano', 55, 'MEN', 74, 67,
    '2 - 1 2 4 - - 2 | 1 - - - 0 - - - | 2 - 1 2 4 - - 6 | 5 - - - 4 - - - |' +
    '3 - 2 3 5 - - 3 | 1 - - - 4 - - - | 2 - 3 4 6 - 4 - | 1 - - - _ _ _ _',
    ['i9', 'bVImaj7#11', 'bIIImaj7', 'bVII13', 'iv9', 'v7', 'bVImaj7', 'V7'],
    '2 - 1 - 0 - - - | 0 - - - - - - -', ['iv9', 'i9']),
};

for (const [id, c] of Object.entries(GANCHOS3)) { c.id = id; c.gancho = 3; }
module.exports = { GANCHOS3 };
