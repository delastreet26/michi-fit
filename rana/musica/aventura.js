// «La gran aventura»: una pieza de 1 hora en 6 movimientos, hecha con un único tema principal («El hogar»)
// que vuelve transformado. Cada movimiento crece en OLAS (ver ESTADO.md): empieza delgado, suma capas
// (arpa, bajo, cuerdas, ritmo, metales), sube de tono y cae de golpe. El volumen es plano; crece la textura.
// Música de JRPG de 16 y 32 bits. Todas las melodías son originales.
'use strict';

// el tema del hogar (A) y su parte contrastante (B), en do mayor
const HOGAR = {
  A: { melodia:
      '4 - - 2 - 0 - 2 | 4 - - - 5 - 4 - | 7 - - 5 - 4 - 2 | 3 - - - 2 - - - |' +
      '4 - - 2 - 0 - 2 | 4 - - - 5 - 4 - | 5 - 4 - 2 - 1 - | 0 - - - _ _ _ _',
    acordes: ['Imaj7', 'vi7', 'IVmaj9', 'IVmaj7', 'Imaj7', 'vi7', 'ii9', 'Imaj9'] },
  B: { melodia:
      '5 - - 7 - 8 - 7 | 5 - - - 4 - 2 - | 5 - - 7 - 8 - 9 | 8 - - - 7 - - - |' +
      '5 - - 7 - 8 - 7 | 9 - - - 8 - 7 - | 5 - 4 - 2 - 4 - | 4 - - - _ _ _ _',
    acordes: ['vi9', 'IVmaj9', 'ii9', 'V7sus4', 'vi9', 'Imaj9', 'IVmaj9', 'V7sus4'] },
  C: { melodia:
      '10 - - - 9 - 7 - | 7 - - - 4 - 2 - | 5 - - 4 - 2 - 0 | 3 - - - 2 - - - |' +
      '6 - - - 4 - 6 - | 5 - 7 - 9 - 7 - | 8 - - - 10 - 8 - | 4 - - - _ _ _ _',
    acordes: ['IVmaj9', 'Imaj9', 'vi9', 'IVmaj7', 'iii7', 'vi7', 'ii9', 'V7sus4'] },
  puente: { melodia: '', acordes: ['IVmaj9', 'Imaj7', 'vi9', 'V7sus4'] },
  intro: { melodia: '', acordes: ['Imaj7', 'vi7'] },
  fin: { melodia: '2 - 1 - 0 - - - | 0 - - - - - - -', acordes: ['ii9', 'Imaj9'], rit: .3, final: 1 },
};

// capas que se encienden por entrada: 0 = apagada
const SOLO = { terceras: 0, contra: 0, bajo: 0, bateria: 0 };
const bajoSuave = { modo: 'lofi', inst: 'bajoRock', vel: .3 };
const bajoMarcha = { modo: 'bounce', inst: 'bajoRock', vel: .42 };
const metales = { inst: 'metales', vel: .42 };
const kit = (k, vel) => ({ kit: k, vel });
const chispas = { modo: '16', inst: 'chispa', vel: .05, pan: .3 };   // arpegio rápido: da brillo y movimiento

