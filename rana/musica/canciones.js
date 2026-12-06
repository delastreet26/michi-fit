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
  // ─────────────────────────────────────────────────────────────────────────
  // Favoritas del laboratorio de ganchos (ganchos.js), ya como temas completos.
  // Forma común: intro apagada · A · A con 2ª voz · B · A sin batería (otro instrumento) · B · A con todo · cierre
  libreria: {
    titulo: 'Rainy Bookshop', tituloEs: 'Librería con lluvia', escena: 'lluvia', variante: 'estanqueLluvia',
    tonica: 58, escala: 'MAY', compas: '4/4', bpm: 70, registro: 70,
    variantes: { estanqueLluvia: { lead: { inst: 'flauta', vel: .3 } } },
    secciones: {
      intro: { acordes: ['IVmaj9', 'iii7'], bateria: 0, lead: 0 },
      A: {
        melodia: '4 - 5 4 2 - 1 2 | 1 - - - _ _ 0 1 | 2 - 4 - 5 - 6 - | 7 - - - 6 5 4 - |' +
                 '4 - 5 4 2 - 1 2 | 1 - - - _ _ 2 3 | 4 - 7 6 5 - 4 - | 2 - - - _ _ _ _',
        acordes: ['IVmaj9', 'iii7', 'vi9', 'V7sus4', 'IVmaj9', 'iii7', 'ii9', 'Imaj7'],
      },
      // B: ii-V-I clásico, más aguda y con notas largas; sube hasta el fa agudo en el 7.º compás
      B: {
        melodia: '9 - - - 8 - 7 - | 8 - - - _ _ 6 7 | 8 - 9 - 8 7 6 - | 4 - - - _ _ 5 6 |' +
                 '9 - - - 8 - 7 - | 8 - - - 10 - 9 - | 11 - - - 9 - 8 - | 7 - - - _ _ _ _',
        acordes: ['ii9', 'V13', 'Imaj9', 'vi9', 'ii9', 'V13', 'iii7', 'V7sus4'],
      },
      fin: { melodia: '4 - 2 - 1 - 0 - | 0 - - - - - - -', acordes: ['ii9', 'Imaj9'], rit: .3, final: 1 },
    },
    forma: ['intro', 'A', { s: 'A', terceras: 1 }, { s: 'B', parada: 1 }, { s: 'A', lead: { inst: 'piano', vel: .26 }, bateria: 0 },
      { s: 'B', contra: 1 }, { s: 'A', terceras: 1, contra: 1 }, 'fin'],
  },

  estrellas: {
    titulo: 'Starlit Shrine', tituloEs: 'Santuario estrellado', escena: 'farolillos', variante: 'estanque',
    tonica: 57, escala: 'FRI', compas: '4/4', bpm: 66, registro: 69,
    // sin novenas en las teclas: la 9ª del frigio (si♭) chocaría; batería algo más suave (para dormir)
    variantes: { estanque: { teclas: { novenas: 0, septimas: 1 }, bateria: { vel: .54 } } },
    secciones: {
      intro: { acordes: ['i7', 'bIImaj7'], bateria: 0, lead: 0 },
      A: {
        melodia: '4 - - - _ 5 4 3 | 1 - - - 3 - - - | 4 - - - 7 - 5 - | 4 - - - _ _ _ _ |' +
                 '4 - - - _ 5 4 3 | 1 - - - 3 4 5 - | 7 - - 5 4 - 3 - | 1 - - - 0 - - -',
        acordes: ['i7', 'bIImaj7', 'iv7', 'i7', 'i7', 'bIImaj7', 'bvii7', 'bIImaj7'],
      },
      // B: se abre hacia fa mayor (más luz, como si salieran las estrellas) y vuelve despacio
      B: {
        melodia: '7 - - - 9 - 8 7 | 6 - - - 5 - - - | 7 - - - 9 - 11 - | 10 - - - - - _ _ |' +
                 '9 - - - 7 - 5 - | 6 - - - 5 - 3 - | 5 - - - 4 - 3 - | 1 - - - _ _ _ _',
        acordes: ['bVImaj7', 'bvii7', 'bVImaj7', 'bIImaj7', 'iv7', 'bvii7', 'bIImaj7', 'bIImaj7'],
      },
      fin: { melodia: '5 - 4 - 3 - - - | 3 - 1 - 0 - - - | 0 - - - - - - -', acordes: ['iv7', 'bIImaj7', 'i7'], rit: .35, final: 1 },
    },
    forma: ['intro', 'A', { s: 'A', contra: 1 }, { s: 'B', parada: 1 }, { s: 'A', lead: 'koto', bateria: 0 },
      { s: 'B', terceras: 1 }, { s: 'A', contra: 1 }, 'fin'],
  },

  caminoCasa: {
    titulo: 'Long Way Home', tituloEs: 'El largo camino a casa', escena: 'estanque', variante: 'estanque',
    tonica: 60, escala: 'MAY', compas: '4/4', bpm: 76, registro: 60,
    // arpegio de guitarra de nailon en lugar del koto
    variantes: { estanque: { lead: { inst: 'ocarina', vel: .3 }, arp: { modo: 'harp', inst: 'guitarra', vel: .1, pan: 'abierto' } } },
    secciones: {
      intro: { acordes: ['Imaj7', 'IVmaj7'], bateria: 0, lead: 0 },
      A: {
        melodia: '4 - 5 7 - - 5 4 | 2 - - - _ _ 1 2 | 3 - 2 3 - - 5 4 | 4 - - - _ _ _ _ |' +
                 '4 - 5 7 - - 5 4 | 9 - - - 8 - 7 - | 5 - 4 3 - - 2 3 | 4 - - - _ _ _ _',
        acordes: ['Imaj7', 'iii7', 'ii9', 'V7sus4', 'Imaj7', 'vi9', 'IVmaj7', 'iv9'],
      },
      // B: empieza en el relativo menor, más hablada y grave, y al final se eleva hasta el re agudo
      B: {
        melodia: '2 - 4 2 0 - - - | 1 - - - _ _ 2 4 | 5 - 4 5 - - 7 5 | 4 - - - _ _ _ _ |' +
                 '3 - 5 3 1 - - - | 2 - - - _ _ 4 6 | 7 - 9 - 8 - 7 - | 8 - - - - - _ _',
        acordes: ['vi9', 'iii7', 'IVmaj7', 'Imaj7', 'ii9', 'iii7', 'IVmaj9', 'V7sus4'],
      },
      fin: { melodia: '9 - 8 - 7 - 5 - | 7 - 4 - 3 - 4 - | 2 - - - - - - -', acordes: ['ii9', 'iv9', 'Imaj9'], rit: .3, final: 1 },
    },
    forma: ['intro', 'A', { s: 'A', terceras: 1 }, { s: 'B', parada: 1 }, { s: 'A', lead: 'shaku', bateria: 0 },
      { s: 'B', contra: 1 }, { s: 'A', terceras: 1, contra: 1 }, 'fin'],
  },
  // ── Favoritas de la segunda tanda (ganchos2.js), algo más rápidas que el boceto ──
  aldea: {
    titulo: 'Sleepy Village', tituloEs: 'Aldea dormida', escena: 'sakura', variante: 'piano',
    tonica: 53, escala: 'MAY', compas: '6/8', bpm: 68, registro: 65,
    secciones: {
      intro: { acordes: ['Imaj7', 'IVmaj7'], bateria: 0, lead: 0 },
      A: {
        melodia: '4 - - 2 - 4 | 5 - - 3 - - | 4 - - 2 - 4 | 7 - - - - - |' +
                 '8 - 7 5 - 4 | 4 - - 3 - 1 | 2 - 3 5 - 4 | 2 - - - - -',
        acordes: ['Imaj7', 'IVmaj7', 'iii7', 'vi7', 'ii9', 'V7sus4', 'IVmaj7', 'Imaj7'],
      },
      // B: pasa al relativo menor y sube; el re♭ mayor prestado del 7.º compás es el momento mágico
      B: {
        melodia: '9 - - 7 - 5 | 6 - - 4 - - | 5 - - 7 - 9 | 9 - - 8 - - |' +
                 '8 - - 7 - 5 | 6 - - 4 - 2 | 4 - - 7 - - | 8 - - - 7 -',
        acordes: ['vi9', 'iii7', 'IVmaj7', 'Imaj7', 'ii9', 'iii7', 'bVImaj7', 'V7sus4'],
      },
      fin: { melodia: '4 - 3 2 - 1 | 0 - - - - - | 0 - - - - -', acordes: ['V7sus4', 'Imaj9', 'Imaj9'], rit: .35, final: 1 },
    },
    forma: ['intro', 'A', { s: 'A', terceras: 1 }, 'B', { s: 'A', contra: 1 }, { s: 'B', terceras: 1 },
      { s: 'A', contra: 1, parada: 1 }, { s: 'A', lead: { inst: 'guitarraBrillante', vel: .6 }, bateria: 0 }, { s: 'A', bateria: 0, oct: 1 },
      'B', { s: 'A', terceras: 1 }, { s: 'A', terceras: 1, contra: 1 }, 'fin'],
  },

  fideos: {
    titulo: 'Neon Noodles', tituloEs: 'Fideos de neón', escena: 'neon', variante: 'neon',
    tonica: 48, escala: 'DOR', compas: '4/4', bpm: 74, registro: 60,
    variantes: { neon: { lead: { inst: 'guitarraBrillante', vel: .7 }, arp: { modo: 'harp', inst: 'piano', vel: .045 } } },
    secciones: {
      intro: { acordes: ['i9', 'IV13'], bateria: 0, lead: 0 },
      A: {
        melodia: '2 - 4 - 6 - 7 - | 8 - - - 7 - 5 - | 6 - 5 - 4 - 3 - | 4 - - - _ _ _ _ |' +
                 '2 - 4 - 6 - 7 9 | 8 - - - 7 - 5 - | 6 - 4 - 2 - 4 - | 3 - - - 1 - - -',
        acordes: ['i9', 'IV13', 'bVIImaj7', 'v9', 'i9', 'IV13', 'bVImaj7', 'V7sus4'],
      },
      // B: más aguda y luminosa (mi♭ mayor), baja por la bemol mayor prestado y vuelve al tema
      B: {
        melodia: '9 - - - 8 - 6 - | 8 - - - 7 - 5 - | 9 - - - 11 - 9 - | 7 - - - _ _ _ _ |' +
                 '9 - - - 7 - 4 - | 6 - - - 4 - 3 - | 2 - 3 - 4 - 6 - | 4 - - - _ _ _ _',
        acordes: ['bIIImaj7', 'bVIImaj7', 'bIIImaj7', 'IV9', 'bVImaj7', 'v9', 'iv9', 'V7sus4'],
      },
      fin: { melodia: '2 - 1 - 0 - - - | 0 - - - - - - -', acordes: ['bVImaj7', 'i9'], rit: .3, final: 1 },
    },
    forma: ['intro', 'A', { s: 'A', terceras: 1 }, 'B', { s: 'A', contra: 1 }, { s: 'B', terceras: 1, parada: 1 },
      { s: 'A', lead: 'koto', bateria: 0 }, { s: 'A', terceras: 1, contra: 1 }, 'fin'],
  },
};

