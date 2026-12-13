// «Last Call» (taberna, tema 8, cierre): cuerdas, violín suave y piano que se apagan despacio, con la lluvia volviendo al final.
// Sol mayor, 60 bpm. Motivo de la casa (B D C A) en notas largas. Melodía original.
'use strict';
const { INST } = require('./motor/sinte');
const { VARIANTES } = require('./variantes');
require('./taberna1');
INST.violinSuave = { osc: 'tri', a: .16, d: .6, s: .88, r: .5, lp: 2100, vib: [.2, .5, 4.9], arm2: .12, aliento: .02 };
INST.cuerdasLentas = { osc: 'sierra', a: .55, d: 1, s: .9, r: .9, lp: 2600, desafina: 10, voces: 4, vib: [.1, .6, 4.8] };
const SEC = {
  intro: { melodia: '', acordes: ['Imaj9', 'IVmaj9', 'vi9', 'V13'] },
  A: { melodia: '', frases: [
      '1:B4:2 3:D5:1.5 4.5:C5:.5',                                     // Gmaj9 · el motivo, largo
      '1:A4:1.5 2.5:B4:.5 3:E5:2',                                     // Cmaj9
      '1:D5:1.5 2.5:F#5:.5 3:A5:1 4:G5:.5 4.5:F#5:.5',                 // Bm7
      '1:E5:1.5 2.5:D5:.5 3:B4:1 4:G4:1',                              // Em9
      '1:A4:1 2:C5:.5 2.5:E5:.5 3:G5:1.5 4.5:F#5:.5',                  // Am9
      '1:F#5:1 2:E5:.5 2.5:D5:.5 3:C5:1.5 4.5:B4:.5',                  // D13
      '1:D5:2 3:B4:1 4:A4:1',                                          // Gmaj9
      '1:A4:2 3:G4:1.5 4.5:F#4:.5',                                    // D7sus4 · pide resolver
    ], acordes: ['Imaj9', 'IVmaj9', 'iii7', 'vi9', 'ii9', 'V13', 'Imaj9', 'V7sus4'] },
  B: { melodia: '', frases: [
      '1:E5:1.5 2.5:G5:.5 3:B5:2',                                     // Cmaj9
      '1:A5:1.5 2.5:F#5:.5 3:D5:1 4:E5:.5 4.5:F#5:.5',                 // D13
      '1:D5:1 2:F#5:1 3:A5:1.5 4.5:G5:.5',                             // Bm7
      '1:G5:1.5 2.5:F#5:.5 3:E5:1 4:B4:1',                             // Em9
      '1:C5:1 2:E5:1 3:G5:1.5 4.5:F#5:.5',                             // Cmaj9
      '1:E5:1.5 2.5:D5:.5 3:C5:1.5 4.5:B4:.5',                         // Am9
      '1:A4:1 2:C5:.5 2.5:D5:.5 3:F#5:2',                              // D13
      '1:B4:3',                                                         // Gmaj9 · reposo
    ], acordes: ['IVmaj9', 'V13', 'iii7', 'vi9', 'IVmaj9', 'ii9', 'V13', 'Imaj9'] },
  puente: { melodia: '', acordes: ['IVmaj9', 'iv6', 'Imaj9', 'V7sus4'] },
  fin: { melodia: '', frases: ['1:E5:2 3:D5:1 4:B4:1', '1:G4:4'], acordes: ['IVmaj7', 'Imaj9'], rit: .45, final: 1 },
};
const TEC = v => ({ inst: 'rhodes', vel: v, septimas: 1, novenas: 1, comp: 'jazz' });
const VIO = v => ({ inst: 'violinSuave', vel: v, pan: 0 });
const CUE = v => ({ inst: 'cuerdasLentas', vel: v });
const PIA = v => ({ modo: 'harp', inst: 'piano', vel: v, pan: 'abierto' });
const NADA = { lead: 0, terceras: 0, contra: 0, arp: 0, pad: 0, adornos: 0 };
VARIANTES.tabernaCierre = { ...VARIANTES.tabernaJazz, nombre: 'Taberna cierre', teclas: TEC(.05), bajo: 0, bateria: 0,
  mezcla: { ...VARIANTES.tabernaJazz.mezcla, rev: .4, sala: .88, amort: .45 } };
const TABERNA8 = { ultimaRonda: {
  titulo: 'Last Call', tituloEs: 'Última ronda', escena: 'taberna', variante: 'tabernaCierre',
  tonica: 43, escala: 'MAY', compas: '4/4', bpm: 60, registro: 72,
  secciones: SEC,
  forma: [
    { s: 'intro', ...NADA, bajo: 0, bateria: 0, teclas: TEC(.08), pad: CUE(.07), arp: PIA(.14) },
    { s: 'A', ...NADA, lead: VIO(.26), pad: CUE(.09), arp: PIA(.12), bajo: { modo: 'drone', inst: 'bajoSub', vel: .22 } },
    { s: 'A', ...NADA, lead: VIO(.29), pad: CUE(.11), arp: PIA(.13), bajo: { modo: 'drone', inst: 'bajoSub', vel: .24 } },
    { s: 'B', ...NADA, lead: VIO(.32), pad: CUE(.13), arp: PIA(.15), bajo: { modo: 'drone', inst: 'bajoSub', vel: .26 } },
    { s: 'puente', ...NADA, pad: CUE(.1), arp: PIA(.16), bajo: { modo: 'drone', inst: 'bajoSub', vel: .22 } },
    { s: 'B', ...NADA, lead: VIO(.34), pad: CUE(.15), arp: PIA(.15), bajo: { modo: 'drone', inst: 'bajoSub', vel: .26 } },
    { s: 'fin', ...NADA, lead: VIO(.26), pad: CUE(.1), arp: PIA(.1), bajo: { modo: 'drone', inst: 'bajoSub', vel: .2 } },
  ],
} };
for (const [id, c] of Object.entries(TABERNA8)) c.id = id;
module.exports = { TABERNA8 };
