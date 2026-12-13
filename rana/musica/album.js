// Álbum de la taberna, temas 9–18: canciones generadas con compositor.js a partir de una ficha (tonalidad, progresiones, instrumentos).
// Cada una tiene forma en olas (gancho · calma · estribillo · interludio · solo · pico · calma · solo 2 · final), pensada para escuchar de fondo.
'use strict';
const { INST } = require('./motor/sinte');
const { VARIANTES } = require('./variantes');
require('./taberna1'); require('./taberna2'); require('./taberna3'); require('./taberna4'); require('./taberna5'); require('./taberna6'); require('./taberna7');
const { frases } = require('./compositor');

// familias de progresiones (grados romanos respecto a la tónica)
const PROG = {
  menorA: ['i9', 'IV13', 'i9', 'IV13', 'bVImaj7', 'bVII13', 'iiø', 'V7b9'],
  menorB: ['bVImaj7', 'bVII13', 'i9', 'iv9', 'bVImaj7', 'bVII13', 'iiø', 'V7b9'],
  menorA2: ['i9', 'bVImaj7', 'iv9', 'V7b9', 'i9', 'bIIImaj7', 'iiø', 'V7b9'],
  menorB2: ['bVImaj7', 'bVII13', 'bIIImaj7', 'iv9', 'bVImaj7', 'bVII13', 'iiø', 'V7b9'],
  mayorA: ['Imaj9', 'VI7b9', 'ii9', 'V13', 'Imaj9', 'IVmaj9', 'iii7', 'VI7b9'],
  mayorB: ['IVmaj9', 'iv6', 'Imaj9', 'VI7b9', 'ii9', 'V13', 'Imaj9', 'V7b13'],
  mayorA2: ['Imaj9', 'iii7', 'IVmaj9', 'V13', 'Imaj9', 'vi9', 'ii9', 'V7b13'],
  mayorB2: ['IVmaj9', 'V13', 'iii7', 'VI7b9', 'ii9', 'V13', 'Imaj9', 'Imaj9'],
};
const NADA = { lead: 0, terceras: 0, contra: 0, arp: 0, pad: 0, adornos: 0 };
const BAJO = v => ({ modo: 'walk', inst: 'contrabajo', vel: v });
const PAD = v => ({ inst: 'neonPad', vel: v });
const CHISPA = v => ({ modo: '16', inst: 'chispa', vel: v, pan: .3 });
const BAT = v => ({ kit: 'lofi', vel: v });
const JAZZ = v => ({ kit: 'jazz', vel: v });
const L = (inst, v, pan = 0) => ({ inst, vel: v, pan });
const DOB = (inst, v, oct = 1, pan = .28) => ({ inst, vel: v, oct, pan });

