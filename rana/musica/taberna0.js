// «Neon Rooftop Groove» (taberna, tema 0 — la que abre el vídeo): jazz-hop de 86 bpm pensado para enganchar desde el primer segundo.
// Sin intro: el gancho (2 compases, motivo de la casa Bb D C A) suena desde el compás 1. Pensada para escuchar de fondo:
// forma en OLAS, con picos moderados y tramos largos de calma (escobillas, Rhodes solo, lluvia) entre ellos.
// Sol menor (dórico), contrabajo caminando y batería lofi. Melodía original.
'use strict';
const { INST } = require('./motor/sinte');
const { VARIANTES } = require('./variantes');
require('./taberna1'); require('./taberna2'); require('./taberna3'); require('./taberna5');   // rhodesLead, saxo, trompetaSordina, vibra
const SEC = {
  A: { melodia: '', frases: [
      '1.5:Bb4:.5 2:D5:1 3:C5:.5 3.5:A4:.5 4:Bb4:1',                    // Gm9   · EL GANCHO (motivo de la casa, sincopado)
      '1:G4:1.5 2.5:A4:.5 3:Bb4:.5 3.5:C5:.5 4:E5:1',                   // C13   · respuesta que sube a la 3.ª
      '1.5:Bb4:.5 2:D5:1 3:C5:.5 3.5:A4:.5 4:Bb4:.5 4.5:D5:.5',         // Gm9   · el gancho otra vez, con remate
      '1:G5:1.5 2.5:F5:.5 3:E5:1 4:Bb4:.5 4.5:C5:.5',                   // C13
      '1:D5:1.5 2.5:Bb4:.5 3:G4:1 4:Bb4:.5 4.5:D5:.5',                  // Ebmaj7
      '1:C5:1.5 2.5:A4:.5 3:Eb5:1 4:D5:.5 4.5:C5:.5',                   // F13
      '1:C5:1 2:Eb5:.5 2.5:G5:1 4:F5:.5 4.5:Eb5:.5',                    // Am7b5
      '1:D5:.5 1.5:F#5:.5 2:A5:1 3:C6:.5 3.5:Bb5:.5 4:G5:1',            // D7b9  · sube y cae sobre el gancho
    ], acordes: ['i9', 'IV13', 'i9', 'IV13', 'bVImaj7', 'bVII13', 'iiø', 'V7b9'] },
  B: { melodia: '', frases: [
      '1:G5:1.5 2.5:Bb5:.5 3:A5:1 4:G5:1',                              // Ebmaj7
      '1:A5:1.5 2.5:C6:.5 3:Bb5:1 4:A5:.5 4.5:F5:.5',                   // F13
      '1:G5:2 3:D5:.5 3.5:F5:.5 4:G5:1',                                // Gm9
      '1:Bb5:1.5 2.5:A5:.5 3:G5:2',                                     // Gm9
      '1:G5:1.5 2.5:Bb5:.5 3:C6:1 4:Bb5:1',                             // Ebmaj7
      '1:C6:1.5 2.5:A5:.5 3:Bb5:.5 3.5:A5:.5 4:F5:1',                   // F13
      '1:Eb5:1 2:G5:.5 2.5:A5:.5 3:C6:1.5 4.5:Bb5:.5',                  // Am7b5
      '1:A5:1 2:F#5:.5 2.5:Eb5:.5 3:D5:1 4:C5:.5 4.5:D5:.5',            // D7b9
    ], acordes: ['bVImaj7', 'bVII13', 'i9', 'i9', 'bVImaj7', 'bVII13', 'iiø', 'V7b9'] },
  S1: { melodia: '', frases: [
      '1:D5:.5 1.5:F5:.5 2:G5:.5 2.5:A5:.5 3:Bb5:1 4:A5:.5 4.5:G5:.5',
      '1:E5:.5 1.5:G5:.5 2:Bb5:.5 2.5:A5:.5 3:G5:.5 3.5:E5:.5 4:C5:1',
      '1:D5:.5 1.5:Eb5:.5 2:D5:.5 2.5:Bb4:.5 3:G4:1 4:A4:.5 4.5:Bb4:.5',
      '1:C5:.5 1.5:E5:.5 2:G5:.5 2.5:Bb5:.5 3:C6:1.5 4.5:Bb5:.5',
      '1:A5:.5 1.5:G5:.5 2:Bb5:.5 2.5:G5:.5 3:Eb5:.5 3.5:D5:.5 4:Bb4:1',
      '1:C5:.5 1.5:D5:.5 2:Eb5:.5 2.5:F5:.5 3:A5:1 4:G5:.5 4.5:F5:.5',
      '1:Eb5:.5 1.5:C5:.5 2:A4:.5 2.5:C5:.5 3:Eb5:1 4:D5:.5 4.5:C#5:.5',
      '1:D5:.5 1.5:F#5:.5 2:A5:.5 2.5:C6:.5 3:Bb5:.5 3.5:A5:.5 4:F#5:.5 4.5:D5:.5',
    ], acordes: ['i9', 'IV13', 'i9', 'IV13', 'bVImaj7', 'bVII13', 'iiø', 'V7b9'] },
  S2: { melodia: '', frases: [
      '1:Bb5:1 2:D6:.5 2.5:C6:.5 3:A5:1 4:G5:1',
      '1:G5:1 2:E5:.5 2.5:G5:.5 3:Bb5:1 4:A5:.5 4.5:G5:.5',
      '1:Bb5:1 2:D6:.5 2.5:C6:.5 3:A5:1.5 4.5:Bb5:.5',
      '1:G5:1.5 2.5:F5:.5 3:E5:1 4:C5:1',
      '1:D5:1 2:G5:1 3:Bb5:1.5 4.5:A5:.5',
      '1:C6:1.5 2.5:A5:.5 3:Eb5:1 4:F5:1',
      '1:G5:.5 1.5:Eb5:.5 2:C5:.5 2.5:Eb5:.5 3:G5:1.5 4.5:F5:.5',
      '1:F#5:.5 1.5:A5:.5 2:C6:1 3:Bb5:1 4:G5:1',
    ], acordes: ['i9', 'IV13', 'i9', 'IV13', 'bVImaj7', 'bVII13', 'iiø', 'V7b9'] },
  interludio: { melodia: '', acordes: ['i9', 'IV13', 'i9', 'IV13', 'bVImaj7', 'bVII13', 'iiø', 'V7b9'] },
  fin: { melodia: '', frases: ['1:G4:1.5 2.5:A4:.5 3:Bb4:.5 3.5:C5:.5 4:E5:1', '1.5:Bb4:.5 2:D5:1 3:C5:.5 3.5:A4:.5 4:G4:2'], acordes: ['IV13', 'i9'], rit: .25, final: 1 },
};
const TEC = v => ({ inst: 'rhodes', vel: v, septimas: 1, novenas: 1, comp: 'jazz' });
const RHO = v => ({ inst: 'rhodesLead', vel: v, pan: 0 });
const SAX = v => ({ inst: 'saxo', vel: v, pan: -.05 });
const TRP = v => ({ inst: 'trompetaSordina', vel: v, pan: .08 });
const VIB = v => ({ inst: 'vibra', vel: v, oct: 1, pan: .3 });
const BAJO = v => ({ modo: 'walk', inst: 'contrabajo', vel: v });
const PAD = v => ({ inst: 'neonPad', vel: v });
const CHISPA = v => ({ modo: '16', inst: 'chispa', vel: v, pan: .3 });
const BAT = v => ({ kit: 'lofi', vel: v });
const NADA = { lead: 0, terceras: 0, contra: 0, arp: 0, pad: 0, adornos: 0 };
VARIANTES.tabernaBanger = { ...VARIANTES.tabernaJazz, nombre: 'Taberna banger', teclas: TEC(.085), bateria: BAT(.62), adornos: 0,
  mezcla: { ...VARIANTES.tabernaJazz.mezcla, abrir: 0, duck: .28, swing: .27, vinilo: .5 } };
