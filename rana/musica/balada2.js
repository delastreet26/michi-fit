// «Ember Light» (Luz de brasa): segunda balada, continuación de «Strings of Gold» (que termina en sol mayor).
// Estrofas limpias en mi menor (Em · A7 · Em · A7 · E · A), estribillo en el relativo mayor (G · Bm · Em · D · C · D)
// con órgano de rock, lead saturado, bajo a corcheas y batería. Melodías originales. Se renderiza con: node render-balada.js luz
'use strict';
const { INST } = require('./motor/sinte');
require('./balada');                         // reutiliza los timbres suaves de la primera
const { VARIANTES } = require('./variantes');

INST.organoRock = { osc: 'pulso', w: .5, a: .012, d: .25, s: .9, r: .12, lp: 3400, arm2: .5, trem: [.07, 5.3], drive: 1.7 };
INST.leadSat = { osc: 'sierra', a: .03, d: .35, s: .82, r: .3, lp: 3000, drive: 1.9, desafina: 5, voces: 2, vib: [.4, .5, 5.2], arm2: .08 };   // vibrato = rueda de modulación

// mi menor: E=0 F#=1 G=2 A=3 B=4 C=5 D=6 E'=7 ... (registro: mi 4). Sin do natural sobre A7 ni sol natural sobre E mayor.
const SEC = {
  intro: { melodia: '', acordes: ['bIII', 'i', 'IV7', 'i'] },
  V: { melodia:
      '4 - - - 2 - 4 - | 3 - - 4 - 3 - 2 | 0 - - 2 - 4 - - | 3 - - - 4 - 3 - |' +
      '2 - - 4 - - 7 - | 7 - - 4 - 3 - 2 | 0 - - 4 - - 7 - | 4 - - - 3 - - - |',
    acordes: ['i', 'IV7', 'i', 'IV7', 'i', 'IV7', 'I', 'IV'] },
  C: { melodia:
      '9 - - - 11 - 9 - | 11 - - 8 - 6 - 8 | 7 - - 9 - - 11 - | 13 - - - 11 - 10 - |' +
      '12 - - 11 - 9 - - | 10 - - 8 - 10 - 11 | 9 - - - 11 - 13 - | 13 - - 11 - 10 - 8 |',
    acordes: ['bIII', 'v', 'i', 'bVII', 'bVI', 'bVII', 'bIII', 'bVII'] },
  S: { melodia:
      '11 - - - - - 13 - | 13 - - - 11 - 8 - | 9 - - - - - 11 - | 13 - - 14 - - 13 - |' +
      '14 - - - 12 - - - | 13 - - 11 - 10 - 8 | 9 - - 11 - 13 - 14 | 13 - - - - - - - |',
    acordes: ['bIII', 'v', 'i', 'bVII', 'bVI', 'bVII', 'bIII', 'bVII'] },
  puente: { melodia: '', acordes: ['i', 'IV7', 'bVI', 'bVII'] },
  fin: { melodia: '6 - - - 4 - - - | 0 - - - - - - -', acordes: ['bVII', 'i'], rit: .35, final: 1 },
};
const SOLO = { terceras: 0, contra: 0, bajo: 0, bateria: 0, teclas: 0 };
const cuerdas = v => ({ inst: 'cuerdasLentas', vel: v });
const violin = v => ({ inst: 'violinSuave', vel: v * 1.15, pan: 0 });
const suaves = v => ({ inst: 'violinesSuaves', vel: v, pan: .3 });
const chelo = { inst: 'chelo2', vel: .11, pan: -.3 };
const profundo = { modo: 'drone', inst: 'bajoSub', vel: .3 };
const corcheas = v => ({ modo: 'bounce', inst: 'bajoRock', vel: v });
const sat = v => ({ inst: 'leadSat', vel: v, pan: 0 });
const guit = v => ({ inst: 'guitElec', vel: v, pan: -.25 });
const organo = v => ({ inst: 'organoRock', vel: v });
const rhodes = v => ({ modo: 'harp', inst: 'rhodes', vel: v, pan: 'abierto' });
const acordes = v => ({ inst: 'cuerdasLentas', vel: v, septimas: 1 });
const kit = v => ({ kit: 'jrpg', vel: v });
// una sección limpia (pad + Rhodes + bajo profundo) y una potente (órgano a tiempo completo, lead saturado, corcheas, batería)
const limpia = (extra = {}) => ({ ...SOLO, bajo: profundo, arp: rhodes(.14), pad: cuerdas(.09), ...extra });
const potente = (v, extra = {}) => ({ ...SOLO, bajo: corcheas(.34 + v * .2), arp: rhodes(.12), pad: organo(.075 + v * .07), teclas: acordes(.05 + v * .04),
  lead: sat(.24 + v * .12), contra: guit(.08 + v * .06), bateria: kit(.42 + v * .3), ...extra });