// ── Favoritas de la tercera tanda (ganchos3.js) como temas completos ─────────────
// La parte A es la del gancho votado; aquí se añaden intro, parte B, final y forma.
const { GANCHOS3 } = require('./ganchos3');
const GUITARRA_PAUSA = { inst: 'guitarraBrillante', vel: .6 };
const FORMA_4 = (pausa, inicio = ['A', { s: 'A', terceras: 1 }]) => ['intro', ...inicio, 'B', { s: 'A', contra: 1 },
  { s: 'B', terceras: 1, parada: 1 }, { s: 'A', lead: pausa, bateria: 0 }, { s: 'A', terceras: 1, contra: 1 }, 'fin'];
function completar(id, { intro, B, Bac, fin, finAc, forma, rit = .3 }) {
  const g = GANCHOS3[id];
  CANCIONES[id] = Object.assign({}, g, { gancho: undefined, forma, secciones: {
    intro: { acordes: intro, bateria: 0, lead: 0 },
    A: g.secciones.A,
    B: { melodia: B, acordes: Bac },
    fin: { melodia: fin, acordes: finAc, rit, final: 1 },
  } });
}
// B: sube por el IV con notas largas hasta el re agudo y baja tranquila
completar('rocio', { intro: ['Imaj9', 'IVmaj9'],
  B: '9 - - - 7 - 5 - | 6 - - - 4 - - - | 7 - - - 8 - 9 - | 11 - - - 9 - - - |' +
     '10 - - - 9 - 7 - | 8 - - - 6 - 4 - | 5 - 4 3 2 - 1 - | 1 - - - _ _ _ _',
  Bac: ['IVmaj7', 'iii7', 'vi9', 'Imaj9', 'IVmaj9', 'iii7', 'ii9', 'V7sus4'],
  fin: '1 - - - 0 - - - | 0 - - - - - - -', finAc: ['iv6', 'Imaj9'], forma: FORMA_4(GUITARRA_PAUSA) });