const TABERNA0 = { neonRooftopGroove: {
  titulo: 'Neon Rooftop Groove', tituloEs: 'Groove en la azotea de neón', escena: 'taberna', variante: 'tabernaBanger',
  tonica: 43, escala: 'MEN', compas: '4/4', bpm: 86, registro: 72,
  secciones: SEC,
  forma: [
    // OLA 1 · 0:00 — el gancho desde el compás 1, con groove pero sin pasarse (batería suave)
    { s: 'A', ...NADA, lead: RHO(.32), terceras: VIB(.09), bajo: BAJO(.44), bateria: BAT(.5) },
    // CALMA · 0:23 — la misma melodía, más íntima: Rhodes solo, escobillas, sin vibráfono
    { s: 'A', ...NADA, lead: RHO(.21), bajo: BAJO(.28), bateria: { kit: 'jazz', vel: .2 }, teclas: TEC(.06) },
    // OLA 2 · 0:45 — estribillo con saxo (primer pico, moderado)
    { s: 'B', ...NADA, lead: SAX(.34), terceras: VIB(.1), pad: PAD(.045), arp: CHISPA(.03), bajo: BAJO(.48), bateria: BAT(.6) },
    // CALMA LARGA · 1:07 — interludio de 8 compases sin melodía: Rhodes, bajo caminando, escobillas, lluvia y un trueno lejano
    { s: 'interludio', ...NADA, pad: PAD(.05), bajo: BAJO(.3), bateria: { kit: 'jazz', vel: .2 }, teclas: TEC(.1) },
    // OLA 3 · 1:30 — solo de trompeta con sordina, con escobillas (más suelto que potente)
    { s: 'S1', ...NADA, lead: TRP(.3), pad: PAD(.035), bajo: BAJO(.38), bateria: { kit: 'jazz', vel: .34 } },
    // PICO · 1:52 — estribillo grande, saxo y trompeta a la vez (el más fuerte, aun así sin pasarse)
    { s: 'B', ...NADA, lead: SAX(.37), terceras: { inst: 'trompetaSordina', vel: .15, oct: 0, pan: .12 }, pad: PAD(.055), arp: CHISPA(.04), bajo: BAJO(.5), bateria: BAT(.7) },
    // CALMA · 2:14 — vuelve el gancho en voz baja, con lluvia, sin batería
    { s: 'A', ...NADA, lead: RHO(.2), pad: PAD(.03), bajo: BAJO(.24), bateria: { kit: 'jazz', vel: .1 }, teclas: TEC(.06) },
    // OLA 4 · 2:37 — segundo solo, en lo alto pero ligero
    { s: 'S2', ...NADA, lead: SAX(.31), terceras: VIB(.07), pad: PAD(.04), bajo: BAJO(.4), bateria: { kit: 'jazz', vel: .36 } },
    // OLA 5 · 2:59 — estribillo final, con las capas pero a media potencia
    { s: 'B', ...NADA, lead: SAX(.36), terceras: { inst: 'trompetaSordina', vel: .15, oct: 0, pan: .12 }, pad: PAD(.06), arp: CHISPA(.04), bajo: BAJO(.48), bateria: BAT(.64) },
    // remate · 3:21 — el gancho una última vez y un acorde que se apaga
    { s: 'fin', ...NADA, lead: RHO(.3), terceras: VIB(.1), bajo: BAJO(.36), bateria: { kit: 'jazz', vel: .3 } },
  ],
} };
for (const [id, c] of Object.entries(TABERNA0)) c.id = id;
module.exports = { TABERNA0 };