const MOV1 = {
  titulo: 'I. Home', tituloEs: 'I. El hogar',
  escena: 'luciernagas', variante: 'camino',
  tonica: 48, escala: 'MAY', compas: '4/4', bpm: 90, registro: 55,
  secciones: HOGAR,
  variantes: { camino: {
    arp: { modo: 'harp', inst: 'arpaBrillante', vel: .1, pan: 'abierto' },
    pad: { inst: 'cuerdas', vel: .06 },
    lead: { inst: 'flauta', vel: .19, pan: 0 },
    mezcla: { rev: .26, sala: .78 },
  } },
  forma: [
    // ── ola 1: el hogar, en voz baja ─────────────────────────────────────────
    { s: 'intro', ...SOLO, lead: 0, arp: { vel: .17 }, pad: { vel: .1 } },
    { s: 'A', ...SOLO },
    { s: 'C', ...SOLO, bajo: bajoSuave, contra: { inst: 'pizz', vel: .1 } },
    { s: 'B', ...SOLO, bajo: bajoSuave, terceras: { inst: 'ocarina', vel: .14 }, contra: { inst: 'pizz', vel: .1 } },
    { s: 'A', bajo: bajoSuave, terceras: { inst: 'ocarina', vel: .14 }, contra: { inst: 'cuerdasCortas', vel: .1 }, bateria: kit('suave', .5) },
    { s: 'puente', ...SOLO, lead: 0, arp: { vel: .17 }, pad: { vel: .1 } },
    // ── ola 2: un tono más arriba, entra el ritmo ───────────────────────────
    { s: 'A', trans: 2, ...SOLO, bajo: bajoSuave, terceras: { inst: 'ocarina', vel: .14 } },
    { s: 'C', trans: 2, bajo: bajoMarcha, terceras: { inst: 'ocarina', vel: .14 }, contra: { inst: 'pizz', vel: .11 }, bateria: kit('jrpg', .45) },
    { s: 'B', trans: 2, bajo: bajoMarcha, lead: { inst: 'metales', vel: .3 }, terceras: { inst: 'flauta', vel: .15 }, contra: { inst: 'cuerdasCortas', vel: .11 }, arp: chispas, bateria: kit('jrpg', .52), pad: { inst: 'cuerdas', vel: .08 } },
    { s: 'A', trans: 2, oct: 1, bajo: bajoMarcha, lead: metales, terceras: { inst: 'flauta', vel: .17 }, contra: { inst: 'cuerdasCortas', vel: .12 }, arp: chispas, bateria: kit('jrpg', .58), pad: { inst: 'cuerdas', vel: .09 } },
    { s: 'puente', trans: 2, ...SOLO, lead: 0, arp: { vel: .17 }, pad: { inst: 'cuerdas', vel: .11 } },
    // ── ola 3: dos tonos más, todo el grupo ────────────────────────────────
    { s: 'A', trans: 4, bajo: bajoMarcha, terceras: { inst: 'ocarina', vel: .15 }, arp: chispas, bateria: kit('jrpg', .5) },
    { s: 'B', trans: 4, bajo: bajoMarcha, lead: metales, terceras: { inst: 'flauta', vel: .17 }, contra: { inst: 'cuerdasCortas', vel: .12 }, arp: chispas, bateria: kit('jrpg', .58), pad: { inst: 'cuerdas', vel: .09 } },
    { s: 'C', trans: 4, oct: 1, bajo: bajoMarcha, lead: metales, terceras: { inst: 'metales', vel: .2 }, contra: { inst: 'cuerdasCortas', vel: .13 }, arp: chispas, bateria: kit('marcha', .62), pad: { inst: 'cuerdas', vel: .11 } },
    { s: 'A', trans: 4, oct: 1, bajo: { ...bajoMarcha, vel: .46 }, lead: metales, terceras: { inst: 'metales', vel: .22 }, contra: { inst: 'cuerdasCortas', vel: .14 }, arp: chispas, bateria: kit('marcha', .66), pad: { inst: 'cuerdas', vel: .12 } },
    // ── caída brusca y vuelta a casa ──────────────────────────────────────
    { s: 'A', ...SOLO },
    'fin',
  ],
};


// ═══ capas y ayudantes comunes a los demás movimientos ═══════════════════════════════
// OJO con «registro»: el grado 0 de la melodía suena en esa nota. Para que la melodía esté en la tonalidad de los
// acordes, registro debe ser la tónica (en cualquier octava). En «El hogar» (mov1) quedó a una quinta por encima
// (tónica + 7) y suena bien, así que se respeta; en el resto se usa la tónica.
const oca = { inst: 'ocarina', vel: .14 };
const pic = { inst: 'picolo', paso: 0, oct: 1, vel: .1 };            // flautín doblando el tema una octava arriba
const graveD = { inst: 'corno', paso: 0, oct: -1, vel: .2 };         // corno doblando una octava abajo
const bajoR = { modo: 'bounce', inst: 'bajoRock', vel: .38 };
const tubaB = { modo: 'bounce', inst: 'tuba', vel: .36 };
const oomPah = { modo: [0, 1], inst: 'tuba', vel: .34 };             // tónica y quinta: paso de marcha
const pz = { inst: 'pizz', vel: .11 }, cc = { inst: 'cuerdasCortas', vel: .12 };
const cuerd = v => ({ inst: 'cuerdas', vel: v }), viol = v => ({ inst: 'violines', vel: v });
const J = v => kit('jrpg', v), D = v => kit('desfile', v);

