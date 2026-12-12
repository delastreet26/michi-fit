// «Last Train to Neon Street» (taberna, tema 4): piano de trío (piano, contrabajo y escobillas). Fa mayor, 76 bpm.
// Motivo de la casa (A C Bb G) en aumentación al empezar y en corcheas en el puente. Melodía original.
'use strict';
const { INST } = require('./motor/sinte');
const { VARIANTES } = require('./variantes');
require('./taberna1');
INST.pianoLead = { ...INST.piano, sost: 2.8, brillo: .5, fieltro: 1 };

const SEC = {
  intro: { melodia: '', acordes: ['Imaj9', 'vi9', 'ii9', 'V13'] },
  A: { melodia: '', frases: [
      '1:A4:1.5 2.5:C5:.5 3:Bb4:1 4:G4:.5 4.5:A4:.5',                    // Fmaj9  · el motivo en negras
      '1:F4:1 2:A4:.5 2.5:C5:.5 3:E5:1.5 4.5:D5:.5',                     // Dm9    · arpegio hacia la 9.ª
      '1:D5:1.5 2.5:Bb4:.5 3:A4:.5 3.5:G4:.5 4:F4:.5 4.5:Eb4:.5',        // Gm9    · baja y aproxima E por abajo
      '1:E4:.5 1.5:G4:.5 2:Bb4:.5 2.5:C5:.5 3:D5:1 4:C5:.5 4.5:Bb4:.5',  // C13    · arpegio con la 13.ª
      '1:A4:1 2:C5:.5 2.5:E5:1.5 4.5:Eb5:.5',                            // Am7
      '1:D5:1 2:C5:.5 2.5:A4:.5 3:F#4:1 4:A4:.5 4.5:Bb4:.5',             // D7b9   · anticipa la 3.ª de Gm
      '1:Bb4:1 2:D5:.5 2.5:F5:1.5 4.5:E5:.5',                            // Gm9
      '1:E5:1 2:G5:.5 2.5:Ab5:.5 3:G5:1.5 4.5:E5:.5',                    // C7b13  · b13 (Ab) y vuelta
    ], acordes: ['Imaj9', 'vi9', 'ii9', 'V13', 'iii7', 'VI7b9', 'ii9', 'V7b13'] },
  B: { melodia: '', frases: [
      '1:D5:.5 1.5:F5:.5 2:A5:1 3:G5:.5 3.5:F5:.5 4:D5:1',               // Bbmaj9 · el motivo en corcheas, ascendente
      '1:G5:.5 1.5:Eb5:.5 2:D5:.5 2.5:C5:.5 3:Bb4:1 4:C5:.5 4.5:D5:.5',  // Eb13
      '1:E5:1 2:C5:.5 2.5:A4:.5 3:G5:1.5 4.5:F#5:.5',                    // Am7
      '1:F#5:1 2:A5:1 3:Eb5:.5 3.5:C5:.5 4:A4:.5 4.5:Bb4:.5',            // D7b9
      '1:Bb4:1 2:D5:.5 2.5:F5:1.5 4.5:E5:.5',                            // Gm9
      '1:E5:1 2:G5:1 3:Bb5:1.5 4.5:A5:.5',                               // C13   · el punto más alto
      '1:A5:1.5 2.5:G5:.5 3:E5:.5 3.5:C5:.5 4:A4:1',                     // Fmaj9 · cae
      '1:C5:3',                                                          // F69   · reposo
    ], acordes: ['IVmaj9', 'bVII13', 'iii7', 'VI7b9', 'ii9', 'V13', 'Imaj9', 'I69'] },
  puente: { melodia: '', acordes: ['IVmaj9', 'iv9', 'Imaj9', 'V7b9'] },
  fin: { melodia: '', frases: ['1:Bb4:1 2:A4:1 3:G4:1 4:A4:1', '1:F4:3.5'], acordes: ['IVmaj7', 'Imaj9'], rit: .3, final: 1 },
};
const TEC = v => ({ inst: 'rhodes', vel: v, septimas: 1, novenas: 1, comp: 'jazz' });
const PIANO = v => ({ inst: 'pianoLead', vel: v, pan: 0 });
const BAJO = v => ({ modo: 'walk', inst: 'contrabajo', vel: v });
const PAD = v => ({ inst: 'neonPad', vel: v });
const NADA = { lead: 0, terceras: 0, contra: 0, arp: 0, pad: 0, adornos: 0 };
const CHISPA = { modo: '16', inst: 'chispa', vel: .028, pan: .3 };
VARIANTES.tabernaPiano = { ...VARIANTES.tabernaJazz, nombre: 'Taberna piano', teclas: TEC(.05), bateria: { kit: 'jazz', vel: .45 } };
const TABERNA4 = { ultimoTren: {
  titulo: 'Last Train to Neon Street', tituloEs: 'Último tren a la calle de neón', escena: 'taberna', variante: 'tabernaPiano',
  tonica: 53, escala: 'MAY', compas: '4/4', bpm: 76, registro: 72,
  secciones: SEC,
  forma: [
    { s: 'intro', ...NADA, bajo: 0, bateria: 0, teclas: TEC(.1) },
    { s: 'A', ...NADA, lead: PIANO(.32), bajo: BAJO(.38), bateria: { kit: 'jazz', vel: .35 } },
    { s: 'A', ...NADA, lead: PIANO(.34), pad: PAD(.03) },
    { s: 'B', ...NADA, lead: PIANO(.36), arp: CHISPA, pad: PAD(.035), bateria: { kit: 'jazz', vel: .5 } },
    { s: 'puente', ...NADA, bajo: BAJO(.34), bateria: { kit: 'jazz', vel: .3 }, pad: PAD(.04), teclas: TEC(.09) },
    { s: 'A', ...NADA, lead: PIANO(.35), pad: PAD(.03), bateria: { kit: 'jazz', vel: .5 } },
    { s: 'B', ...NADA, lead: PIANO(.38), arp: CHISPA, pad: PAD(.04), bateria: { kit: 'jazz', vel: .55 } },
    { s: 'fin', ...NADA, lead: PIANO(.3), bajo: BAJO(.32), bateria: { kit: 'jazz', vel: .28 } },
  ],
} };
for (const [id, c] of Object.entries(TABERNA4)) c.id = id;
module.exports = { TABERNA4 };
