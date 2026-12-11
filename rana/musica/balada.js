// «Mi cuerda de oro» (prueba de estilo): balada sinfónica en sol mayor. Colchón de cuerdas y bajo en la izquierda,
// arpegios de piano y violín solista en la derecha. Progresión: G · D/F# · Em · C (estrofa A: Bm · C · G · D).
// Melodía original. Se renderiza con: node render-balada.js
'use strict';
const { INST } = require('./motor/sinte');
const { VARIANTES } = require('./variantes');

// sonidos nuevos: violín solista (vibrato lento que se abre), chelo y colchón de cuerdas de ataque lento
INST.violinSolo = { osc: 'sierra', a: .09, d: .5, s: .9, r: .35, lp: 4800, desafina: 4, voces: 2, vib: [.3, .45, 5.3], arm2: .08 };
// versiones suaves: onda triangular (casi sin armónicos agudos), filtro cerrado, ataque lento y vibrato discreto
INST.violinSuave = { osc: 'tri', a: .16, d: .6, s: .88, r: .5, lp: 2100, vib: [.2, .5, 4.9], arm2: .12, aliento: .02 };
INST.chelo2 = { osc: 'tri', a: .2, d: .7, s: .88, r: .6, lp: 1300, vib: [.18, .55, 4.6], arm2: .18 };
INST.violinesSuaves = { osc: 'tri', a: .3, d: .8, s: .9, r: .7, lp: 1900, desafina: 8, voces: 3, vib: [.1, .6, 4.8] };
// guitarra eléctrica: sierra con saturación moderada y filtro cerrado para que no raspe
INST.guitElec = { osc: 'sierra', a: .015, d: .35, s: .72, r: .25, lp: 2300, drive: 1.5, desafina: 5, voces: 2, vib: [.18, .45, 5], arm2: .06 };
INST.celo = { osc: 'sierra', a: .12, d: .6, s: .85, r: .4, lp: 1500, desafina: 6, voces: 2, vib: [.22, .5, 4.9], arm2: .05 };
INST.cuerdasLentas = { osc: 'sierra', a: .55, d: 1, s: .9, r: .9, lp: 2600, desafina: 10, voces: 4, vib: [.1, .6, 4.8] };

// G=0 A=1 B=2 C=3 D=4 E=5 F#=6 G'=7 ... (registro: sol 4)
const SEC = {
  intro: { melodia: '', acordes: ['I', 'V/VII', 'vi', 'IV'] },
  A: { melodia:
      '2 - - 4 - - 5 - | 4 - - - 2 - 1 - | 2 - - 4 - 5 - 7 | 7 - - 5 - 4 - - |' +
      '4 - - 6 - - 4 - | 5 - - 4 - 3 - 2 | 1 - 2 - 4 - - - | 6 - - 4 - 1 - - |',
    acordes: ['I', 'V/VII', 'vi', 'IV', 'iii', 'IV', 'I', 'V'] },
  B: { melodia:
      '7 - - - 9 - 7 - | 8 - - 6 - 8 - 9 | 9 - - 11 - - 9 - | 10 - - 9 - 7 - - |' +
      '7 - 9 - 11 - - - | 11 - - 10 - 8 - - | 9 - - 7 - 9 - 11 | 11 - - 10 - 9 - 7 |',
    acordes: ['I', 'V', 'vi', 'IV', 'I', 'V', 'vi', 'IV'] },
  puente: { melodia: '', acordes: ['iii', 'IV', 'I', 'V'] },
  fin: { melodia: '7 - - - 4 - - - | 0 - - - - - - -', acordes: ['IV', 'I'], rit: .35, final: 1 },
};
const SOLO = { terceras: 0, contra: 0, bajo: 0, bateria: 0 };
const cuerdas = v => ({ inst: 'cuerdasLentas', vel: v });
const LEAD = process.env.LEAD || 'violinSuave';
const violin = v => ({ inst: LEAD, vel: v * 1.15, pan: 0 });
const celo = { inst: 'chelo2', vel: .11, pan: -.3 };
const drone = { modo: 'drone', inst: 'celo', vel: .14 };
const suaves = v => ({ inst: 'violinesSuaves', vel: v, pan: .3 });
const guitarra = v => ({ inst: 'guitElec', vel: v, pan: -.25 });
const marcha = { modo: 'bounce', inst: 'bajoRock', vel: .38 };
const pulso = { modo: 'lofi', inst: 'bajoSub', vel: .26 };

