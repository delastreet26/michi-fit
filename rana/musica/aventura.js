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
    { s: 'A', ...SOLO, bajo: bajoSuave, contra: { inst: 'pizz', vel: .1 } },
    { s: 'B', ...SOLO, bajo: bajoSuave, terceras: { inst: 'ocarina', vel: .14 }, contra: { inst: 'pizz', vel: .1 } },
    { s: 'A', bajo: bajoSuave, terceras: { inst: 'ocarina', vel: .14 }, contra: { inst: 'cuerdasCortas', vel: .1 }, bateria: kit('suave', .5) },
    { s: 'puente', ...SOLO, lead: 0, arp: { vel: .17 }, pad: { vel: .1 } },
    // ── ola 2: un tono más arriba, entra el ritmo ───────────────────────────
    { s: 'A', trans: 2, ...SOLO, bajo: bajoSuave, terceras: { inst: 'ocarina', vel: .14 } },
    { s: 'A', trans: 2, bajo: bajoMarcha, terceras: { inst: 'ocarina', vel: .14 }, contra: { inst: 'pizz', vel: .11 }, bateria: kit('jrpg', .45) },
    { s: 'B', trans: 2, bajo: bajoMarcha, lead: { inst: 'metales', vel: .3 }, terceras: { inst: 'flauta', vel: .15 }, contra: { inst: 'cuerdasCortas', vel: .11 }, arp: chispas, bateria: kit('jrpg', .52), pad: { inst: 'cuerdas', vel: .08 } },
    { s: 'A', trans: 2, oct: 1, bajo: bajoMarcha, lead: metales, terceras: { inst: 'flauta', vel: .17 }, contra: { inst: 'cuerdasCortas', vel: .12 }, arp: chispas, bateria: kit('jrpg', .58), pad: { inst: 'cuerdas', vel: .09 } },
    { s: 'puente', trans: 2, ...SOLO, lead: 0, arp: { vel: .17 }, pad: { inst: 'cuerdas', vel: .11 } },
    // ── ola 3: dos tonos más, todo el grupo ────────────────────────────────
    { s: 'A', trans: 4, bajo: bajoMarcha, terceras: { inst: 'ocarina', vel: .15 }, arp: chispas, bateria: kit('jrpg', .5) },
    { s: 'B', trans: 4, bajo: bajoMarcha, lead: metales, terceras: { inst: 'flauta', vel: .17 }, contra: { inst: 'cuerdasCortas', vel: .12 }, arp: chispas, bateria: kit('jrpg', .58), pad: { inst: 'cuerdas', vel: .09 } },
    { s: 'A', trans: 4, oct: 1, bajo: bajoMarcha, lead: metales, terceras: { inst: 'metales', vel: .2 }, contra: { inst: 'cuerdasCortas', vel: .13 }, arp: chispas, bateria: kit('marcha', .62), pad: { inst: 'cuerdas', vel: .11 } },
    { s: 'A', trans: 4, oct: 1, bajo: { ...bajoMarcha, vel: .46 }, lead: metales, terceras: { inst: 'metales', vel: .22 }, contra: { inst: 'cuerdasCortas', vel: .14 }, arp: chispas, bateria: kit('marcha', .66), pad: { inst: 'cuerdas', vel: .12 } },
    // ── caída brusca y vuelta a casa ──────────────────────────────────────
    { s: 'A', ...SOLO },
    'fin',
  ],
};

const AVENTURA = { mov1: MOV1 };
for (const [id, c] of Object.entries(AVENTURA)) { c.id = id; c.aventura = 1; }
module.exports = { AVENTURA };