// ═══ II · El camino: el tema, en marcha y a plena luz ═══════════════════════════════
const CAMINO = {
  A: { melodia:
      '4 - 4 2 0 - 2 4 | 5 - 5 4 - - 2 - | 7 - 7 5 4 - 2 4 | 3 - 2 1 0 - - - |' +
      '4 - 4 2 0 - 2 4 | 5 - 5 4 5 - 7 - | 9 - 8 7 5 - 4 2 | 0 - - - _ _ _ _',
    acordes: ['Imaj7', 'vi7', 'IVmaj9', 'ii9', 'Imaj7', 'vi7', 'IVmaj9', 'Imaj9'] },
  B: { melodia:
      '0 - 2 - 4 - 5 - | 7 - 5 - 4 - 2 - | 1 - 3 - 5 - 7 - | 8 - 7 - 5 - 4 - |' +
      '2 - 4 - 5 - 7 - | 9 - 8 - 7 - 5 - | 6 - 4 - 5 - 7 - | 8 - - - _ _ _ _',
    acordes: ['I6', 'vi7', 'ii7', 'ii9', 'vi7', 'vi9', 'V9', 'V7sus4'] },
  C: { melodia:
      '4 - 4 5 - 4 2 - | 1 - - - 3 - 4 - | 5 - 7 - 9 - 7 - | 6 - - - 4 - 2 - |' +
      '3 - 5 - 7 - 9 - | 11 - - 9 - 7 - 4 | 5 - 3 - 1 - 3 - | 4 - - - _ _ _ _',
    acordes: ['Imaj7', 'V7sus4', 'vi7', 'iii7', 'IVmaj9', 'Imaj7', 'ii9', 'V7sus4'] },
  puente: { melodia: '', acordes: ['IVmaj9', 'Imaj7', 'vi9', 'V7sus4'] },
  intro: { melodia: '', acordes: ['Imaj7', 'IVmaj9'] },
  fin: { melodia: '2 - 1 - 0 - - - | 0 - - - - - - -', acordes: ['ii9', 'Imaj9'], rit: .3, final: 1 },
};
const MOV2 = {
  titulo: 'II. The Road', tituloEs: 'II. El camino',
  escena: 'estanque', variante: 'camino',
  tonica: 48, escala: 'MAY', compas: '4/4', bpm: 112, registro: 60,
  secciones: CAMINO,
  variantes: { camino: {
    arp: { modo: 'harp', inst: 'guitarraBrillante', vel: .13, pan: 'abierto' },
    pad: cuerd(.06), lead: { inst: 'flauta', vel: .19, pan: 0 },
    mezcla: { rev: .22, sala: .74 },
  } },
  forma: [
    // ola 1 · do mayor: el camino empieza, ligero
    { s: 'intro', ...SOLO, lead: 0, pad: 0, contra: pz },
    { s: 'A', ...SOLO, bateria: J(.4) },
    { s: 'C', ...SOLO, bajo: bajoR, contra: pz, bateria: J(.45) },
    { s: 'B', bajo: bajoR, terceras: oca, contra: pz, bateria: J(.5) },
    { s: 'A', bajo: bajoR, terceras: oca, contra: cc, bateria: J(.52) },
    { s: 'puente', ...SOLO, lead: 0, arp: { vel: .17 }, pad: cuerd(.1) },
    // ola 2 · re mayor: sube el flautín y los metales
    { s: 'A', trans: 2, bajo: bajoR, terceras: pic, bateria: J(.5) },
    { s: 'C', trans: 2, bajo: bajoR, lead: { inst: 'metales', vel: .3 }, terceras: pic, contra: cc, bateria: J(.55), pad: cuerd(.08) },
    { s: 'A', trans: 2, oct: 1, bajo: tubaB, lead: metales, terceras: pic, contra: cc, bateria: J(.58), pad: viol(.07) },
    { s: 'puente', trans: 2, ...SOLO, lead: 0, arp: { vel: .17 }, pad: viol(.1) },
    // ola 3 · fa mayor: todos los registros a la vez (tuba abajo, flautín arriba)
    { s: 'C', trans: 5, bajo: tubaB, terceras: pic, contra: cc, bateria: J(.55), pad: viol(.08) },
    { s: 'B', trans: 5, bajo: tubaB, lead: metales, terceras: { ...graveD, vel: .22 }, contra: cc, bateria: kit('marcha', .6), pad: viol(.09), arp: chispas },
    { s: 'A', trans: 5, oct: 1, bajo: { ...tubaB, vel: .42 }, lead: metales, terceras: pic, contra: cc, bateria: kit('marcha', .64), pad: viol(.11), arp: chispas },
    // caída y vuelta
    { s: 'A', ...SOLO },
    'fin',
  ],
};

