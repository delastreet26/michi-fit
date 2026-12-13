// «Blue Neon Strings» (taberna, tema 7): guitarra limpia con chorus, melancólica, sobre Rhodes suave y contrabajo.
// Mi menor, 66 bpm. Motivo de la casa (G B A F#). Melodía original.
'use strict';
const { INST } = require('./motor/sinte');
const { VARIANTES } = require('./variantes');
require('./taberna1');
INST.guitLimpia = { osc: 'cuerda', eco: .35, sost: 3, brillo: .5, cuerpo: .3, r: .12, lp: 4200 };
const SEC = {
  intro: { melodia: '', acordes: ['i9', 'bVImaj7', 'iv9', 'V7b9'] },
  A: { melodia: '', frases: [
      '1:G4:1.5 2.5:B4:.5 3:A4:1 4:F#4:.5 4.5:G4:.5',                  // Em9    · el motivo
      '1:E4:1 2:G4:.5 2.5:B4:.5 3:D5:1.5 4.5:C5:.5',                   // Cmaj7
      '1:E5:1.5 2.5:C5:.5 3:B4:1 4:A4:.5 4.5:G4:.5',                   // Am9
      '1:F#4:1 2:A4:.5 2.5:D#5:.5 3:F#5:1 4:E5:.5 4.5:D#5:.5',         // B7b9   · tercera (D#) y novena bemol (C)
      '1:E5:1 2:G5:.5 2.5:F#5:.5 3:E5:1.5 4.5:B4:.5',                  // Em9
      '1:C5:1 2:E5:.5 2.5:G5:1.5 4.5:F#5:.5',                          // Cmaj7
      '1:E5:1.5 2.5:C5:.5 3:A4:1 4:C5:.5 4.5:B4:.5',                   // F#m7b5
      '1:A4:1 2:F#4:.5 2.5:D#4:.5 3:F#4:1',                            // B7b9
    ], acordes: ['i9', 'bVImaj7', 'iv9', 'V7b9', 'i9', 'bVImaj7', 'iiø', 'V7b9'] },
  B: { melodia: '', frases: [
      '1:E5:1 2:G5:1 3:A5:1.5 4.5:G5:.5',                              // Cmaj7
      '1:F#5:1.5 2.5:E5:.5 3:D5:1 4:B4:.5 4.5:C5:.5',                  // D13
      '1:B4:1 2:E5:1 3:G5:1.5 4.5:F#5:.5',                             // Em9
      '1:E5:1 2:C5:.5 2.5:A4:.5 3:B4:1.5 4.5:C5:.5',                   // Am9
      '1:A4:1 2:C5:.5 2.5:E5:1.5 4.5:D5:.5',                           // F#m7b5
      '1:D#5:1.5 2.5:F#5:.5 3:A5:1 4:G5:.5 4.5:F#5:.5',                // B7b9
      '1:E5:1.5 2.5:D5:.5 3:B4:1 4:G4:1',                              // Em9
      '1:E4:2.5',                                                       // Em9   · reposo
    ], acordes: ['bVImaj7', 'bVII13', 'i9', 'iv9', 'iiø', 'V7b9', 'i9', 'i9'] },
  puente: { melodia: '', acordes: ['bVImaj7', 'iv9', 'i9', 'V7b9'] },
  fin: { melodia: '', frases: ['1:A4:1 2:G4:1 3:F#4:1 4:G4:1', '1:E4:3.5'], acordes: ['iv9', 'i9'], rit: .3, final: 1 },
};
const TEC = v => ({ inst: 'rhodes', vel: v, septimas: 1, novenas: 1, comp: 'jazz' });
const GUI = v => ({ inst: 'guitLimpia', vel: v, pan: -.1 });
const BAJO = v => ({ modo: 'walk', inst: 'contrabajo', vel: v });
const PAD = v => ({ inst: 'neonPad', vel: v });
const NADA = { lead: 0, terceras: 0, contra: 0, arp: 0, pad: 0, adornos: 0 };
VARIANTES.tabernaGuitarra = { ...VARIANTES.tabernaJazz, nombre: 'Taberna guitarra', teclas: TEC(.07), bateria: { kit: 'jazz', vel: .4 },
  mezcla: { ...VARIANTES.tabernaJazz.mezcla, chorus: .5 } };
const TABERNA7 = { cuerdasAzulNeon: {
  titulo: 'Blue Neon Strings', tituloEs: 'Cuerdas de neón azul', escena: 'taberna', variante: 'tabernaGuitarra',
  tonica: 40, escala: 'MEN', compas: '4/4', bpm: 66, registro: 64,
  secciones: SEC,
  forma: [
    { s: 'intro', ...NADA, bajo: 0, bateria: 0, teclas: TEC(.1), pad: PAD(.03) },
    { s: 'A', ...NADA, lead: GUI(.34), bajo: BAJO(.36), bateria: { kit: 'jazz', vel: .3 } },
    { s: 'A', ...NADA, lead: GUI(.36), pad: PAD(.03) },
    { s: 'B', ...NADA, lead: GUI(.38), pad: PAD(.035), bateria: { kit: 'jazz', vel: .42 } },
    { s: 'puente', ...NADA, bajo: BAJO(.32), bateria: { kit: 'jazz', vel: .25 }, pad: PAD(.04) },
    { s: 'A', ...NADA, lead: GUI(.37), pad: PAD(.03), bateria: { kit: 'jazz', vel: .42 } },
    { s: 'B', ...NADA, lead: GUI(.4), pad: PAD(.04), bateria: { kit: 'jazz', vel: .46 } },
    { s: 'fin', ...NADA, lead: GUI(.32), bajo: BAJO(.3), bateria: { kit: 'jazz', vel: .25 } },
  ],
} };
for (const [id, c] of Object.entries(TABERNA7)) c.id = id;
module.exports = { TABERNA7 };
