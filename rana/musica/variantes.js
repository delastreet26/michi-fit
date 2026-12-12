// Arreglos del canal de la rana. Mismo sistema de capas que la torre (ver torre/musica/ESTILO.md):
// lead, terceras, contra, arp, pad, teclas, bajo, bateria. null = capa apagada.
// Aquí el tempo de la canción es el real (tempo: 1): todo es lofi.
'use strict';

const BASE_LOFI = {
  tempo: 1,
  teclas:  { inst: 'rhodes', vel: .085, septimas: 1, novenas: 1 },
  bajo:    { modo: 'lofi', inst: 'bajoSub', vel: .42 },
  bateria: { kit: 'lofi', vel: .66 },
  // fūrin: campanita de viento muy suave, en ~1 de cada 4 compases
  adornos: { inst: 'campana', vel: .03, prob: .25 },
};
// mezcla común del lofi: sidechain suave, chorus en las teclas, batería polvorienta, intro que se abre
const MEZCLA_LOFI = { duck: .3, duckSuelta: .22, chorus: .4, lpBat: 6500, abrir: 380 };   // (barridos: «shhh» al revés antes de cada sección; quitado, cansaba)

const VARIANTES = {
  // Estanque japonés: shakuhachi y koto sobre piano eléctrico, cinta y vinilo
  estanque: Object.assign({}, BASE_LOFI, {
    nombre: 'Estanque',
    lead:     { inst: 'shaku', vel: .34, pan: 0 },
    terceras: { inst: 'koto', vel: .12, pan: .3 },
    contra:   { inst: 'flauta', vel: .13, pan: -.3 },
    arp:      { modo: 'harp', inst: 'koto', vel: .075, pan: 'abierto' },
    pad:      null,
    mezcla:   { ...MEZCLA_LOFI, rev: .26, sala: .78, amort: .55, eco: .2, ecoFb: .32, lp: 3800, swing: .28, humano: 1, cinta: 1, vinilo: .9 },
  }),
  // Neón: la charca cyberpunk. Pulso filtrado, pad desafinado, arpegio rápido, más eco
  neon: Object.assign({}, BASE_LOFI, {
    nombre: 'Neón',
    lead:     { inst: 'neonLead', vel: .3, pan: 0 },
    terceras: { inst: 'shaku', vel: .14, pan: .3 },
    contra:   { inst: 'koto', vel: .12, pan: -.3 },
    arp:      { modo: '16', inst: 'chispa', vel: .05, pan: .3 },
    pad:      { inst: 'neonPad', vel: .045 },
    mezcla:   { ...MEZCLA_LOFI, rev: .32, sala: .85, amort: .5, eco: .24, ecoFb: .38, lp: 4200, swing: .22, humano: .9, cinta: 1, vinilo: .6 },
  }),
};
// Bosque: ocarina y arpa, aire celta; pad de triángulo muy bajo, sin lluvia
VARIANTES.bosque = Object.assign({}, BASE_LOFI, {
  nombre: 'Bosque',
  lead:     { inst: 'ocarina', vel: .3, pan: 0 },
  terceras: { inst: 'flauta', vel: .1, pan: .3 },
  contra:   { inst: 'flauta', vel: .11, pan: -.3 },
  arp:      { modo: 'harp', inst: 'arpa', vel: .09, pan: 'abierto' },
  pad:      { inst: 'padTri', vel: .035 },
  mezcla:   { ...MEZCLA_LOFI, rev: .28, sala: .8, amort: .5, eco: .18, ecoFb: .3, lp: 4000, swing: .26, humano: 1, cinta: 1, vinilo: .7 },
});
// Ruinas: flauta con campanitas lejanas, más reverb (piedra), pad oscuro
VARIANTES.ruinas = Object.assign({}, BASE_LOFI, {
  nombre: 'Ruinas',
  lead:     { inst: 'flauta', vel: .3, pan: 0 },
  terceras: { inst: 'ocarina', vel: .1, pan: .3 },
  contra:   { inst: 'koto', vel: .11, pan: -.3 },
  arp:      { modo: 'harp', inst: 'campana', vel: .045, pan: 'abierto' },
  pad:      { inst: 'pad', vel: .04 },
  mezcla:   { ...MEZCLA_LOFI, rev: .36, sala: .88, amort: .45, eco: .2, ecoFb: .34, lp: 3800, swing: .26, humano: 1, cinta: 1, vinilo: .8 },
});
// Piano: piano de fieltro al frente, arpegio de guitarra de nailon, Rhodes muy de fondo
VARIANTES.piano = Object.assign({}, BASE_LOFI, {
  nombre: 'Piano',
  lead:     { inst: 'piano', vel: .48, pan: 0 },
  terceras: { inst: 'piano', vel: .2, pan: .15 },
  contra:   { inst: 'flauta', vel: .1, pan: -.3 },
  arp:      { modo: 'harp', inst: 'guitarra', vel: .075, pan: 'abierto' },
  pad:      null,
  teclas:   { inst: 'rhodes', vel: .065, septimas: 1, novenas: 1 },
  mezcla:   { ...MEZCLA_LOFI, rev: .3, sala: .8, amort: .55, eco: .16, ecoFb: .3, lp: 4200, swing: .26, humano: 1, cinta: 1, vinilo: .9 },
});
// Nailon: guitarra al frente, arpegio de piano, Rhodes de fondo
VARIANTES.nailon = Object.assign({}, BASE_LOFI, {
  nombre: 'Nailon',
  lead:     { inst: 'guitarraBrillante', vel: .7, pan: 0 },
  terceras: { inst: 'guitarra', vel: .3, pan: .2 },
  contra:   { inst: 'flauta', vel: .1, pan: -.3 },
  arp:      { modo: 'harp', inst: 'piano', vel: .05, pan: 'abierto' },
  pad:      null,
  teclas:   { inst: 'rhodes', vel: .07, septimas: 1, novenas: 1 },
  mezcla:   { ...MEZCLA_LOFI, rev: .28, sala: .8, amort: .55, eco: .2, ecoFb: .3, lp: 4400, swing: .26, humano: 1, cinta: 1, vinilo: .9 },
});
VARIANTES.nailonLluvia = Object.assign({}, VARIANTES.nailon, { nombre: 'Nailon con lluvia', base: 'nailon',
  mezcla: Object.assign({}, VARIANTES.nailon.mezcla, { lluvia: .3 }) });