VARIANTES.balada = {
  nombre: 'Balada de cuerdas', tempo: 1,
  lead: violin(.26), terceras: { inst: 'violinesSuaves', vel: .09, pan: .3 }, contra: celo,
  arp: { modo: 'harp', inst: 'piano', vel: .15, pan: 'abierto' },
  pad: cuerdas(.1), bajo: drone, bateria: { kit: 'suave', vel: .4 }, teclas: null, adornos: null,
  mezcla: { duck: 0, chorus: .4, rev: .34, sala: .86, amort: .45, eco: .12, ecoFb: .2, lp: 7500, swing: 0, humano: .6, cinta: 0, vinilo: 0 },
};

const BALADA = { miCuerdaDeOro: {
  titulo: 'Strings of Gold', tituloEs: 'Mi cuerda de oro', escena: 'estanque', variante: 'balada',
  tonica: 55, escala: 'MAY', compas: '4/4', bpm: 72, registro: 67,
  secciones: SEC,
  forma: [
    // ── 1 · calma (≈ 1:30): cuerdas, arpegios y violín en voz baja ──────────────
    { s: 'intro', ...SOLO, lead: 0, arp: { vel: .19 }, pad: cuerdas(.07), bajo: drone },
    { s: 'A', ...SOLO, bajo: drone, lead: violin(.22), arp: { vel: .15 }, pad: cuerdas(.09) },
    { s: 'A', ...SOLO, contra: celo, bajo: drone, lead: violin(.25), pad: cuerdas(.11) },
    { s: 'puente', ...SOLO, lead: 0, bajo: drone, arp: { vel: .19 }, pad: cuerdas(.1) },
    // ── 2 · primer arranque: entran batería, bajo y guitarra eléctrica ──────────
    { s: 'B', terceras: suaves(.1), contra: guitarra(.1), bajo: marcha, lead: violin(.32), pad: cuerdas(.13), bateria: { kit: 'jrpg', vel: .46 } },
    { s: 'B', terceras: suaves(.12), contra: guitarra(.12), bajo: marcha, lead: violin(.36), pad: cuerdas(.15), arp: { vel: .17 }, bateria: { kit: 'jrpg', vel: .56 } },
    { s: 'A', terceras: 0, contra: celo, bajo: marcha, lead: violin(.3), pad: cuerdas(.12), bateria: { kit: 'jrpg', vel: .5 } },
    { s: 'B', terceras: suaves(.13), contra: guitarra(.13), bajo: marcha, lead: { inst: 'guitElec', vel: .27, pan: 0 }, pad: cuerdas(.15), arp: { vel: .17 }, bateria: { kit: 'jrpg', vel: .62 } },
    // ── 3 · aterrizaje: vuelve la calma ─────────────────────────────────────
    { s: 'puente', ...SOLO, lead: 0, bajo: drone, arp: { vel: .17 }, pad: cuerdas(.1) },
    { s: 'A', ...SOLO, contra: celo, bajo: drone, lead: violin(.24), arp: { vel: .15 }, pad: cuerdas(.1) },
    // ── 4 · segundo arranque, más fuerte: un tono arriba, todo el grupo ─────────
    { s: 'B', trans: 2, terceras: suaves(.12), contra: guitarra(.12), bajo: marcha, lead: violin(.36), pad: cuerdas(.15), arp: { vel: .17 }, bateria: { kit: 'jrpg', vel: .64 } },
    { s: 'A', trans: 2, terceras: suaves(.1), contra: guitarra(.1), bajo: marcha, lead: violin(.34), pad: cuerdas(.14), bateria: { kit: 'jrpg', vel: .62 } },
    { s: 'B', trans: 2, oct: 0, terceras: suaves(.15), contra: guitarra(.15), bajo: { ...marcha, vel: .46 }, lead: { inst: 'guitElec', vel: .3, pan: 0 }, pad: cuerdas(.17), arp: { vel: .19 }, bateria: { kit: 'jrpg', vel: .72 } },
    // ── 5 · descanso: de vuelta al principio, apagándose ───────────────────────
    { s: 'puente', ...SOLO, lead: 0, bajo: drone, arp: { vel: .17 }, pad: cuerdas(.1) },
    { s: 'B', ...SOLO, contra: celo, bajo: drone, lead: violin(.24), arp: { vel: .14 }, pad: cuerdas(.1) },
    { s: 'fin', ...SOLO, contra: celo, bajo: drone, pad: cuerdas(.12) },
  ],
} };
for (const [id, c] of Object.entries(BALADA)) c.id = id;
module.exports = { BALADA };
