// Laboratorio de ganchos: ideas de ~30 s para votar. Las favoritas se convierten en temas completos.
// Cada una: 8 compases de tema (A) + 2 de cierre. Melodía en grados de su escala; acordes con símbolo.
'use strict';

const fin = (melodia, acordes) => ({ melodia, acordes, rit: .3, final: 1 });
const GANCHOS = {

  // 1 · Ruinas cubiertas de musgo. Mi dórico: motivo que sube por el acorde y se queda en la 2ª.
  musgo: {
    titulo: 'Moss Steps', tituloEs: 'Escalones de musgo', escena: 'estanque', variante: 'ruinas',
    tonica: 64, escala: 'DOR', compas: '4/4', bpm: 76, registro: 64,
    secciones: {
      A: {
        melodia: '0 - 2 4 - - 3 2 | 1 - - - _ _ 2 3 | 4 - 6 7 - - 6 4 | 3 - - - _ _ _ _ |' +
                 '0 - 2 4 - - 3 2 | 1 - - - _ _ 2 3 | 4 - 7 9 - - 8 7 | 7 - - - 6 - 4 - ',
        acordes: ['i9', 'bVIImaj9', 'v11', 'IV9', 'i9', 'bVIImaj9', 'bVImaj7', 'bVIImaj9'],
      },
      fin: fin('2 - 1 - 0 - - - | 0 - - - - - - -', ['IV9', 'i9']),
    },
    forma: ['A', 'fin'],
  },

  // 2 · Senda de luciérnagas. Sol mixolidio, ocarina: aire celta, la misma frase con otro acorde.
  luciernagas: {
    titulo: 'Firefly Path', tituloEs: 'Senda de luciérnagas', escena: 'estanque', variante: 'bosque',
    tonica: 55, escala: 'MIX', compas: '4/4', bpm: 72, registro: 67,
    secciones: {
      A: {
        melodia: '4 - 5 4 2 - 0 - | 1 - 2 - 4 - - - | 4 - 5 4 2 - 0 - | 1 - - - _ _ 4 5 |' +
                 '7 - 6 5 4 - 5 - | 4 - 2 - 1 - 2 - | 0 - 1 2 4 - 2 - | 1 - - - _ _ _ _ ',
        acordes: ['Iadd9', 'v9', 'IVmaj7', 'bVIImaj7', 'I', 'vi7', 'IVmaj9', 'V7sus4'],
      },
      fin: fin('0 - 2 1 0 - - - | 0 - - - - - - -', ['bVIImaj7', 'Iadd9']),
    },
    forma: ['A', 'fin'],
  },

  // 3 · Templo hundido. La menor en 6/8 (balanceo), melancolía de JRPG con el IV mayor que ilumina.
  templo: {
    titulo: 'Sunken Temple', tituloEs: 'Templo hundido', escena: 'estanque', variante: 'ruinas',
    tonica: 57, escala: 'MEN', compas: '6/8', bpm: 68, registro: 69,
    secciones: {
      A: {
        melodia: '4 - - 2 3 4 | 5 - - 4 - - | 3 - 2 1 - 2 | 4 - - - - - |' +
                 '4 - - 2 3 4 | 5 - - 7 - - | 8 - 7 6 - 4 | 7 - - - - - ',
        acordes: ['i9', 'bVImaj7', 'iv9', 'v7', 'i9', 'bVImaj7', 'bVIIadd9', 'IV9'],
      },
      fin: fin('4 - - 3 2 1 | 0 - - - - -', ['iv9', 'i9']),
    },
    forma: ['A', { s: 'A', contra: 1 }, 'fin'],
  },

  // 4 · Farolillos. Escala «yo» japonesa (re dórico sin 3ª ni 7ª), koto, notas repetidas y síncopa.
  farolillos: {
    titulo: 'Paper Lanterns', tituloEs: 'Farolillos de papel', escena: 'farolillos', variante: 'estanque',
    tonica: 62, escala: 'DOR', compas: '4/4', bpm: 80, registro: 62,
    variantes: { estanque: { lead: { inst: 'koto', vel: .3 }, contra: { inst: 'shaku', vel: .14 } } },
    secciones: {
      A: {
        melodia: '4 - 4 5 _ 4 3 - | 1 - 3 - 4 - - - | 4 - 4 5 _ 4 7 - | 5 - - - 4 - 3 - |' +
                 '8 - 7 - 5 - 4 - | 5 - 4 3 1 - - - | 0 - 1 3 4 - 3 1 | 0 - - - _ _ _ _ ',
        acordes: ['i9', 'IV9', 'i9', 'IV9', 'bVIImaj9', 'v9', 'bVIImaj9', 'V7sus4'],
      },
      fin: fin('1 - 3 - 1 - - - | 0 - - - - - - -', ['bVIImaj9', 'i9']),
    },
    forma: [{ s: 'A', contra: 1 }, 'fin'],
  },

  // 5 · Aldea en las nubes. Fa lidio (la 4ª aumentada da ese brillo de sueño), flauta.
  nubes: {
    titulo: 'Cloud Village', tituloEs: 'Aldea en las nubes', escena: 'sakura', variante: 'bosque',
    tonica: 53, escala: 'LID', compas: '4/4', bpm: 74, registro: 65,
    variantes: { bosque: { lead: { inst: 'flauta', vel: .3 } } },
    secciones: {
      A: {
        melodia: '2 - 3 4 - - 2 - | 1 - - - _ _ 0 1 | 2 - 3 4 - - 7 - | 6 - - - 5 - 4 - |' +
                 '4 - 5 6 - - 4 - | 3 - - - 2 - 1 - | 2 - 1 0 1 - 2 - | 4 - - - _ _ _ _ ',
        acordes: ['Imaj7', 'IIadd9', 'Imaj7', 'vi9', 'iii7', 'IIadd9', 'IVmaj7', 'V7sus4'],
      },
      fin: fin('2 - 1 - 0 - - - | 0 - - - - - - -', ['IIadd9', 'Imaj9']),
    },
    forma: ['A', 'fin'],
  },

  // 6 · Koi de neón. Do dórico, nota repetida con groove (casi R&B), sintetizador.
  koiNeon: {
    titulo: 'Neon Koi', tituloEs: 'Koi de neón', escena: 'neon', variante: 'neon',
    tonica: 60, escala: 'DOR', compas: '4/4', bpm: 82, registro: 60,
    secciones: {
      A: {
        melodia: '4 - 4 _ 6 - 4 3 | 2 - - - _ _ _ _ | 4 - 4 _ 6 - 7 8 | 7 - - - 6 - 4 - |' +
                 '4 - 4 _ 6 - 4 3 | 2 - - - 1 - 2 - | 4 - 2 - 1 - 0 - | 1 - - - _ _ _ _ ',
        acordes: ['i9', 'bVImaj7', 'IV9sus4', 'bVIImaj9', 'i9', 'bVImaj7', 'iv9', 'V7sus4'],
      },
      fin: fin('2 - 1 - 0 - - - | 0 - - - - - - -', ['bVImaj7', 'i9']),
    },
    forma: ['A', 'fin'],
  },

  // 7 · Librería en un día de lluvia. Si♭ mayor, progresión de jazz clásica, flauta suave.
  libreria: {
    titulo: 'Rainy Bookshop', tituloEs: 'Librería con lluvia', escena: 'lluvia', variante: 'estanqueLluvia',
    tonica: 58, escala: 'MAY', compas: '4/4', bpm: 70, registro: 70,
    variantes: { estanqueLluvia: { lead: { inst: 'flauta', vel: .3 } } },
    secciones: {
      A: {
        melodia: '4 - 5 4 2 - 1 2 | 1 - - - _ _ 0 1 | 2 - 4 - 5 - 6 - | 7 - - - 6 5 4 - |' +
                 '4 - 5 4 2 - 1 2 | 1 - - - _ _ 2 3 | 4 - 7 6 5 - 4 - | 2 - - - _ _ _ _ ',
        acordes: ['IVmaj9', 'iii7', 'vi9', 'V7sus4', 'IVmaj9', 'iii7', 'ii9', 'Imaj7'],
      },
      fin: fin('4 - 2 - 1 - 0 - | 0 - - - - - - -', ['ii9', 'Imaj9']),
    },
    forma: ['A', 'fin'],
  },

  // 8 · Paso de montaña. Mi menor, ocarina, frase de aventura que sube y responde.
  montana: {
    titulo: 'Mountain Pass', tituloEs: 'Paso de montaña', escena: 'estanque', variante: 'bosque',
    tonica: 64, escala: 'MEN', compas: '4/4', bpm: 84, registro: 64,
    secciones: {
      A: {
        melodia: '0 - 2 3 4 - - 4 | 5 4 3 - 2 - 3 - | 4 - - 2 6 - - 4 | 3 - - - _ _ _ _ |' +
                 '0 - 2 3 4 - - 4 | 5 4 3 - 2 - 3 - | 4 - 7 6 4 - 3 - | 1 - - - _ _ 4 3 ',
        acordes: ['i9', 'bVImaj7', 'bIIImaj7', 'bVII6', 'i9', 'bVImaj7', 'iv9', 'V7sus4'],
      },
      fin: fin('2 - 1 - 0 - - - | 0 - - - - - - -', ['iv9', 'i9']),
    },
    forma: ['A', 'fin'],
  },

  // 9 · Santuario bajo las estrellas. Escala «in» (la frigio), shakuhachi, muy lento: para dormir.
  estrellas: {
    titulo: 'Starlit Shrine', tituloEs: 'Santuario estrellado', escena: 'farolillos', variante: 'estanque',
    tonica: 57, escala: 'FRI', compas: '4/4', bpm: 66, registro: 69,
    // sin novenas en las teclas: la 9ª del frigio (si♭) chocaría
    variantes: { estanque: { teclas: { novenas: 0, septimas: 1 } } },
    secciones: {
      A: {
        melodia: '4 - - - _ 5 4 3 | 1 - - - 3 - - - | 4 - - - 7 - 5 - | 4 - - - _ _ _ _ |' +
                 '4 - - - _ 5 4 3 | 1 - - - 3 4 5 - | 7 - - 5 4 - 3 - | 1 - - - 0 - - - ',
        acordes: ['i7', 'bIImaj7', 'iv7', 'i7', 'i7', 'bIImaj7', 'bvii7', 'bIImaj7'],
      },
      fin: fin('3 - 1 - 0 - - - | 0 - - - - - - -', ['bIImaj7', 'i7']),
    },
    forma: ['A', 'fin'],
  },

  // 10 · El largo camino a casa. Do mayor, nostalgia de atardecer: termina en el iv menor prestado.
  caminoCasa: {
    titulo: 'Long Way Home', tituloEs: 'El largo camino a casa', escena: 'estanque', variante: 'estanque',
    tonica: 60, escala: 'MAY', compas: '4/4', bpm: 76, registro: 60,
    variantes: { estanque: { lead: { inst: 'ocarina', vel: .3 } } },
    secciones: {
      A: {
        melodia: '4 - 5 7 - - 5 4 | 2 - - - _ _ 1 2 | 3 - 2 3 - - 5 4 | 4 - - - _ _ _ _ |' +
                 '4 - 5 7 - - 5 4 | 9 - - - 8 - 7 - | 5 - 4 3 - - 2 3 | 4 - - - _ _ _ _ ',
        acordes: ['Imaj7', 'iii7', 'ii9', 'V7sus4', 'Imaj7', 'vi9', 'IVmaj7', 'iv9'],
      },
      fin: fin('7 - 4 - 3 - 4 - | 2 - - - - - - -', ['iv9', 'Imaj9']),
    },
    forma: ['A', 'fin'],
  },
};

for (const [id, c] of Object.entries(GANCHOS)) { c.id = id; c.gancho = true; }
module.exports = { GANCHOS };
