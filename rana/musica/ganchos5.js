// Ronda de motivos para la gran pieza de aventura (JRPG de 16 y 32 bits). Ocho candidatos a tema principal.
// Inspiración: el espíritu de las bandas sonoras de JRPG (modos, bajo en movimiento, flauta, metales, cuerdas
// de sintetizador). Todas las melodías son originales; no se copia ni se parafrasea ningún tema existente.
'use strict';

const j = (titulo, tituloEs, escena, variante, tonica, escala, bpm, registro, A, acordes, finM, finA, extra = {}) => Object.assign({
  titulo, tituloEs, escena, variante, tonica, escala, compas: '4/4', bpm, registro,
  secciones: { A: { melodia: A, acordes }, fin: { melodia: finM, acordes: finA, rit: .3, final: 1 } },
  forma: ['A', { s: 'A', contra: 1 }, 'fin'],
}, extra);

const GANCHOS5 = {
  // 41 · Partida: noble, con salto de quinta. Re mayor, metales.
  jr1: j('Theme 1 · Departure', 'Partida', 'estanque', 'heroe', 50, 'MAY', 108, 57,
    '0 - - 4 - 3 4 - | 5 - - - 4 - 2 - | 0 - - 4 - 3 4 - | 7 - - - 6 - - - |' +
    '5 - - 7 - 6 5 - | 4 - - - 2 - 4 - | 5 - 4 2 3 - 1 - | 0 - - - _ _ _ _',
    ['Imaj7', 'vi7', 'IVmaj9', 'Imaj7', 'vi7', 'iii7', 'ii7', 'V7sus4'],
    '4 - 2 - 0 - - - | 0 - - - - - - -', ['IVmaj9', 'Imaj7']),

  // 42 · El camino abierto: alegre, mixolidio, flauta y guitarra.
  jr2: j('Theme 2 · Open Road', 'El camino abierto', 'estanque', 'camino', 55, 'MIX', 116, 62,
    '0 - 2 - 4 - 7 - | 6 - 4 - 2 - - - | 0 - 2 - 4 - 7 - | 8 - - - 7 - - - |' +
    '9 - 8 - 7 - 6 - | 4 - - - 2 - 4 - | 5 - 4 - 2 - 1 - | 0 - - - _ _ _ _',
    ['I', 'I7', 'IVmaj9', 'ii7', 'I7', 'IVmaj9', 'ii7', 'I'],
    '4 - 2 - 0 - - - | 0 - - - - - - -', ['IVmaj9', 'I']),

  // 43 · Compañeros: cálido, dórico, metales suaves.
  jr3: j('Theme 3 · Companions', 'Compañeros', 'estanque', 'heroe', 52, 'DOR', 100, 59,
    '0 - - 2 - 4 - 2 | 3 - - - 2 - 0 - | 0 - - 2 - 4 - 6 | 5 - - - 4 - - - |' +
    '7 - - 6 - 4 - 6 | 5 - - - 4 - 2 - | 3 - 2 - 0 - 1 - | 0 - - - _ _ _ _',
    ['i7', 'IV7', 'i9', 'IV9', 'i7', 'IV9', 'ii7', 'i9'],
    '3 - 2 - 0 - - - | 0 - - - - - - -', ['IV9', 'i9']),

  // 44 · La plaza del pueblo: danza en 6/8, flauta y guitarra.
  jr4: j('Theme 4 · Village Square', 'La plaza del pueblo', 'sakura', 'camino', 53, 'MAY', 120, 60,
    '0 - 2 4 - 2 | 3 - - 2 - - | 0 - 2 4 - 6 | 5 - - 4 - - |' +
    '7 - 6 4 - 2 | 3 - - 4 - - | 5 - 4 2 3 1 | 0 - - - - -',
    ['Imaj7', 'IVmaj7', 'Imaj7', 'vi7', 'Imaj7', 'IVmaj9', 'ii7', 'Imaj9'],
    '4 - 2 - 0 - | 0 - - - - -', ['IVmaj9', 'Imaj9'], { compas: '6/8' }),

  // 45 · Peligro: menor, nervioso, marcha de timbales.
  jr5: j('Theme 5 · Danger Ahead', 'Peligro', 'neon', 'combate', 57, 'MEN', 132, 64,
    '0 - 0 2 - 0 - 4 | 3 - - 2 - - 0 - | 0 - 0 2 - 0 - 4 | 5 - - - 4 - - - |' +
    '7 - 7 9 - 7 - 4 | 5 - - 4 - - 2 - | 3 - 2 0 - 1 - 2 | 0 - - - _ _ _ _',
    ['i7', 'iv9', 'i7', 'bVImaj7', 'i9', 'bVImaj7', 'iv9', 'i9'],
    '3 - 2 - 0 - - - | 0 - - - - - - -', ['iv9', 'i9']),

  // 46 · Ruinas antiguas: misterio, modo frigio, ocarina.
  jr6: j('Theme 6 · Ancient Ruins', 'Ruinas antiguas', 'ruinas', 'camino', 50, 'FRI', 96, 57,
    '0 - - 1 - 0 - 3 | 4 - - - 3 - 1 - | 0 - - 1 - 0 - 3 | 5 - - - 4 - - - |' +
    '7 - - 8 - 7 - 5 | 4 - - 3 - 1 - 0 | 1 - 3 - 4 - 3 - | 0 - - - _ _ _ _',
    ['i7', 'i11', 'i7', 'bVImaj7', 'i7', 'i11', 'bIImaj7', 'i9'],
    '1 - 0 - -1 - - - | 0 - - - - - - -'.replace('-1', '0'), ['bIImaj7', 'i9'],
    { variantes: { camino: { lead: { inst: 'ocarina', vel: .15 }, pad: { inst: 'cuerdas', vel: .08 } } } }),

  // 47 · El hogar: balada tierna, do mayor, flauta y arpa.
  jr7: j('Theme 7 · Warm Hearth', 'El hogar', 'luciernagas', 'camino', 48, 'MAY', 90, 55,
    '4 - - 2 - 0 - 2 | 4 - - - 5 - 4 - | 7 - - 5 - 4 - 2 | 3 - - - 2 - - - |' +
    '4 - - 2 - 0 - 2 | 4 - - - 5 - 4 - | 5 - 4 - 2 - 1 - | 0 - - - _ _ _ _',
    ['Imaj7', 'vi7', 'IVmaj9', 'IVmaj7', 'Imaj7', 'vi7', 'ii9', 'Imaj9'],
    '2 - 1 - 0 - - - | 0 - - - - - - -', ['ii9', 'Imaj9'],
    { variantes: { camino: { arp: { modo: 'harp', inst: 'arpa', vel: .1, pan: 'abierto' }, lead: { inst: 'flauta', vel: .19 } } } }),

  // 48 · Horizonte: triunfal, lidio, metales y cuerdas.
  jr8: j('Theme 8 · Horizon', 'Horizonte', 'estanque', 'heroe', 50, 'LID', 120, 57,
    '4 - - 7 - 8 - 9 | 7 - - - 4 - - - | 4 - - 7 - 8 - 9 | 11 - - - 9 - - - |' +
    '10 - 9 - 7 - 5 - | 4 - - - 2 - 4 - | 5 - 4 - 2 - 1 - | 0 - - - _ _ _ _',
    ['Imaj9', 'IVmaj9', 'Imaj9', 'vi9', 'II7', 'Imaj7', 'vi9', 'Imaj9'],
    '4 - 2 - 0 - - - | 0 - - - - - - -', ['IVmaj9', 'Imaj9']),
};

for (const [id, c] of Object.entries(GANCHOS5)) { c.id = id; c.gancho = 5; }
module.exports = { GANCHOS5 };