// B (6/8): baja desde el fa♯ agudo y pasa por un do mayor prestado
completar('festival', { intro: ['Imaj7', 'IVmaj7'],
  B: '9 - - 8 - 7 | 5 - - 4 - 5 | 9 - - 8 - 7 | 6 - - - - - |' +
     '7 - - 8 - 9 | 10 - - 8 - 7 | 5 - - 4 - 3 | 4 - - - - -',
  Bac: ['vi9', 'IVmaj7', 'vi9', 'iii7', 'IVmaj9', 'bVIImaj7', 'ii9', 'V7sus4'],
  fin: '1 - 2 1 - 0 | 0 - - - - - | 0 - - - - -', finAc: ['V7sus4', 'Imaj9', 'Imaj9'], rit: .35,
  forma: ['intro', 'A', { s: 'A', terceras: 1 }, 'B', { s: 'A', contra: 1 }, { s: 'B', terceras: 1 },
    { s: 'A', contra: 1, parada: 1 }, { s: 'A', lead: GUITARRA_PAUSA, bateria: 0 }, { s: 'A', bateria: 0, oct: 1 },
    'B', { s: 'A', terceras: 1 }, { s: 'A', terceras: 1, contra: 1 }, 'fin'] });
// B: el gato se estira; sol mayor prestado y notas largas
completar('gato', { intro: ['i9', 'IV9'],
  B: '7 - - - 4 - - - | 6 - - - 5 - - - | 7 - - - 9 - 11 - | 10 - - - - - _ _ |' +
     '9 - - - 8 - 6 - | 7 - - - 5 - 4 - | 6 - 4 - 3 - 1 - | 0 - - - _ _ _ _',
  Bac: ['bVImaj7', 'bVIImaj7', 'bVImaj7', 'IV9', 'bIIImaj7', 'IV9', 'v9', 'V7sus4'],
  fin: '2 - 1 - 0 - - - | 0 - - - - - - -', finAc: ['IV9', 'i9'], forma: FORMA_4(GUITARRA_PAUSA) });