VARIANTES.balada2 = {
  nombre: 'Balada eléctrica', tempo: 1,
  lead: violin(.24), terceras: suaves(.1), contra: chelo, arp: rhodes(.14), pad: cuerdas(.09), bajo: profundo,
  bateria: kit(.4), teclas: null, adornos: null,
  mezcla: { duck: 0, chorus: .4, rev: .32, sala: .84, amort: .45, eco: .12, ecoFb: .2, lp: 8000, swing: 0, humano: .6, cinta: 0, vinilo: 0 },
};

const BALADA2 = { luzDeBrasa: {
  titulo: 'Ember Light', tituloEs: 'Luz de brasa', escena: 'estanque', variante: 'balada2',
  tonica: 52, escala: 'MEN', compas: '4/4', bpm: 72, registro: 64,
  secciones: SEC,
  forma: [
    // ── 1 · continúa la calma de la canción anterior: empieza sobre el sol mayor en que acabó ──
    { s: 'intro', ...limpia({ lead: 0, arp: rhodes(.16), pad: cuerdas(.1) }) },
    { s: 'V', ...limpia({ lead: violin(.22) }) },
    { s: 'V', ...limpia({ lead: violin(.25), contra: chelo }) },
    { s: 'C', ...limpia({ lead: violin(.3), terceras: suaves(.1), contra: chelo, pad: cuerdas(.12) }) },
    // ── 2 · primer arranque: el órgano marca los acordes, entra la distorsión ──
    { s: 'C', ...potente(0) },
    { s: 'V', ...potente(.2, { lead: violin(.3), contra: guit(.08), pad: organo(.07) }) },
    { s: 'C', ...potente(.6) },
    // ── 3 · aterrizaje ──
    { s: 'puente', ...limpia({ lead: 0, arp: rhodes(.17) }) },
    { s: 'V', ...limpia({ lead: violin(.24), contra: chelo }) },
    // ── 4 · segundo arranque, el más fuerte: solo de lead saturado y un tono arriba ──
    { s: 'S', ...potente(.7) },
    { s: 'C', trans: 2, ...potente(1) },
    { s: 'C', trans: 2, ...potente(1.2, { terceras: sat(.14) }) },
    // ── 5 · descanso ──
    { s: 'puente', ...limpia({ lead: 0, arp: rhodes(.16) }) },
    { s: 'V', ...limpia({ lead: violin(.23), contra: chelo }) },
    { s: 'V', ...limpia({ lead: violin(.2), arp: rhodes(.12), pad: cuerdas(.08) }) },
    { s: 'C', ...limpia({ lead: violin(.24), terceras: suaves(.08), pad: cuerdas(.1) }) },
    { s: 'fin', ...limpia({ lead: 0, contra: chelo, pad: cuerdas(.12) }) },
  ],
} };
for (const [id, c] of Object.entries(BALADA2)) c.id = id;
module.exports = { BALADA2 };
