// «Rain on the Glass» (taberna, tema 2): saxo suave sobre Rhodes, la misma sala a las tantas de la noche.
// La menor, 68 bpm. Motivo de la casa invertido (2 0 1 3). Melodía original.
'use strict';
const { INST } = require('./motor/sinte');
const { VARIANTES } = require('./variantes');
require('./taberna1');   // define contrabajo y rhodesLead
INST.saxo = { osc: 'sierra', a: .05, d: .3, s: .85, r: .16, lp: 1750, vib: [.22, .4, 5.1], arm2: .22, aliento: .1, soplo: .03, drive: 1.15, glide: -.3, glideT: .06 };

const SEC = {
  intro: { melodia: '', acordes: ['i9', 'iv9', 'bVII13', 'bIIImaj7'] },
  // Frases escritas nota a nota («tiempo:nota:duración»). Motivo de la casa invertido (C A B E) al principio; notas del acorde
  // en los tiempos fuertes (3ª y 7ª), aproximaciones cromáticas por debajo/encima, anticipos de la 4.5 y resolución por semitono.
  A: { melodia: '',
    frases: [
      '2:C5:.5 2.5:A4:.5 3:B4:.5 3.5:E5:1.5',                          // Am9   · motivo y nota larga
      '1:D5:1 2:C5:.5 2.5:A4:.5 3:F5:1 4:E5:.5 4.5:Eb5:.5',            // Dm9   · baja por semitono hacia el 5.º de G13
      '1:D5:1.5 2.5:B4:.5 3:G4:1 4:A4:.5 4.5:Bb4:.5',                  // G13   · sube Bb→B (aproximación)
      '1:B4:1.5 2.5:G4:.5 3:E5:1 4:D5:.5 4.5:C5:.5',                   // Cmaj7 · 7.ª mayor y arpegio
      '1:A4:1 2:C5:1 3:E5:1.5 4.5:F5:.5',                              // Fmaj7 · sube por el acorde
      '1:D5:1.5 2.5:B4:.5 3:F5:1 4:B4:.5 4.5:A4:.5',                   // Bm7b5 · quinta bemol y bajada
      '1:G#4:1 2:B4:.5 2.5:D5:.5 3:F5:1 4:E5:.5 4.5:D5:.5',            // E7b9  · tercera, arpegio y novena bemol (F)
      '1:C5:2.5',                                                       // Am9   · resolución, respira
    ],
    acordes: ['i9', 'iv9', 'bVII13', 'bIIImaj7', 'bVImaj7', 'iiø', 'V7b9', 'i9'] },
  B: { melodia: '',
    frases: [
      '1:A4:.5 1.5:C5:.5 2:D5:.5 2.5:F5:1.5 4.5:E5:.5',                // Dm9   · arpegio ascendente
      '1:D5:.5 1.5:E5:.5 2:F5:1 3:D5:.5 3.5:B4:.5 4:G4:.5 4.5:B4:.5',  // G13
      '1:E5:1 2:G5:1 3:A5:1.5 4.5:G5:.5',                              // Cmaj7 · el punto más alto
      '1:A5:1.5 2.5:G5:.5 3:F5:.5 3.5:E5:.5 4:C5:1',                   // Fmaj7 · cae
      '1:D5:1 2:F5:.5 2.5:E5:.5 3:D5:.5 3.5:C5:.5 4:B4:1',             // Bm7b5 · línea descendente
      '1:G#4:.5 1.5:B4:.5 2:D5:.5 2.5:F5:.5 3:E5:1 4.5:D5:.5',         // E7b9  · arpegio de la dominante
      '1:C5:1.5 2.5:B4:.5 3:A4:1 4:E5:.5 4.5:C5:.5',                   // Am9
      '1:A4:2',                                                         // Am9   · reposo
    ],
    acordes: ['i9', 'iv9', 'bVII13', 'bIIImaj7', 'bVImaj7', 'iiø', 'V7b9', 'i9'] },
  B: { melodia:
      '4 - - 6 - 7 - 8 | 7 - - - 6 - 4 - | 5 - - 7 - 6 - 5 | 4 - - - - - _ _ |' +
      '6 - 7 - 8 - 9 - | 8 - 6 - 7 - 5 - | 4 - 3 - 4 - 2 - | 0 - - - - - _ _ |',
    acordes: ['iv9', 'bVII13', 'bIIImaj7', 'bVImaj7', 'iiø', 'V7b9', 'i9', 'i9'] },
  puente: { melodia: '', acordes: ['bVImaj7', 'bVII13', 'i9', 'V7b9'] },
  fin: { melodia: '', frases: ['1:F5:1.5 2.5:E5:.5 3:D5:1 4:C5:1', '1:A4:3'], acordes: ['iv9', 'i9'], rit: .3, final: 1 },
};
const TEC = v => ({ inst: 'rhodes', vel: v, septimas: 1, novenas: 1, comp: 'jazz' });
const SAX = v => ({ inst: 'saxo', vel: v, pan: -.1 });
const BAJO = v => ({ modo: 'walk', inst: 'contrabajo', vel: v });
const PAD = v => ({ inst: 'neonPad', vel: v });
const NADA = { lead: 0, terceras: 0, contra: 0, arp: 0, pad: 0, adornos: 0 };
VARIANTES.tabernaSax = {
  ...VARIANTES.tabernaJazz, nombre: 'Taberna saxo', teclas: TEC(.08), bateria: { kit: 'jazz', vel: .4 },
};
const TABERNA2 = { lluviaEnElCristal: {
  titulo: 'Rain on the Glass', tituloEs: 'Lluvia en el cristal', escena: 'taberna', variante: 'tabernaSax',
  tonica: 45, escala: 'MEN', compas: '4/4', bpm: 68, registro: 69,
  secciones: SEC,
  forma: [
    { s: 'intro', ...NADA, bajo: 0, bateria: 0, teclas: TEC(.09) },
    { s: 'A', ...NADA, lead: SAX(.3), bajo: BAJO(.38), bateria: { kit: 'jazz', vel: .3 } },
    { s: 'A', ...NADA, lead: SAX(.33), pad: PAD(.03) },
    { s: 'B', ...NADA, arp: { modo: '16', inst: 'chispa', vel: .028, pan: .3 }, lead: SAX(.34), pad: PAD(.035), bateria: { kit: 'jazz', vel: .5 } },
    { s: 'puente', ...NADA, bajo: BAJO(.34), bateria: { kit: 'jazz', vel: .25 }, pad: PAD(.04) },
    { s: 'A', ...NADA, lead: SAX(.34), pad: PAD(.03), bateria: { kit: 'jazz', vel: .52 } },
    { s: 'B', ...NADA, arp: { modo: '16', inst: 'chispa', vel: .028, pan: .3 }, lead: SAX(.36), pad: PAD(.04), bateria: { kit: 'jazz', vel: .55 } },
    { s: 'fin', ...NADA, lead: SAX(.28), bajo: BAJO(.32), bateria: { kit: 'jazz', vel: .25 } },
  ],
} };
for (const [id, c] of Object.entries(TABERNA2)) c.id = id;
module.exports = { TABERNA2 };