// B: la cometa sube (escala «yo») hasta el la agudo y vuelve planeando
completar('cometa', { intro: ['i9', 'IV9'],
  B: '8 - - - 7 - 4 - | 5 - - - 4 - 3 - | 8 - - - 10 - 11 - | 10 - - - - - _ _ |' +
     '11 - - - 10 - 8 - | 7 - - - 5 - 4 - | 3 - 4 - 7 - 4 - | 1 - - - _ _ _ _',
  Bac: ['bIIImaj7', 'IV9', 'bIIImaj7', 'bVIImaj9', 'i9', 'IV9', 'v11', 'V7sus4'],
  fin: '1 - 3 - 0 - - - | 0 - - - - - - -', finAc: ['bVIImaj9', 'i9'], forma: FORMA_4({ inst: 'koto', vel: .9 }) });
// B: se abre a la♭ mayor (las luces de la calle) y vuelve por el iv
completar('recreativos', { intro: ['i9', 'bVImaj7'],
  B: '9 - - - 8 - 6 - | 8 - - - 7 - 4 - | 7 - - - 9 - 11 - | 10 - - - - - _ _ |' +
     '10 - - - 9 - 7 - | 8 - - - 6 - 4 - | 5 - 4 2 0 - 2 - | 1 - - - 4 - - -',
  Bac: ['bIIImaj7', 'bVII6', 'bVImaj7', 'bIIImaj7', 'iv9', 'i9', 'bVImaj7', 'V7'],
  fin: '2 - 1 - 0 - - - | 0 - - - - - - -', finAc: ['bVImaj7', 'i9'], forma: FORMA_4({ inst: 'koto', vel: .9 }) });