// ficha: { id, titulo, tituloEs, tonica, escala, bpm, A, B, semilla, rango:[lo,hi], l1,l2,l3 (instrumentos), v1,v2,v3 (volúmenes), dob1, dob2, teclas, energia, lluvia, gramofono }
function cancion(F) {
  const [lo, hi] = F.rango, T = F.tonica, E = F.escala, s = F.semilla;
  const f = (acordes, k, rol, dens, gancho = false) => frases({ tonica: T, escala: E, acordes, semilla: s * 100 + k, rol, densidad: dens, lo, hi, gancho });
  const SEC = {
    intro: { melodia: '', acordes: F.A.slice(0, 4) },
    A: { melodia: '', frases: f(F.A, 1, 'tema', 'media', true), acordes: F.A },
    B: { melodia: '', frases: f(F.B, 2, 'estribillo', 'media'), acordes: F.B },
    S1: { melodia: '', frases: f(F.A, 3, 'solo', 'viva'), acordes: F.A },
    S2: { melodia: '', frases: f(F.A, 4, 'solo', 'media'), acordes: F.A },
    interludio: { melodia: '', acordes: F.A },
    fin: { melodia: '', frases: [f(F.B.slice(6, 7), 5, 'tema', 'calma', false)[0], `1:${require('./compositor').nom(Math.round((lo + hi) / 2) - ((Math.round((lo + hi) / 2) - T) % 12 + 12) % 12)}:3.5`], acordes: [F.B[6], F.B[6].match(/^[a-zA-Z]*/)[0] ? (F.escala === 'MEN' || F.A[0][0] === 'i' ? 'i9' : 'Imaj9') : 'Imaj9'], rit: .3, final: 1 },
  };
  const TEC = v => ({ inst: F.teclas || 'rhodes', vel: v, septimas: 1, novenas: 1, comp: 'jazz' });
  const e = F.energia || 1;
  const forma = [
    { s: 'intro', ...NADA, bajo: 0, bateria: 0, teclas: TEC(.1), pad: PAD(.03) },
    { s: 'A', ...NADA, lead: L(F.l1, F.v1), terceras: F.dob1 || 0, bajo: BAJO(.42), bateria: F.energia >= 1 ? BAT(.46) : JAZZ(.36) },
    { s: 'A', ...NADA, lead: L(F.l1, F.v1 * .75), bajo: BAJO(.3), bateria: JAZZ(.2), teclas: TEC(.06) },
    { s: 'B', ...NADA, lead: L(F.l2, F.v2), terceras: F.dob2 || 0, pad: PAD(.045), arp: CHISPA(.03), bajo: BAJO(.46), bateria: F.energia >= 1 ? BAT(.58) : JAZZ(.4) },
    { s: 'interludio', ...NADA, pad: PAD(.05), bajo: BAJO(.3), bateria: JAZZ(.2), teclas: TEC(.1) },
    { s: 'S1', ...NADA, lead: L(F.l3, F.v3), pad: PAD(.035), bajo: BAJO(.38), bateria: JAZZ(.34) },
    { s: 'B', ...NADA, lead: L(F.l2, F.v2 * 1.06), terceras: DOB(F.l3, F.v3 * .45, 0, .12), pad: PAD(.055), arp: CHISPA(.04), bajo: BAJO(.5), bateria: F.energia >= 1 ? BAT(.68) : JAZZ(.46) },
    { s: 'A', ...NADA, lead: L(F.l1, F.v1 * .7), pad: PAD(.03), bajo: BAJO(.24), bateria: JAZZ(.1), teclas: TEC(.06) },
    { s: 'S2', ...NADA, lead: L(F.l2, F.v2 * .92), terceras: F.dob2 || 0, pad: PAD(.04), bajo: BAJO(.4), bateria: JAZZ(.36) },
    { s: 'B', ...NADA, lead: L(F.l2, F.v2), terceras: DOB(F.l3, F.v3 * .45, 0, .12), pad: PAD(.06), arp: CHISPA(.04), bajo: BAJO(.48), bateria: F.energia >= 1 ? BAT(.62) : JAZZ(.42) },
    { s: 'fin', ...NADA, lead: L(F.l1, F.v1 * .9), bajo: BAJO(.34), bateria: JAZZ(.28) },
  ];
  VARIANTES['alb_' + F.id] = { ...VARIANTES.tabernaJazz, nombre: F.titulo, teclas: TEC(.07), bateria: JAZZ(.4), adornos: 0,
    mezcla: { ...VARIANTES.tabernaJazz.mezcla, swing: F.swing || .3, chorus: F.chorus != null ? F.chorus : .35, ...(F.gramofono ? { sala: .55, rev: .18 } : {}) } };
  return { id: F.id, titulo: F.titulo, tituloEs: F.tituloEs, escena: 'taberna', variante: 'alb_' + F.id, tonica: T, escala: E, compas: '4/4', bpm: F.bpm, registro: Math.round((lo + hi) / 2), secciones: SEC, forma };
}