// ═══ VI · Zarpar: la marcha (4/4) y la mar abierta (6/8) ═════════════════════════════
const MARCHA = {
  A: { melodia:
      '4 - - 4 7 - 4 - | 5 - - 5 7 - 5 - | 4 - - 4 7 - 9 - | 8 - 7 - 5 - - - |' +
      '4 - - 4 7 - 4 - | 5 - - 5 8 - 7 - | 9 - 8 - 7 - 5 - | 7 - - - _ _ _ _',
    acordes: ['Imaj7', 'vi7', 'Imaj7', 'ii7', 'Imaj7', 'IVmaj9', 'vi7', 'Imaj9'] },
  F: { melodia: '7 - - 7 - 9 - 11 | 14 - - - - - - - | 11 - - 9 - 7 - 4 | 7 - - - _ _ _ _',
    acordes: ['Imaj7', 'IVmaj9', 'I6', 'Imaj9'] },
  B: { melodia:
      '2 - 4 - 5 - 7 - | 9 - 8 - 7 - - - | 5 - 7 - 9 - 11 - | 10 - - - 9 - - - |' +
      '7 - 9 - 11 - 9 - | 10 - - - 8 - - - | 7 - 5 - 4 - 2 - | 7 - - - _ _ _ _',
    acordes: ['I6', 'ii7', 'vi7', 'IVmaj9', 'Imaj7', 'ii7', 'I6', 'Imaj9'] },
  C: { melodia:
      '7 - - 7 - 9 - 11 | 10 - - 10 - 9 - 7 | 11 - - 11 - 13 - 11 | 14 - - - - - 11 - |' +
      '12 - - 12 - 11 - 9 | 10 - - 12 - 14 - 12 | 11 - - - 8 - - - | 7 - - - _ _ _ _',
    acordes: ['Imaj7', 'IVmaj7', 'V7', 'Imaj7', 'vi7', 'IVmaj7', 'V7sus4', 'Imaj7'] },
  intro: { melodia: '', acordes: ['Imaj7', 'V7sus4'] },
  puente: { melodia: '', acordes: ['Imaj7', 'V7sus4', 'Imaj7', 'V7sus4'] },
  fin: { melodia: '7 - 9 - 11 - 14 - | 14 - - - - - - -', acordes: ['IVmaj9', 'Imaj9'], rit: .25, final: 1 },
};
const MOV6A = {
  titulo: 'VI. Set Sail (I) · The March', tituloEs: 'VI. Zarpar (I) · La marcha',
  escena: 'ruinas', variante: 'heroe',
  tonica: 53, escala: 'MAY', compas: '4/4', bpm: 126, registro: 53,
  secciones: MARCHA,
  variantes: { heroe: {
    arp: 0, pad: cuerd(.07), lead: { inst: 'metales', vel: .36, pan: 0 },
    mezcla: { rev: .18, sala: .7 },
  } },
  forma: [
    // la caja y la tuba llaman a formar
    { s: 'intro', lead: 0, terceras: 0, contra: 0, pad: 0, bajo: oomPah, bateria: D(.55) },
    // ola 1 · fa mayor: la tripulación se reúne
    { s: 'A', terceras: 0, contra: 0, bajo: oomPah, bateria: D(.55) },
    { s: 'A', terceras: pic, contra: cc, bajo: oomPah, bateria: D(.58) },
    { s: 'F', terceras: { ...graveD, vel: .24 }, contra: cc, bajo: oomPah, bateria: D(.6), lead: { inst: 'metales', vel: .44 } },
    { s: 'B', lead: viol(.3), terceras: { inst: 'flauta', vel: .13 }, contra: pz, bajo: oomPah, bateria: D(.42), pad: cuerd(.09) },
    { s: 'C', lead: { inst: 'organo', vel: .22 }, terceras: pic, contra: cc, bajo: oomPah, bateria: D(.6), pad: cuerd(.08) },
    // ola 2 · sol mayor: a bordo, más fuerte
    { s: 'A', trans: 2, terceras: pic, contra: cc, bajo: tubaB, bateria: D(.62), pad: viol(.08) },
    { s: 'C', trans: 2, lead: { inst: 'guitarraBrillante', vel: .42 }, terceras: pic, contra: cc, bajo: tubaB, bateria: D(.64), pad: viol(.09) },
    { s: 'F', trans: 2, terceras: { ...graveD, vel: .26 }, contra: cc, bajo: tubaB, bateria: D(.66), pad: viol(.09), lead: { inst: 'metales', vel: .46 } },
    { s: 'B', trans: 2, lead: viol(.3), terceras: pic, contra: cc, bajo: tubaB, bateria: D(.5), pad: viol(.1), arp: chispas },
    { s: 'A', trans: 2, oct: 1, terceras: pic, contra: cc, bajo: tubaB, bateria: D(.66), pad: viol(.1), arp: chispas },
    // ola 3 · la mayor: zarpan
    { s: 'A', trans: 4, terceras: pic, contra: cc, bajo: tubaB, bateria: D(.68), pad: viol(.1), arp: chispas },
    { s: 'C', trans: 4, lead: viol(.36), terceras: { ...graveD, vel: .24 }, contra: cc, bajo: tubaB, bateria: D(.7), pad: viol(.1), arp: chispas },
    { s: 'F', trans: 4, oct: 0, terceras: { ...graveD, vel: .28 }, contra: cc, bajo: { ...tubaB, vel: .42 }, bateria: D(.7), pad: viol(.11), arp: chispas, lead: { inst: 'metales', vel: .48 } },
    { s: 'A', trans: 4, oct: 1, terceras: pic, contra: cc, bajo: { ...tubaB, vel: .42 }, bateria: D(.72), pad: viol(.12), arp: chispas },
    { s: 'fin', trans: 4, terceras: pic, contra: cc, bajo: tubaB, bateria: D(.7), pad: viol(.12) },
  ],
};

