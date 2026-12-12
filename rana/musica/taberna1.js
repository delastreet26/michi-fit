// «Neon Nightcap» (taberna cyberpunk-steampunk, tema 1): lofi-jazz de bar. Rhodes, contrabajo y escobillas, con
// un pad de neón casi inaudible y el vinilo crepitando. Do mayor, 78 bpm, con swing. Melodía original.
// Motivo de la casa (4 notas: 2 4 3 1) que reaparece, transformado, en cada tema del álbum.
// Se renderiza con: node render-taberna.js
'use strict';
const { INST } = require('./motor/sinte');
const { VARIANTES } = require('./variantes');

// contrabajo: cuerda pulsada redonda y oscura
INST.contrabajo = { osc: 'cuerda', eco: 0, sost: 1.5, brillo: .18, cuerpo: .6, r: .15, lp: 800 };
// piano eléctrico solista: el Rhodes de siempre, algo más largo para cantar la melodía
INST.rhodesLead = { ...INST.rhodes, d: 2.8, s: .3, lp: 3600, drive: 1.4 };

const M = '2 - 4 - 3 - 1 -';   // motivo de la casa
const SEC = {
  intro: { melodia: '', acordes: ['ii9', 'V13', 'Imaj9', 'vi9'] },
  A: { melodia:
      '_ _ 2 - 4 3 1 - | 2 - - - _ _ 0 1 | 2 - 4 - 6 - 5 - | 4 - - - - - _ _ |' +
      '_ _ 6 - 4 5 4 - | 3 - 1 - 2 - - - | 4 - 3 - 1 - 0 - | 1 - - - - - _ _ |',
    acordes: ['ii9', 'V13', 'Imaj9', 'vi9', 'IVmaj9', 'iii7', 'ii9', 'V7b13'] },
  B: { melodia:
      '4 - - 6 - 7 - 8 | 7 - - - 6 5 4 - | 5 - - 7 - 9 - 7 | 8 - - - - - _ _ |' +
      '9 - 8 - 7 - 5 - | 6 - - 4 - 5 - 3 | 4 - 2 - 3 - 1 - | 2 - - - - - _ _ |',
    acordes: ['IVmaj9', 'iii7', 'vi9', 'II7', 'ii9', 'V13', 'Imaj9', 'bVII9'] },
  puente: { melodia: '_ _ _ _ 2 - 4 -  | 3 - - - - - - -  | _ _ _ _ 4 - 6 - | 5 - - - - - - -',
    acordes: ['bVImaj7', 'V7', 'bVImaj7', 'Imaj9'] },
  fin: { melodia: '4 - 3 - 1 - - - | 0 - - - - - - -', acordes: ['ii9', 'Imaj9'], rit: .3, final: 1 },
};

const TEC = v => ({ inst: 'rhodes', vel: v, septimas: 1, novenas: 1 });
const LEAD = v => ({ inst: 'rhodesLead', vel: v, pan: 0 });
const BAJO = v => ({ modo: 'lofi', inst: 'contrabajo', vel: v });
const NADA = { lead: 0, terceras: 0, contra: 0, arp: 0, pad: 0, adornos: 0 };

VARIANTES.tabernaJazz = {
  nombre: 'Taberna jazz', tempo: 1,
  lead: LEAD(.3), terceras: 0, contra: { inst: 'campana', vel: .03, pan: .3 },
  arp: 0, pad: { inst: 'neonPad', vel: .03 },
  teclas: TEC(.085), bajo: BAJO(.46), bateria: { kit: 'suave', vel: .5 },
  adornos: { inst: 'campana', vel: .025, prob: .25 },
  mezcla: { duck: .22, duckSuelta: .2, chorus: .35, lpBat: 5200, abrir: 380, rev: .3, sala: .8, amort: .5, eco: .18, ecoFb: .3, lp: 4200, swing: .3, humano: 1, cinta: 1, vinilo: 1 },
};

const TABERNA1 = { neonNightcap: {
  titulo: 'Neon Nightcap', tituloEs: 'Copa de neón', escena: 'taberna', variante: 'tabernaJazz',
  tonica: 48, escala: 'MAY', compas: '4/4', bpm: 78, registro: 72,
  secciones: SEC,
  forma: [
    { s: 'intro', ...NADA, bajo: 0, bateria: 0, teclas: TEC(.09) },
    { s: 'A', ...NADA, lead: LEAD(.27), bajo: BAJO(.4), bateria: { kit: 'suave', vel: .4 } },
    { s: 'A', ...NADA, lead: LEAD(.3), pad: { inst: 'neonPad', vel: .03 } },
    { s: 'B', ...NADA, lead: LEAD(.3), contra: { inst: 'campana', vel: .04, pan: .3 }, pad: { inst: 'neonPad', vel: .035 }, bateria: { kit: 'lofi', vel: .6 } },
    { s: 'puente', ...NADA, bajo: BAJO(.36), bateria: { kit: 'suave', vel: .3 }, pad: { inst: 'neonPad', vel: .04 } },
    { s: 'A', ...NADA, lead: LEAD(.32), contra: { inst: 'campana', vel: .035, pan: .3 }, bateria: { kit: 'lofi', vel: .62 } },
    { s: 'B', ...NADA, lead: LEAD(.32), contra: { inst: 'campana', vel: .04, pan: .3 }, pad: { inst: 'neonPad', vel: .04 }, bateria: { kit: 'lofi', vel: .64 } },
    { s: 'fin', ...NADA, lead: LEAD(.26), bajo: BAJO(.34), bateria: { kit: 'suave', vel: .3 } },
  ],
} };
for (const [id, c] of Object.entries(TABERNA1)) c.id = id;
module.exports = { TABERNA1 };