const FICHAS = [
  { n: 9, id: 'cobreMedianoche', titulo: 'Midnight Copper Lounge', tituloEs: 'Salón de cobre a medianoche', tonica: 45, escala: 'MAY', bpm: 80, A: PROG.mayorA, B: PROG.mayorB, semilla: 91, rango: [64, 84],
    l1: 'rhodesLead', l2: 'vibra', l3: 'saxo', v1: .32, v2: .34, v3: .32, dob2: DOB('rhodesLead', .1, 1), energia: 1, lluvia: '64-92' },
  { n: 10, id: 'cenizaYLuna', titulo: 'Ash & Moonlight', tituloEs: 'Ceniza y luna', tonica: 41, escala: 'MEN', bpm: 72, A: PROG.menorA2, B: PROG.menorB2, semilla: 101, rango: [65, 84],
    l1: 'saxo', l2: 'saxo', l3: 'trompetaSordina', v1: .32, v2: .36, v3: .34, dob2: DOB('vibra', .09, 1), energia: .8, lluvia: '40-78,150-190' },
  { n: 11, id: 'tinteAzul', titulo: 'Blue Ink Alley', tituloEs: 'Callejón de tinta azul', tonica: 50, escala: 'MAY', bpm: 76, A: PROG.mayorA2, B: PROG.mayorB2, semilla: 111, rango: [62, 82],
    l1: 'guitLimpia', l2: 'guitLimpia', l3: 'rhodesLead', v1: .36, v2: .38, v3: .32, dob2: DOB('vibra', .08, 1), energia: .8, chorus: .5 },
  { n: 12, id: 'vaporDeBronce', titulo: 'Bronze Steam', tituloEs: 'Vapor de bronce', tonica: 48, escala: 'MEN', bpm: 70, A: PROG.menorA, B: PROG.menorB, semilla: 121, rango: [65, 85],
    l1: 'trompetaSordina', l2: 'trompetaSordina', l3: 'saxo', v1: .32, v2: .36, v3: .34, dob2: DOB('rhodesLead', .1, 1), energia: .8, lluvia: '70-100' },
  { n: 13, id: 'pianoDeLaBarra', titulo: 'The Bar Piano', tituloEs: 'El piano de la barra', tonica: 44, escala: 'MAY', bpm: 78, A: PROG.mayorA, B: PROG.mayorB2, semilla: 131, rango: [62, 84],
    l1: 'pianoLead', l2: 'pianoLead', l3: 'clarinete', v1: .34, v2: .38, v3: .32, dob2: DOB('vibra', .09, 1), energia: .8 },
  { n: 14, id: 'discoViejo', titulo: 'Old Record Waltz', tituloEs: 'Vals del disco viejo', tonica: 47, escala: 'MEN', bpm: 88, A: PROG.menorA2, B: PROG.menorB2, semilla: 141, rango: [66, 84],
    l1: 'clarinete', l2: 'clarinete', l3: 'pianoViejo', v1: .32, v2: .36, v3: .34, teclas: 'pianoViejo', swing: .36, energia: 1, gramofono: true },
  { n: 15, id: 'reflejoDeNeon', titulo: 'Neon Reflections', tituloEs: 'Reflejos de neón', tonica: 52, escala: 'MAY', bpm: 84, A: PROG.mayorA2, B: PROG.mayorB, semilla: 151, rango: [65, 86],
    l1: 'vibra', l2: 'vibra', l3: 'saxo', v1: .32, v2: .34, v3: .32, dob2: DOB('rhodesLead', .1, 0), energia: 1, lluvia: '90-120' },
  { n: 16, id: 'lunaCromada', titulo: 'Chrome Moon', tituloEs: 'Luna cromada', tonica: 42, escala: 'MEN', bpm: 68, A: PROG.menorA, B: PROG.menorB2, semilla: 161, rango: [64, 84],
    l1: 'rhodesLead', l2: 'saxo', l3: 'guitLimpia', v1: .32, v2: .34, v3: .36, dob2: DOB('vibra', .09, 1), energia: .7, lluvia: '30-70,120-160' },
  { n: 17, id: 'ultimoCliente', titulo: 'The Last Customer', tituloEs: 'El último cliente', tonica: 43, escala: 'MAY', bpm: 74, A: PROG.mayorA, B: PROG.mayorB, semilla: 171, rango: [62, 83],
    l1: 'guitLimpia', l2: 'trompetaSordina', l3: 'pianoLead', v1: .36, v2: .34, v3: .34, dob2: DOB('rhodesLead', .1, 0), energia: .7 },
  { n: 18, id: 'amanecerEnLaBarra', titulo: 'Dawn at the Counter', tituloEs: 'Amanecer en la barra', tonica: 49, escala: 'MAY', bpm: 64, A: PROG.mayorA2, B: PROG.mayorB2, semilla: 181, rango: [64, 85],
    l1: 'vibra', l2: 'rhodesLead', l3: 'saxo', v1: .32, v2: .34, v3: .3, dob2: DOB('vibra', .09, 1), energia: .6, lluvia: '110-170' },
];
const ALBUM = {}; for (const F of FICHAS) { ALBUM[F.id] = cancion(F); }
module.exports = { ALBUM, FICHAS };
