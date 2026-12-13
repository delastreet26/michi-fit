// «Brass & Gears» (taberna, tema 6): jazz de salón de los años 20 en un gramófono steampunk. Clarinete y piano viejo,
// contrabajo caminando y escobillas, a 96 bpm con swing marcado. Si bemol mayor. Motivo de la casa (D F Eb C). Melodía original.
// Se pasa por ambiente.py --gramofono para que suene a disco de 78 rpm.
'use strict';
const { INST } = require('./motor/sinte');
const { VARIANTES } = require('./variantes');
require('./taberna1');
INST.clarinete = { osc: 'pulso', w: .5, a: .035, d: .2, s: .85, r: .1, lp: 2100, vib: [.1, .5, 5], arm2: .1, aliento: .09, soplo: .02 };
INST.pianoViejo = { ...INST.piano, sost: 1.7, brillo: .3, fieltro: 1 };
const SEC = {
  intro: { melodia: '', acordes: ['I6', 'VI7b9', 'ii7', 'V7'] },
  A: { melodia: '', frases: [
      '1:D5:.5 1.5:F5:.5 2:Eb5:.5 2.5:C5:.5 3:D5:1.5 4.5:Bb4:.5',      // Bb6   · el motivo, sincopado
      '1:B4:1 2:D5:.5 2.5:F5:.5 3:Ab5:1 4:G5:.5 4.5:F5:.5',            // G7b9  · novena bemol (Ab)
      '1:Eb5:1.5 2.5:C5:.5 3:G4:1 4:C5:.5 4.5:Bb4:.5',                 // Cm7
      '1:A4:1.5 2.5:C5:.5 3:Eb5:1 4:D5:.5 4.5:C5:.5',                  // F7
      '1:D5:1 2:F5:.5 2.5:G5:.5 3:Bb5:1.5 4.5:A5:.5',                  // Bb6
      '1:G5:1 2:Bb5:.5 2.5:G5:.5 3:Eb5:1 4:D5:.5 4.5:Eb5:.5',          // Ebmaj7
      '1:G5:1.5 2.5:Eb5:.5 3:C5:1 4:Bb4:.5 4.5:A4:.5',                 // Cm7   · baja por semitonos
      '1:A4:.5 1.5:C5:.5 2:Eb5:1 3:F5:1.5 4.5:D5:.5',                  // F7
    ], acordes: ['I6', 'VI7b9', 'ii7', 'V7', 'I6', 'IVmaj7', 'ii7', 'V7'] },
  B: { melodia: '', frases: [
      '1:G5:.5 1.5:Bb5:.5 2:D6:1 3:C6:.5 3.5:Bb5:.5 4:G5:1',           // Ebmaj7
      '1:Gb5:1 2:Eb5:.5 2.5:C5:.5 3:Bb4:1 4:C5:.5 4.5:D5:.5',          // Ebm6  · giro menor
      '1:F5:1 2:G5:.5 2.5:Bb5:.5 3:A5:1 4:G5:.5 4.5:F5:.5',            // Bb6
      '1:B4:.5 1.5:D5:.5 2:F5:1 3:G5:1.5 4.5:F5:.5',                   // G7
      '1:Eb5:1 2:G5:1 3:Bb5:1.5 4.5:A5:.5',                            // Cm7
      '1:A5:1.5 2.5:G5:.5 3:Eb5:.5 3.5:C5:.5 4:A4:1',                  // F7
      '1:Bb4:.5 1.5:D5:.5 2:F5:.5 2.5:G5:.5 3:Bb5:2',                  // Bb6
      '1:A5:1 2:G5:.5 2.5:F5:.5 3:Eb5:1 4:D5:1',                       // F7
    ], acordes: ['IVmaj7', 'iv6', 'I6', 'VI7', 'ii7', 'V7', 'I6', 'V7'] },
  puente: { melodia: '', acordes: ['I6', 'VI7', 'ii7', 'V7'] },
  fin: { melodia: '', frases: ['1:C5:1.5 2.5:Eb5:.5 3:D5:1 4:C5:.5 4.5:Bb4:.5', '1:Bb4:3.5'], acordes: ['ii7', 'I6'], rit: .3, final: 1 },
};
const TEC = v => ({ inst: 'pianoViejo', vel: v, septimas: 1, novenas: 0, comp: 'jazz' });
const CLA = v => ({ inst: 'clarinete', vel: v, pan: -.05 });
const BAJO = v => ({ modo: 'walk', inst: 'contrabajo', vel: v });
const NADA = { lead: 0, terceras: 0, contra: 0, arp: 0, pad: 0, adornos: 0 };
VARIANTES.tabernaSalon = { ...VARIANTES.tabernaJazz, nombre: 'Taberna salón', adornos: 0, pad: 0, teclas: TEC(.11), bateria: { kit: 'jazz', vel: .5 },
  mezcla: { ...VARIANTES.tabernaJazz.mezcla, swing: .36, sala: .55, rev: .18, chorus: .1 } };
const TABERNA6 = { latonYEngranajes: {
  titulo: 'Brass & Gears', tituloEs: 'Latón y engranajes', escena: 'taberna', variante: 'tabernaSalon',
  tonica: 46, escala: 'MAY', compas: '4/4', bpm: 96, registro: 72,
  secciones: SEC,
  forma: [
    { s: 'intro', ...NADA, bajo: BAJO(.3), bateria: 0, teclas: TEC(.12) },
    { s: 'A', ...NADA, lead: CLA(.3), bajo: BAJO(.42), bateria: { kit: 'jazz', vel: .4 } },
    { s: 'A', ...NADA, lead: CLA(.32), bateria: { kit: 'jazz', vel: .5 } },
    { s: 'B', ...NADA, lead: CLA(.34), bateria: { kit: 'jazz', vel: .55 } },
    { s: 'puente', ...NADA, bajo: BAJO(.38), bateria: { kit: 'jazz', vel: .35 }, teclas: TEC(.14) },
    { s: 'A', ...NADA, lead: CLA(.33), bateria: { kit: 'jazz', vel: .52 } },
    { s: 'B', ...NADA, lead: CLA(.36), bateria: { kit: 'jazz', vel: .58 } },
    { s: 'fin', ...NADA, lead: CLA(.3), bajo: BAJO(.34), bateria: { kit: 'jazz', vel: .3 } },
  ],
} };
for (const [id, c] of Object.entries(TABERNA6)) c.id = id;
module.exports = { TABERNA6 };