// B: más cantada, con un si7 de paso que empuja hacia el final de la frase
completar('huerto', { intro: ['Imaj7', 'IVmaj7'],
  B: '5 - - - 3 - 2 - | 1 - - - 2 - 4 - | 7 - - - 6 - 4 - | 4 - - - _ _ 7 8 |' +
     '9 - - - 8 - 7 - | 8 - - - 5 - - - | 8 - - - 5 - 4 - | 3 - - - _ _ _ _',
  Bac: ['IVmaj7', 'iii7', 'vi9', 'Imaj7', 'IVmaj9', 'II7', 'V13', 'V7sus4'],
  fin: '2 - 1 - 0 - - - | 0 - - - - - - -', finAc: ['IVmaj7', 'Imaj9'],
  forma: FORMA_4(GUITARRA_PAUSA, [{ s: 'A', contra: 1 }, { s: 'A', terceras: 1, contra: 1 }]) });
// B: si♭ mayor, ritmo distinto al tema (empieza a contratiempo), como mirar por la ventanilla
completar('tren', { intro: ['i9', 'bVImaj7#11'],
  B: '7 - 8 9 - - 8 7 | 8 - - - _ _ 6 7 | 9 - 8 7 - - 9 11 | 10 - - - - - _ _ |' +
     '10 - 9 7 - - 5 4 | 6 - - - 4 - 2 - | 3 - 4 5 4 - 2 - | 1 - - - 4 - - -',
  Bac: ['bIIImaj7', 'bVII13', 'bVImaj7', 'bIIImaj7', 'iv9', 'i9', 'bVImaj7', 'V7'],
  fin: '2 - 1 - 0 - - - | 0 - - - - - - -', finAc: ['iv9', 'i9'], forma: FORMA_4(GUITARRA_PAUSA) });

// ── Versiones de noche ──────────────────────────────────────────────────────
// Para cada tema completo hay una «Night Version»: un 8 % más lenta (mínimo 64 bpm), batería de escobillas,
// sonido más apagado y con más reverb, y en una charca nocturna. En el vídeo van en la segunda
// mitad (de noche), nunca pegadas a su versión de día.
const { VARIANTES } = require('./variantes');
const CHARCA_NOCHE = { estanque: 'farolillos', sakura: 'farolillos', lluvia: 'lluvia', farolillos: 'farolillos', neon: 'neon' };
function versionNoche(c) {
  const VB = VARIANTES[c.variante], propia = (c.variantes || {})[c.variante] || {};
  const mez = Object.assign({}, VB.mezcla, propia.mezcla || {});
  const noche = Object.assign({}, propia, {
    bpm: Math.max(64, Math.round(c.bpm * .92)),   // nunca por debajo de 64 (ver GUSTOS.md)
    bateria: { kit: 'noche', vel: .5 },
    adornos: { inst: 'campana', vel: .025, prob: .2 },
    mezcla: Object.assign({}, mez, { lp: Math.round((mez.lp || 4000) * .72), rev: (mez.rev || .26) + .08, eco: (mez.eco || .2) + .04,
      sala: Math.min(.92, (mez.sala || .8) + .06), vinilo: (mez.vinilo || .8) * 1.15, duck: .2 }),
  });
  return Object.assign({}, c, {
    id: c.id + 'Noche', titulo: c.titulo + ' (Night Version)', tituloEs: c.tituloEs + ' (versión noche)',
    escena: CHARCA_NOCHE[c.escena] || c.escena, noche: true,
    variantes: Object.assign({}, c.variantes, { [c.variante]: noche }),
  });
}
for (const [id, c] of Object.entries(CANCIONES)) {
  if (c.gancho || c.noche) continue;
  c.id = id; const n = versionNoche(c); CANCIONES[n.id] = n;
}

for (const [id, c] of Object.entries(CANCIONES)) c.id = id;
// ideas del laboratorio de ganchos: se pueden renderizar igual que un tema (node render.js pista musgo)
const { GANCHOS } = require('./ganchos');
const { GANCHOS2 } = require('./ganchos2');
for (const [id, g] of Object.entries({ ...GANCHOS, ...GANCHOS2, ...GANCHOS3, ...require('./ganchos4').GANCHOS4, ...require('./ganchos5').GANCHOS5, ...require('./aventura').AVENTURA, ...require('./aventura2').AVENTURA2 })) if (!CANCIONES[id]) CANCIONES[id] = g;
module.exports = { CANCIONES, GANCHOS, GANCHOS2, GANCHOS3 };
