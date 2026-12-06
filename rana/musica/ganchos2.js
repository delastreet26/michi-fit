// Laboratorio de ganchos · segunda tanda: más lentos (58–68 bpm), piano y guitarra al frente,
// en la línea de las favoritas de la primera tanda (tranquilas, nostálgicas, acordes de jazz).
'use strict';

const fin = (melodia, acordes) => ({ melodia, acordes, rit: .3, final: 1 });
const g = (titulo, tituloEs, escena, variante, tonica, escala, bpm, registro, A, acordes, finM, finA, extra = {}) => Object.assign({
  titulo, tituloEs, escena, variante, tonica, escala, compas: '4/4', bpm, registro,
  secciones: { A: { melodia: A, acordes }, fin: fin(finM, finA) },
  forma: ['A', 'fin'],
}, extra);

const GANCHOS2 = {
  // 11 · Té caliente. Mi♭ mayor, piano: frase de pregunta y respuesta muy cantable.
  te: g('Warm Tea', 'Té caliente', 'estanque', 'piano', 51, 'MAY', 64, 63,
    '2 - 1 2 4 - - - | 5 - 4 - 2 - - - | 3 - 2 3 5 - - - | 4 - - - _ _ 2 1 |' +
    '2 - 1 2 4 - 7 - | 6 - - - 5 - 4 - | 5 - 4 3 2 - 3 - | 1 - - - _ _ _ _',
    ['Imaj9', 'vi9', 'ii9', 'V13', 'Imaj9', 'iii7', 'IVmaj7', 'V7sus4'],
    '2 - 1 - 0 - - - | 0 - - - - - - -', ['IVmaj7', 'Imaj9']),

  // 12 · Farolillos a la deriva. La dórico, guitarra: vaivén entre dos acordes y una subida.
  deriva: g('Lantern Drift', 'Farolillos a la deriva', 'farolillos', 'nailon', 57, 'DOR', 62, 69,
    '4 - 2 - 1 2 4 - | 5 - 4 - 3 - - - | 4 - 2 - 1 2 4 7 | 8 - - - 7 - 5 - |' +
    '7 - 6 4 2 - 4 - | 6 - 5 4 3 - - - | 1 - 3 - 4 - 6 - | 4 - - - _ _ _ _',
    ['i9', 'IV9', 'i9', 'IV13', 'bIIImaj7', 'bVIImaj9', 'v9', 'V7sus4'],
    '2 - 1 - 0 - - - | 0 - - - - - - -', ['IV9', 'i9']),

  // 13 · Aldea dormida. Fa mayor en 6/8 (nana), piano: el mismo motivo sobre acordes distintos.
  aldea: Object.assign(g('Sleepy Village', 'Aldea dormida', 'sakura', 'piano', 53, 'MAY', 60, 65,
    '4 - - 2 - 4 | 5 - - 3 - - | 4 - - 2 - 4 | 7 - - - - - |' +
    '8 - 7 5 - 4 | 4 - - 3 - 1 | 2 - 3 5 - 4 | 2 - - - - -',
    ['Imaj7', 'IVmaj7', 'iii7', 'vi7', 'ii9', 'V7sus4', 'IVmaj7', 'Imaj7'],
    '4 - 3 2 - 1 | 0 - - - - -', ['V7sus4', 'Imaj9']), { compas: '6/8', forma: ['A', { s: 'A', contra: 1 }, 'fin'] }),

  // 14 · Barquito de papel. Re mayor, guitarra: melodía de canción popular, sencilla y luminosa.
  barquito: g('Paper Boat', 'Barquito de papel', 'estanque', 'nailon', 50, 'MAY', 66, 62,
    '0 - 2 4 - - 5 4 | 2 - - - _ _ 1 2 | 3 - 2 3 - - 5 4 | 2 - - - _ _ _ _ |' +
    '0 - 2 4 - - 7 6 | 5 - - - 4 - 2 - | 3 - 4 5 4 - 2 - | 1 - - - _ _ _ _',
    ['Imaj7', 'vi9', 'IVmaj7', 'iii7', 'Imaj7', 'vi9', 'IVmaj9', 'V7sus4'],
    '2 - 1 - 0 - - - | 0 - - - - - - -', ['IVmaj9', 'Imaj9']),

  // 15 · Muelle bajo la luna. Sol dórico, piano: frase que cae despacio; mi♭ prestado al final.
  muelle: g('Moonlit Pier', 'Muelle bajo la luna', 'farolillos', 'piano', 55, 'DOR', 64, 67,
    '4 - - 2 1 - 0 - | 1 - - - 2 - 4 - | 5 - - 4 3 - 2 - | 1 - - - _ _ _ _ |' +
    '4 - - 2 1 - 0 - | 1 - - - 2 - 4 6 | 7 - - 6 4 - 2 - | 4 - - - _ _ _ _',
    ['i9', 'bIIImaj7', 'IV9', 'bVIImaj7', 'i9', 'bIIImaj7', 'bVImaj7', 'V7sus4'],
    '2 - 1 - 0 - - - | 0 - - - - - - -', ['bVImaj7', 'i9']),

  // 16 · Lluvia en el bambú. Re menor, guitarra y lluvia: termina en un la mayor que pide volver.
  bambu: g('Bamboo Rain', 'Lluvia en el bambú', 'lluvia', 'nailonLluvia', 50, 'MEN', 60, 62,
    '7 - 6 4 - - 3 4 | 2 - - - _ _ 3 4 | 6 - 4 2 - - 1 2 | 1 - - - _ _ _ _ |' +
    '7 - 6 4 - - 3 4 | 5 - 4 2 - - 4 5 | 7 - - 5 4 - 3 - | 1 - - - 4 - - -',
    ['i9', 'bVImaj7', 'bIIImaj7', 'bVII6', 'i9', 'bVImaj7', 'iv9', 'V7'],
    '3 - 2 - 1 - 0 - | 0 - - - - - - -', ['iv9', 'i9']),

  // 17 · Nieve sobre el torii. Mi mayor, piano: copos que caen (motivo descendente) y fūrin.
  nieve: g('Snow on the Torii', 'Nieve sobre el torii', 'sakura', 'piano', 52, 'MAY', 62, 64,
    '9 - 7 - 4 - - - | 8 - 6 - 4 - - - | 7 - 5 - 2 - - - | 3 - - - 1 - - - |' +
    '9 - 7 - 4 - 5 7 | 8 - 9 8 6 - - - | 5 - 4 - 3 - 2 - | 2 - - - _ _ _ _',
    ['IVmaj9', 'iii7', 'vi9', 'V7sus4', 'IVmaj9', 'iii7', 'ii9', 'Imaj7'],
    '1 - 2 - 0 - - - | 0 - - - - - - -', ['ii9', 'Imaj9'],
    { variantes: { piano: { adornos: { inst: 'campana', vel: .035, prob: .5 } } } }),

  // 18 · Porche de domingo. La mixolidio, guitarra: relajada, con el sol mayor que da aire de verano.
  porche: g('Sunday Porch', 'Porche de domingo', 'estanque', 'nailon', 57, 'MIX', 66, 69,
    '4 - 5 4 2 - 0 - | 1 - - - 3 - 1 - | 4 - 5 4 2 - 0 - | 1 - - - _ _ 4 5 |' +
    '7 - 5 4 2 - 4 - | 3 - - - 1 - 3 - | 2 - 3 4 5 - 4 - | 1 - - - _ _ _ _',
    ['Iadd9', 'bVIIadd9', 'IVmaj7', 'v7', 'Iadd9', 'bVIIadd9', 'IVmaj7', 'V7sus4'],
    '2 - 1 - 0 - - - | 0 - - - - - - -', ['IVmaj7', 'Iadd9']),

  // 19 · Nana de luciérnagas. Re♭ mayor, piano, muy lenta y con notas largas: para dormir.
  nana: g('Firefly Lullaby', 'Nana de luciérnagas', 'estanque', 'piano', 49, 'MAY', 58, 61,
    '4 - - - 2 - - - | 5 - - - 4 - - - | 6 - - - 5 - 4 - | 1 - - - _ _ _ _ |' +
    '4 - - - 7 - - - | 8 - - - 7 - 5 - | 4 - - - 2 - 1 - | 0 - - - _ _ _ _',
    ['Imaj9', 'IVmaj9', 'vi9', 'V7sus4', 'Imaj9', 'IVmaj13', 'ii11', 'Imaj7'],
    '2 - - - 1 - - - | 0 - - - - - - -', ['ii9', 'Imaj9'],
    { variantes: { piano: { bateria: { vel: .5 } } } }),

  // 20 · Fideos de neón. Do dórico, guitarra sobre el neón: un puesto de ramen en la ciudad.
  fideos: g('Neon Noodles', 'Fideos de neón', 'neon', 'neon', 48, 'DOR', 68, 60,
    '2 - 4 - 6 - 7 - | 8 - - - 7 - 5 - | 6 - 5 - 4 - 3 - | 4 - - - _ _ _ _ |' +
    '2 - 4 - 6 - 7 9 | 8 - - - 7 - 5 - | 6 - 4 - 2 - 4 - | 3 - - - 1 - - -',
    ['i9', 'IV13', 'bVIImaj7', 'v9', 'i9', 'IV13', 'bVImaj7', 'V7sus4'],
    '2 - 1 - 0 - - - | 0 - - - - - - -', ['bVImaj7', 'i9'],
    { variantes: { neon: { lead: { inst: 'guitarraBrillante', vel: .7 }, arp: { modo: 'harp', inst: 'piano', vel: .045 } } } }),
};

for (const [id, c] of Object.entries(GANCHOS2)) { c.id = id; c.gancho = 2; }
module.exports = { GANCHOS2 };
