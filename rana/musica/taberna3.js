// «Smoke & Brass» (taberna, tema 3): trompeta con sordina, tono noir, batería casi muda. Re menor, 72 bpm.
// Motivo de la casa en retrógrado (1 3 4 2). Melodía original.
'use strict';
const { INST } = require('./motor/sinte');
const { VARIANTES } = require('./variantes');
require('./taberna1');
INST.trompetaSordina = { osc: 'pulso', w: .32, a: .035, d: .25, s: .82, r: .12, lp: 1900, vib: [.2, .35, 5.4], arm2: .35, aliento: .05, drive: 1.35, glide: -.5, glideT: .05 };

const SEC = {
  intro: { melodia: '', acordes: ['i7', 'bVImaj7', 'iv9', 'V7#9'] },
  // Motivo de la casa en retrógrado (E G A F). Sordina: frases cortas con silencios, notas largas en lo alto y semitonos de aproximación.
  A: { melodia: '',
    frases: [
      '2:E5:.5 2.5:G5:.5 3:A5:1 4:F5:1',                               // Dm7    · el motivo
      '1:F5:1 2:D5:.5 2.5:Bb4:.5 3:A4:1 4:B4:.5 4.5:C5:.5',            // Bbmaj7 · baja y sube por semitonos
      '1:D5:1.5 2.5:F5:.5 3:G5:1 4:F5:.5 4.5:D5:.5',                   // Gm9
      '1:C#5:1.5 2.5:E5:.5 3:G5:1 4:C5:.5 4.5:Bb4:.5',                 // A7#9   · tercera, séptima, #9 (C) y b9 (Bb)
      '1:A4:1 2:D5:1 3:F5:1.5 4.5:E5:.5',                              // Dm9
      '1:E5:1 2:G5:.5 2.5:A5:.5 3:Bb5:1 4:G5:.5 4.5:E5:.5',            // C13    · séptima menor arriba
      '1:C5:1 2:A4:.5 2.5:F4:.5 3:A4:1 4:A4:.5 4.5:Bb4:.5',            // Fmaj7
      '1:C#5:1 2:E5:.5 2.5:G5:.5 3:Bb5:1 4:A5:1',                      // A7b9   · tensión máxima antes de volver
    ],
    acordes: ['i7', 'bVImaj7', 'iv9', 'V7#9', 'i9', 'bVII13', 'bIIImaj7', 'V7b9'] },
  B: { melodia: '',
    frases: [
      '1:D5:1 2:F5:1 3:A5:1.5 4.5:G5:.5',                              // Bbmaj7
      '1:Bb5:1.5 2.5:A5:.5 3:G5:1 4:F5:.5 4.5:D5:.5',                  // Gm9
      '1:E5:1 2:G5:1 3:A5:.5 3.5:G5:.5 4:E5:.5 4.5:D5:.5',             // C13
      '1:C5:1.5 2.5:E5:.5 3:F5:1 4:A5:1',                              // Fmaj7
      '1:A5:1 2:F5:.5 2.5:D5:.5 3:Bb4:1 4:A4:.5 4.5:Ab4:.5',           // Bbmaj7
      '1:G4:1 2:Bb4:.5 2.5:D5:.5 3:E5:1 4:D5:.5 4.5:C#5:.5',           // Em7b5
      '1:C#5:1 2:E5:.5 2.5:G5:.5 3:A5:1 4:G5:.5 4.5:F5:.5',            // A7#9
      '1:F5:1.5 2.5:E5:.5 3:D5:2',                                      // Dm9
    ],
    acordes: ['bVImaj7', 'iv9', 'bVII13', 'bIIImaj7', 'bVImaj7', 'iiø', 'V7#9', 'i9'] },
  fin: { melodia: '', frases: ['1:C#5:1 2:E5:1 3:G5:1 4:C5:1', '1:D5:3'], acordes: ['V7#9', 'i9'], rit: .3, final: 1 },
};
const TEC = v => ({ inst: 'rhodes', vel: v, septimas: 1, novenas: 1, comp: 'jazz' });
const TRP = v => ({ inst: 'trompetaSordina', vel: v, pan: .1 });
const BAJO = v => ({ modo: 'walk', inst: 'contrabajo', vel: v });
const PAD = v => ({ inst: 'neonPad', vel: v });
const NADA = { lead: 0, terceras: 0, contra: 0, arp: 0, pad: 0, adornos: 0 };
VARIANTES.tabernaNoir = { ...VARIANTES.tabernaJazz, nombre: 'Taberna noir', teclas: TEC(.075), bateria: { kit: 'jazz', vel: .25 } };
const TABERNA3 = { humoYMetal: {
  titulo: 'Smoke & Brass', tituloEs: 'Humo y metal', escena: 'taberna', variante: 'tabernaNoir',
  tonica: 50, escala: 'MEN', compas: '4/4', bpm: 72, registro: 74,
  secciones: SEC,
  forma: [
    { s: 'intro', ...NADA, bajo: BAJO(.3), bateria: 0, teclas: TEC(.09) },
    { s: 'A', ...NADA, lead: TRP(.3), bajo: BAJO(.38), bateria: 0 },
    { s: 'A', ...NADA, lead: TRP(.33), pad: PAD(.03), bateria: { kit: 'jazz', vel: .2 } },
    { s: 'B', ...NADA, arp: { modo: '16', inst: 'chispa', vel: .028, pan: .3 }, lead: TRP(.35), pad: PAD(.035), bateria: { kit: 'jazz', vel: .3 } },
    { s: 'A', ...NADA, lead: TRP(.33), pad: PAD(.03), bateria: { kit: 'jazz', vel: .28 } },
    { s: 'B', ...NADA, arp: { modo: '16', inst: 'chispa', vel: .028, pan: .3 }, lead: TRP(.37), pad: PAD(.04), bateria: { kit: 'jazz', vel: .45 } },
    { s: 'fin', ...NADA, lead: TRP(.28), bajo: BAJO(.3), bateria: 0 },
  ],
} };
for (const [id, c] of Object.entries(TABERNA3)) c.id = id;
module.exports = { TABERNA3 };
