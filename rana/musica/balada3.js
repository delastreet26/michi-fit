// «Edge of Shadow» (El filo de la sombra): tercera pieza, continúa «Ember Light» (que acaba en mi menor).
// Misma tonalidad (mi menor / sol mayor) pero textura muy distinta: violín que da paso de golpe a un rock marcado,
// cuerdas staccato, riff rápido de sinte, cortes secos, estribillo denso con órgano y bajo en octavas, y una parte
// final a medio tiempo con piano eléctrico y pad filtrado. Melodías originales. Se renderiza con: node render-balada.js sombra
'use strict';
const { INST } = require('./motor/sinte');
require('./balada'); require('./balada2');
const { VARIANTES } = require('./variantes');

// mi menor: E=0 F#=1 G=2 A=3 B=4 C=5 D=6 E'=7 ... (registro: mi 4)
const SEC = {
  intro: { melodia:
      '9 - - - 7 - - 5 | 4 - - - 2 - - 4 | 8 - - - 6 - - 4 | 5 - - 7 - - 9 - |',
    acordes: ['i', 'iv', 'v', 'bVI'] },
  // estrofa: Am · Em · Bm · C (dos veces), frases cortas con silencios de rock
  V: { melodia:
      '7 - 5 7 9 - 7 5 | 4 - 2 4 7 - 4 - | 4 - 6 8 - 6 4 - | 5 - 7 9 - - 7 - |' +
      '7 - 5 7 10 - 9 7 | 9 - 7 4 2 - 4 7 | 8 - 6 4 6 - 8 - | 9 - - - 7 - 5 - |',
    acordes: ['iv', 'i', 'v', 'bVI', 'iv', 'i', 'v', 'bVI'] },
  // puente: Em · Bm · C · D, sube hacia el estribillo
  P: { melodia:
      '4 - - 7 - - 9 - | 8 - - 11 - - 9 - | 9 - 7 9 12 - - - | 13 - 11 - 10 - - 8 |' +
      '9 - - 11 - - 14 - | 13 - 11 - 8 - 11 - | 12 - 11 9 - 7 9 - | 10 - - 13 - - - - |',
    acordes: ['i', 'v', 'bVI', 'bVII', 'i', 'v', 'bVI', 'bVII'] },
  // estribillo: G · Em · Bm · C
  R: { melodia:
      '9 - 11 - 13 - 11 9 | 7 - - 9 - 11 - - | 8 - 11 - 13 - - 11 | 12 - - 11 - 9 - - |' +
      '9 - 11 - 13 - 14 - | 14 - - 13 - 11 - 9 | 8 - 11 - 13 - 11 - | 12 - - - 9 - - - |',
    acordes: ['bIII', 'i', 'v', 'bVI', 'bIII', 'i', 'v', 'bVI'] },
  // solo sobre el estribillo
  S: { melodia:
      '13 - - - 14 - 13 11 | 9 - - 11 - - 14 - | 14 - - - 13 - 11 - | 14 - 12 - 11 - 9 - |' +
      '13 - - 14 - 13 - - | 14 - - 13 - 11 - 9 | 11 - 13 - 14 - 13 11 | 12 - - - 9 - - - |',
    acordes: ['bIII', 'i', 'v', 'bVI', 'bIII', 'i', 'v', 'bVI'] },
  // parte final a medio tiempo: G · Em · Bm · C en bucle
  M: { melodia:
      '9 - - - 11 - - - | 9 - - - 7 - - - | 8 - - - 11 - - - | 12 - - - 11 - 9 - |' +
      '9 - - - 11 - - - | 14 - - - 11 - - 9 | 11 - - - 8 - - - | 7 - - - - - - - |',
    acordes: ['bIII', 'i', 'v', 'bVI', 'bIII', 'i', 'v', 'bVI'] },
  corte: { melodia: '_ _ _ _ _ _ _ _ | _ _ _ _ _ _ _ _', acordes: ['i', 'i'] },
  vacio: { melodia: '', acordes: ['i'] },
  fin: { melodia: '4 - - - 0 - - - | 0 - - - - - - -', acordes: ['v', 'i'], rit: .35, final: 1 },
};
const NADA = { terceras: 0, contra: 0, bajo: 0, bateria: 0, teclas: 0, arp: 0, pad: 0, lead: 0 };
const violin = v => ({ inst: 'violinSuave', vel: v * 1.15, pan: 0 });
const violines = v => ({ inst: 'violinesSuaves', vel: v, pan: .3 });
const sat = v => ({ inst: 'leadSat', vel: v, pan: 0 });
const guit = v => ({ inst: 'guitElec', vel: v, pan: -.25 });
const kit = (k, v) => ({ kit: k, vel: v });
const golpes = v => ({ inst: 'cuerdasCortas', vel: v, septimas: 1 });          // cuerdas staccato: golpes secos en 1 y en la 4.ª corchea
const riff = v => ({ modo: '16', inst: 'pulso25', vel: v, pan: .3 });            // riff rápido de sinte
const corcheas = v => ({ modo: 'bounce', inst: 'bajoRock', vel: v });
const aguda = v => ({ inst: 'cuerdas', vel: v });                                   // cuerdas de ensemble, más mordientes

