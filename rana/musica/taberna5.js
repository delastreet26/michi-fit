// «Chrome Dreams» (taberna, tema 5): vibráfono soñador sobre un lofi más cyberpunk. Mi bemol mayor, 70 bpm.
// Motivo de la casa (G Bb Ab F) en corcheas. Acordes lidios: II13 (F13) y bVII13 (Db13). Melodía original.
'use strict';
const { INST } = require('./motor/sinte');
const { VARIANTES } = require('./variantes');
require('./taberna1');
// vibráfono: seno con armónico inarmónico suave y trémolo del motor a ~5 Hz
INST.vibra = { osc: 'fm', ratio: 4, indice: .35, idxDec: .5, a: .003, d: 2.4, s: 0, r: .7, lp: 5200, trem: [.3, 5.2] };

const SEC = {
  intro: { melodia: '', acordes: ['Imaj9', 'II13', 'vi9', 'ii9'] },
  A: { melodia: '', frases: [
      '1:G5:.5 1.5:Bb5:.5 2:Ab5:.5 2.5:F5:.5 3:G5:1.5 4.5:D5:.5',        // Ebmaj9 · el motivo
      '1:A5:1 2:C6:.5 2.5:Bb5:.5 3:G5:1 4:A5:.5 4.5:Ab5:.5',             // F13    · lidio dominante; Ab→G
      '1:G5:1.5 2.5:Eb5:.5 3:D5:1 4:C5:.5 4.5:D5:.5',                    // Cm9
      '1:Eb5:1 2:F5:.5 2.5:Ab5:.5 3:C6:1.5 4.5:Bb5:.5',                  // Fm9
      '1:Ab5:1.5 2.5:G5:.5 3:Eb5:1 4:G5:.5 4.5:Ab5:.5',                  // Abmaj9
      '1:F5:1 2:Ab5:.5 2.5:B5:.5 3:Bb5:1.5 4.5:Ab5:.5',                  // Db13   · 13.ª (B = Cb)
      '1:G5:1 2:D5:.5 2.5:F5:.5 3:Bb5:1 4:A5:.5 4.5:Ab5:.5',             // Gm7
      '1:G5:1 2:E5:.5 2.5:Db5:.5 3:C5:1.5 4.5:E5:.5',                    // C7b9
    ], acordes: ['Imaj9', 'II13', 'vi9', 'ii9', 'IVmaj9', 'bVII13', 'iii7', 'VI7b9'] },
  B: { melodia: '', frases: [
      '1:C6:.5 1.5:Eb6:.5 2:D6:1 3:C6:.5 3.5:Bb5:.5 4:G5:1',             // Abmaj9
      '1:F5:.5 1.5:Ab5:.5 2:B5:1 3:Ab5:.5 3.5:F5:.5 4:Db5:.5 4.5:F5:.5', // Db13
      '1:G5:1 2:Bb5:1 3:D6:1.5 4.5:C6:.5',                               // Ebmaj9
      '1:E5:.5 1.5:G5:.5 2:Bb5:.5 2.5:Db6:1 3.5:C6:.5 4:Bb5:1',          // C7b9
      '1:Ab5:1 2:C6:1 3:Eb6:1 4:D6:.5 4.5:Db6:.5',                       // Fm9    · el punto más alto
      '1:D6:1 2:Ab5:.5 2.5:G5:.5 3:F5:1 4:Ab5:.5 4.5:G5:.5',             // Bb13
      '1:G5:1.5 2.5:Bb5:.5 3:D6:2',                                      // Ebmaj9
      '1:Bb5:2',                                                         // Ebmaj9 · reposo
    ], acordes: ['IVmaj9', 'bVII13', 'Imaj9', 'VI7b9', 'ii9', 'V13', 'Imaj9', 'Imaj9'] },
  puente: { melodia: '', acordes: ['IVmaj9', 'iv9', 'Imaj9', 'V7b9'] },
  fin: { melodia: '', frases: ['1:C6:1 2:Bb5:1 3:G5:1 4:Ab5:1', '1:G5:3'], acordes: ['IVmaj7', 'Imaj9'], rit: .3, final: 1 },
};
const TEC = v => ({ inst: 'rhodes', vel: v, septimas: 1, novenas: 1, comp: 'jazz' });
const VIB = v => ({ inst: 'vibra', vel: v, pan: .05 });
const BAJO = v => ({ modo: 'walk', inst: 'contrabajo', vel: v });
const PAD = v => ({ inst: 'neonPad', vel: v });
const NADA = { lead: 0, terceras: 0, contra: 0, arp: 0, pad: 0, adornos: 0 };
const CHISPA = v => ({ modo: '16', inst: 'chispa', vel: v, pan: .3 });
VARIANTES.tabernaVibra = { ...VARIANTES.tabernaJazz, nombre: 'Taberna vibráfono', teclas: TEC(.07), bateria: { kit: 'lofi', vel: .5 } };
const TABERNA5 = { suenosCromados: {
  titulo: 'Chrome Dreams', tituloEs: 'Sueños cromados', escena: 'taberna', variante: 'tabernaVibra',
  tonica: 51, escala: 'MAY', compas: '4/4', bpm: 70, registro: 77,
  secciones: SEC,
  forma: [
    { s: 'intro', ...NADA, bajo: 0, bateria: 0, teclas: TEC(.09), pad: PAD(.04) },
    { s: 'A', ...NADA, lead: VIB(.3), bajo: BAJO(.38), pad: PAD(.04), arp: CHISPA(.03), bateria: { kit: 'lofi', vel: .4 } },
    { s: 'A', ...NADA, lead: VIB(.32), pad: PAD(.045), arp: CHISPA(.035), bateria: { kit: 'lofi', vel: .5 } },
    { s: 'B', ...NADA, lead: VIB(.34), pad: PAD(.05), arp: CHISPA(.04), bateria: { kit: 'lofi', vel: .58 } },
    { s: 'puente', ...NADA, bajo: BAJO(.34), pad: PAD(.05), arp: CHISPA(.03), bateria: { kit: 'lofi', vel: .3 } },
    { s: 'A', ...NADA, lead: VIB(.33), pad: PAD(.045), arp: CHISPA(.035), bateria: { kit: 'lofi', vel: .55 } },
    { s: 'B', ...NADA, lead: VIB(.36), pad: PAD(.05), arp: CHISPA(.04), bateria: { kit: 'lofi', vel: .62 } },
    { s: 'fin', ...NADA, lead: VIB(.28), bajo: BAJO(.32), pad: PAD(.04), bateria: { kit: 'lofi', vel: .3 } },
  ],
} };
for (const [id, c] of Object.entries(TABERNA5)) c.id = id;
module.exports = { TABERNA5 };