VARIANTES.estanqueLluvia = Object.assign({}, VARIANTES.estanque, { nombre: 'Estanque con lluvia', base: 'estanque',
  mezcla: Object.assign({}, VARIANTES.estanque.mezcla, { lluvia: .35 }) });
VARIANTES.neonLluvia = Object.assign({}, VARIANTES.neon, { nombre: 'Neón con lluvia', base: 'neon',
  mezcla: Object.assign({}, VARIANTES.neon.mezcla, { lluvia: .3 }) });
// la torre usaba estas tres; se dejan por compatibilidad con el secuenciador
// --- JRPG de 16/32 bits: arreglo limpio, sin vinilo ni cinta; sala de piedra corta ---
const MEZCLA_JRPG = { duck: 0, chorus: .35, rev: .2, sala: .72, amort: .5, eco: .1, ecoFb: .2, lp: 9500, swing: .06, humano: .5, cinta: 0, vinilo: 0 };
const BASE_JRPG = {
  tempo: 1,
  teclas:  null, adornos: null,
  bajo:    { modo: 'bounce', inst: 'bajoRock', vel: .36 },
  bateria: { kit: 'jrpg', vel: .6 },
  pad:     { inst: 'cuerdas', vel: .07 },
  mezcla:  MEZCLA_JRPG,
};
// Héroe: metales al frente, flauta que contesta, arpa de arpegio y cuerdas debajo
VARIANTES.heroe = Object.assign({}, BASE_JRPG, { nombre: 'Héroe',
  lead:     { inst: 'metales', vel: .42, pan: 0 },
  terceras: { inst: 'flauta', vel: .16, pan: .25 },
  contra:   { inst: 'cuerdasCortas', vel: .1, pan: -.3 },
  arp:      { modo: 'harp', inst: 'arpa', vel: .09, pan: 'abierto' } });
// Camino: flauta al frente, guitarra de arpegio, pad de cuerdas
VARIANTES.camino = Object.assign({}, BASE_JRPG, { nombre: 'Camino',
  lead:     { inst: 'flauta', vel: .19, pan: 0 },
  terceras: { inst: 'ocarina', vel: .14, pan: .25 },
  contra:   { inst: 'pizz', vel: .1, pan: -.3 },
  arp:      { modo: 'harp', inst: 'guitarra', vel: .12, pan: 'abierto' } });
// Combate: cuerdas y metales, bajo a corcheas, marcha de timbales
VARIANTES.combate = Object.assign({}, BASE_JRPG, { nombre: 'Combate',
  lead:     { inst: 'metales', vel: .44, pan: 0 },
  terceras: { inst: 'cuerdas', vel: .14, pan: .25 },
  contra:   { inst: 'cuerdasCortas', vel: .14, pan: -.3 },
  arp:      { modo: '16', inst: 'pulso25', vel: .05, pan: .3 },
  bajo:     { modo: 'bounce', inst: 'bajoRock', vel: .42 },
  bateria:  { kit: 'marcha', vel: .64 } });