// rock: lo que suena en las estrofas
const rock = (v, extra = {}) => ({ ...NADA, lead: violin(.3), bajo: corcheas(.4 + v * .06), bateria: kit('jrpg', .5 + v * .1), teclas: golpes(.1 + v * .02),
  arp: riff(.045), pad: aguda(.06), contra: golpes(.06), ...extra });
// denso: puente y estribillo (órgano distorsionado de colchón largo, brass, octavas graves)
const denso = (v, extra = {}) => ({ ...NADA, lead: sat(.28 + v * .08), bajo: corcheas(.46 + v * .06), bateria: kit('jrpg', .6 + v * .1),
  pad: { inst: 'organoRock', vel: .09 + v * .03 }, teclas: { inst: 'metales', vel: .05 + v * .02, septimas: 1 }, terceras: guit(.1 + v * .04), arp: riff(.05), ...extra });
// calma a medio tiempo: piano eléctrico y pad filtrado
const calma = (v, extra = {}) => ({ ...NADA, lead: violin(.24), bajo: { modo: 'drone', inst: 'bajoSub', vel: .28 }, teclas: { inst: 'rhodes', vel: .1, septimas: 1, novenas: 1 },
  pad: { inst: 'cuerdasLentas', vel: .08 }, bateria: v ? kit('suave', .3) : 0, ...extra });

VARIANTES.balada3 = {
  nombre: 'Rock sinfónico', tempo: 1,
  lead: violin(.3), terceras: violines(.1), contra: golpes(.06), arp: riff(.045), pad: aguda(.06), bajo: corcheas(.4),
  bateria: kit('jrpg', .5), teclas: golpes(.1), adornos: null,
  mezcla: { duck: 0, chorus: .35, rev: .26, sala: .78, amort: .5, eco: .1, ecoFb: .2, lp: 9000, swing: 0, humano: .5, cinta: 0, vinilo: 0 },
};

const BALADA3 = { filoDeSombra: {
  titulo: 'Edge of Shadow', tituloEs: 'El filo de la sombra', escena: 'estanque', variante: 'balada3',
  tonica: 52, escala: 'MEN', compas: '4/4', bpm: 88, registro: 64,
  secciones: SEC,
  forma: [
    // violín solo sobre el mi menor en que acabó la canción anterior… y de golpe entra el rock
    { s: 'intro', ...NADA, lead: violin(.26), pad: { inst: 'cuerdasLentas', vel: .09 }, bajo: { modo: 'drone', inst: 'bajoSub', vel: .26 } },
    { s: 'V', ...rock(0) },
    { s: 'V', ...rock(1, { terceras: violines(.09), contra: guit(.07) }) },
    { s: 'corte', ...NADA, teclas: golpes(.18) },
    { s: 'vacio', ...NADA },
    { s: 'P', ...denso(0) },
    { s: 'R', ...denso(1) },
    { s: 'R', ...denso(1.5, { terceras: violines(.1) }) },
    { s: 'S', ...denso(1.5, { lead: { inst: 'leadSat', vel: .34 }, terceras: 0 }) },
    // aterrizaje a medio tiempo
    { s: 'M', ...calma(0) },
    // segundo asalto
    { s: 'V', ...rock(1) },
    { s: 'V', ...rock(2, { terceras: violines(.1), contra: guit(.08) }) },
    { s: 'P', ...denso(1) },
    { s: 'corte', ...NADA, teclas: golpes(.2) },
    { s: 'vacio', ...NADA },
    { s: 'R', trans: 2, ...denso(2) },
    { s: 'R', trans: 2, ...denso(2.5, { terceras: sat(.14) }) },
    { s: 'S', trans: 2, ...denso(2.5, { lead: { inst: 'leadSat', vel: .36 }, terceras: 0 }) },
    // final: medio tiempo, cada vez más sereno
    { s: 'M', ...calma(1) },
    { s: 'M', ...calma(1, { lead: violin(.22), bateria: 0, teclas: { inst: 'rhodes', vel: .09, septimas: 1, novenas: 1 } }) },
    { s: 'M', ...calma(0, { lead: violin(.2), pad: { inst: 'cuerdasLentas', vel: .09 } }) },
    { s: 'fin', ...NADA, bajo: { modo: 'drone', inst: 'bajoSub', vel: .26 }, pad: { inst: 'cuerdasLentas', vel: .1 }, contra: { inst: 'chelo2', vel: .1, pan: -.3 } },
  ],
} };
for (const [id, c] of Object.entries(BALADA3)) c.id = id;
module.exports = { BALADA3 };
