// Arreglos por variante. Cada canción hereda estas capas y puede
// sobrescribir cualquier cosa en cancion.variantes[variante].
//
// Capas: lead, terceras (voz paralela una 3ª por debajo), contra (contramelodía
// de notas guía), arp ('16' arpegio rápido · 'harp' arpa lenta), pad, teclas
// (acordes rítmicos), bajo, bateria. null = capa apagada.
'use strict';

const VARIANTES = {
  dia: {
    nombre: 'Día', emoji: '☀️',
    lead:     { inst: 'pulso25', vel: .34, pan: 0 },
    terceras: { inst: 'pulso50', vel: .15, pan: .35 },
    contra:   { inst: 'flauta', vel: .2, pan: -.3 },
    arp:      { modo: '16', inst: 'chispa', vel: .07, pan: .3 },
    pad:      null,
    teclas:   null,
    bajo:     { modo: 'bounce', inst: 'bajo', vel: .4 },
    bateria:  { kit: 'dia', vel: .5 },
    mezcla:   { rev: .2, sala: .72, eco: .12, ecoFb: .28, lp: 8500, swing: 0, humano: .3 },
  },
  noche: {
    nombre: 'Noche', emoji: '🌙', tempo: .8,
    lead:     { inst: 'flauta', vel: .42, pan: 0 },
    terceras: { inst: 'ocarina', vel: .16, pan: .3 },
    contra:   { inst: 'padTri', vel: .14, pan: -.25 },
    arp:      { modo: 'harp', inst: 'arpa', vel: .17, pan: 'abierto' },
    pad:      { inst: 'pad', vel: .06 },
    teclas:   null,
    bajo:     { modo: 'drone', inst: 'bajo', vel: .3 },
    bateria:  null,
    mezcla:   { rev: .42, sala: .9, amort: .55, eco: .3, ecoFb: .42, lp: 6000, swing: 0, humano: .4 },
  },
  lofi: {
    nombre: 'Lofi', emoji: '🎧', tempo: .86,
    lead:     { inst: 'suave', vel: .36, pan: 0 },
    terceras: { inst: 'ocarina', vel: .13, pan: .3 },
    contra:   { inst: 'flauta', vel: .16, pan: -.3 },
    arp:      null,
    pad:      null,
    teclas:   { inst: 'teclas', vel: .085, septimas: 1, novenas: 1, ritmo: 'lofi' },
    bajo:     { modo: 'lofi', inst: 'bajoLofi', vel: .5 },
    bateria:  { kit: 'boombap', vel: .65 },
    mezcla:   { rev: .2, sala: .7, amort: .6, eco: .14, ecoFb: .3, lp: 3600, swing: .3, humano: 1, cinta: 1, vinilo: .9 },
  },
};
// Lluvia = Noche con lluvia de fondo
VARIANTES.lluvia = Object.assign({}, VARIANTES.noche, {
  nombre: 'Lluvia', emoji: '🌧️', base: 'noche',
  mezcla: Object.assign({}, VARIANTES.noche.mezcla, { lluvia: 1 }),
});

// Patrones de batería: un elemento por paso (corchea en 4/4, corchea en 6/8).
// Letras: k bombo · s caja · h charles · o charles abierto · t tom · K/S boom-bap · z shaker · r aro
// Mayúscula/minúscula importa; un número delante cambia el volumen (p. ej. '5h' = 50 %).
const KITS = {
  dia: {
    8: ['k h', 'h', 'r 6h', 'h', '6k h', 'k h', 'r 6h', '5z'],
    6: ['k 6h', '4h', '5h', 't 6h', '4h', '5z'],
  },
  boombap: {
    8: ['K 6h', '4h', 'S 6h', '4h 3K', '5h', 'K 6h', 'S 6h', '3S 4h'],
    6: ['K 6h', '4h', '5h', 'S 6h', '4h', '3K 5h'],
  },
  suave: {
    8: ['6k', '', '5z', '', '5k', '', '5z', '3z'],
    6: ['6k', '', '4z', '5t', '', '4z'],
  },
};

module.exports = { VARIANTES, KITS };