VARIANTES.dia = VARIANTES.estanque; VARIANTES.noche = VARIANTES.estanque; VARIANTES.lofi = VARIANTES.estanque;

// Patrones por corchea (8 pasos = un compás de 4/4). «5K» = bombo al 50 %, «2g+» = nota fantasma
// de caja en la semicorchea siguiente. «var8» sustituye al patrón en el 4.º compás de cada 4 (remate).
const KITS = {
  // noche: bombo suave, aro en lugar de caja, shaker y casi sin charles (como con escobillas)
  noche: {
    8:    ['6K 4z', '3z', '6r 4z', '3z 5K+', '5K 4z', '3z', '6r 4z', '3z 2r+'],
    var8: ['6K 4z', '3z', '6r 4z', '3z 5K+', '5K 4z', '3z 2r+', '6r 4z', '4o'],
    6:    ['6K 4z', '3z', '3z', '6r 4z', '3z', '4K 3z'],
  },
  lofi: {
    8:    ['K 7h', '3h 2g+', 'S 6h', '4h 6K+', '6K 6h 2g+', '4h', 'S 6h', '4h 2g+'],
    var8: ['K 7h', '3h 2g+', 'S 6h', '4h 6K+', '6K 6h', '4h 3g+', 'S 5h 3g+', '4o 4S+'],
    6:    ['K 6h', '3h 2g+', '4h', 'S 6h', '4h', '5K 4h 2g+'],
  },
  // jazz: ride con la figura «ding, ding-a-ding», pedal de charles en 2 y 4, bombo apenas insinuado, caja fantasma en la variación
  jazz: {
    8:    ['2k d', '', 'd 6p', '4d', '2k d', '', 'd 6p', '4d'],
    var8: ['2k d', '', 'd 6p', '4d', '2k d', '3g', 'd 6p', '4d 2g+'],
    6:    ['d', '', '4d', 'd', '', '4d'],
  },
  boombap: {
    8: ['K 6h', '4h', 'S 6h', '4h 3K', '5h', 'K 6h', 'S 6h', '3S 4h'],
    6: ['K 6h', '4h', '5h', 'S 6h', '4h', '3K 5h'],
  },
  suave: {
    8: ['6K 5h', '3h', '5r 5h', '3h', '4K 5h', '4K 3h', '5r 5h', '3z'],
    6: ['6K', '', '4z', '5r', '', '4z'],
  },
  dia: { 8: ['k h', 'h', 'r 6h', 'h', '6k h', 'k h', 'r 6h', '5z'], 6: ['k 6h', '4h', '5h', 't 6h', '4h', '5z'] },
  // JRPG: bombo y caja secos de 16 bits, charles constante, remate con toms cada 4 compases
  jrpg: {
    8:    ['k 5h', '4h', 's 5h', '4h', '6k 5h', 'k 4h', 's 5h', '4h 3k+'],
    var8: ['k 5h', '4h', 's 5h', '4h', '6k 5h', 'm 4h', 'm 5h', 's 5h 4m+'],
    6:    ['k 5h', '4h', '4h', 's 5h', '4h', '4h'],
  },
  // desfile: marcha casi militar. Timbal y caja con redobles de semicorchea; remate con platillo
  desfile: {
    8:    ['T 5h 6M', '3M+ 4h', '5M 3M+', '4M 4h 3M+', 'T 5h 6M', '3M+ 4h', '5M 3M+', '6M 3M+ 3M'],
    var8: ['T 5h 6M', '3M+ 4h', '5M 3M+', '4M 4h 3M+', 'T 6M', '4M 3M+', '5M 4M+', 'c 6M 4M+'],
    6:    ['T 5h', '4M', '4h', '6M 5h', '4M', '4h'],
  },
  // marcha: timbal al inicio del compás, caja redoblada, platillo en el remate
  marcha: {
    8:    ['T 5h', '4h', 's 5h', '4h', 'T 5h', '3T+ 4h', 's 5h', 's 4h'],
    var8: ['T 5h', '4h', 's 5h', '4h', 'T 5h', 'm 4h', 'm 5h', 'c 5s'],
    6:    ['T 5h', '4h', '4h', 's 5h', '4h', '4h'],
  },
};

module.exports = { VARIANTES, KITS };