// la mar abierta: 6/8 de canción marinera; sigue la subida de tono (la mayor)
const MAR = {
  A: { melodia:
      '0 - 2 4 - 4 | 5 - 4 2 - - | 0 - 2 4 - 7 | 6 - 5 4 - - |' +
      '0 - 2 4 - 4 | 5 - 7 9 - 7 | 6 - 5 4 2 1 | 0 - - - - -',
    acordes: ['Imaj7', 'vi7', 'Imaj7', 'V7', 'Imaj7', 'IVmaj7', 'V13', 'Imaj9'] },
  B: { melodia:
      '4 - 5 7 - 9 | 11 - - 9 - - | 8 - 7 5 - 4 | 5 - - - - - |' +
      '4 - 5 7 - 9 | 11 - 12 14 - 12 | 11 - 9 8 7 5 | 7 - - - - -',
    acordes: ['IVmaj9', 'Imaj9', 'ii7', 'vi7', 'IVmaj9', 'Imaj9', 'V7', 'Imaj9'] },
  C: { melodia:
      '10 - - 12 - 10 | 11 - 13 - - 11 | 12 - - 14 - 12 | 10 - - - - - |' +
      '14 - 12 11 - 9 | 8 - 10 12 - 10 | 11 - 9 8 - 6 | 7 - - - - -',
    acordes: ['IVmaj9', 'V7', 'vi7', 'IVmaj7', 'Imaj9', 'ii7', 'V7', 'Imaj9'] },
  V: { melodia:
      '4 - 4 5 - 4 | 2 - - 0 - - | 4 - 4 7 - 4 | 6 - 4 - - - |' +
      '7 - 7 9 - 7 | 5 - 5 7 - 5 | 6 - 4 - 1 - | 0 - - - - -',
    acordes: ['Imaj7', 'vi7', 'Imaj7', 'V7', 'Imaj7', 'IVmaj7', 'V13', 'Imaj9'] },
  intro: { melodia: '', acordes: ['Imaj7', 'V7'] },
  puente: { melodia: '', acordes: ['IVmaj9', 'Imaj7', 'V7', 'Imaj7'] },
  fin: { melodia: '4 - 2 - 0 - | 0 - - - - -', acordes: ['IVmaj9', 'Imaj9'], rit: .35, final: 1 },
};
const MOV6B = {
  titulo: 'VI. Set Sail (II) · Open Sea', tituloEs: 'VI. Zarpar (II) · La mar abierta',
  escena: 'farolillos', variante: 'camino',
  tonica: 57, escala: 'MAY', compas: '6/8', bpm: 100, registro: 69,
  secciones: MAR,
  variantes: { camino: {
    arp: { modo: 'harp', inst: 'arpaBrillante', vel: .11, pan: 'abierto' },
    pad: cuerd(.07), lead: { inst: 'flauta', vel: .19, pan: 0 },
    mezcla: { rev: .3, sala: .8 },
  } },
  forma: [
    { s: 'intro', ...SOLO, lead: 0, arp: { vel: .17 }, pad: cuerd(.1) },
    // ola 1 · la mar en calma: el barco se aleja
    { s: 'A', ...SOLO },
    { s: 'A', ...SOLO, bajo: bajoR, contra: pz, bateria: J(.4) },
    { s: 'B', oct: -1, bajo: bajoR, lead: viol(.3), terceras: oca, contra: pz, bateria: J(.45) },
    { s: 'V', bajo: bajoR, lead: { inst: 'guitarraBrillante', vel: .3 }, terceras: oca, contra: cc, bateria: J(.5) },
    { s: 'puente', ...SOLO, lead: 0, arp: { vel: .17 }, pad: cuerd(.11) },
    // ola 2 · viento a favor: si mayor
    { s: 'A', trans: 2, bajo: bajoR, terceras: pic, bateria: J(.52) },
    { s: 'C', trans: 2, oct: -1, bajo: tubaB, lead: { inst: 'organo', vel: .17 }, terceras: { inst: 'flauta', vel: .14 }, contra: cc, bateria: J(.54), pad: viol(.08) },
    { s: 'B', trans: 2, oct: -1, bajo: tubaB, lead: viol(.32), terceras: { inst: 'flauta', vel: .14 }, contra: cc, bateria: J(.56), pad: viol(.08) },
    { s: 'V', trans: 2, oct: 1, bajo: tubaB, lead: metales, terceras: pic, contra: cc, bateria: J(.6), pad: viol(.09), arp: chispas },
    { s: 'puente', trans: 2, ...SOLO, lead: 0, arp: { vel: .17 }, pad: viol(.11) },
    // ola 3 · tormenta de gloria: do mayor, el clímax de toda la pieza
    { s: 'A', trans: 3, bajo: tubaB, terceras: pic, contra: cc, bateria: kit('marcha', .62), pad: viol(.09), arp: chispas },
    { s: 'C', trans: 3, oct: -1, bajo: tubaB, lead: viol(.36), terceras: pic, contra: cc, bateria: kit('marcha', .64), pad: viol(.1), arp: chispas },
    { s: 'B', trans: 3, oct: -1, bajo: tubaB, lead: metales, terceras: { ...graveD, vel: .24 }, contra: cc, bateria: kit('marcha', .66), pad: viol(.1), arp: chispas },
    { s: 'A', trans: 3, oct: 1, bajo: { ...tubaB, vel: .44 }, lead: metales, terceras: pic, contra: cc, bateria: kit('marcha', .7), pad: viol(.12), arp: chispas },
    { s: 'fin', trans: 3, terceras: pic, contra: cc, bajo: tubaB, bateria: kit('marcha', .66), pad: viol(.12) },
  ],
};

const AVENTURA = { mov1: MOV1, mov2: MOV2, mov6a: MOV6A, mov6b: MOV6B };
for (const [id, c] of Object.entries(AVENTURA)) { c.id = id; c.aventura = 1; }
module.exports = { AVENTURA };
