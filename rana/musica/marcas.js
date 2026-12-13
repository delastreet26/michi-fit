// node marcas.js > marcas.json — secciones de cada tema del álbum de la taberna (para colocar los cortes de plano del vídeo)
'use strict';
const { CANCIONES } = require('./canciones');
const T = [0, 1, 2, 3, 4, 5, 6, 7, 8].map(n => require('./taberna' + n)['TABERNA' + n]);
require('./taberna4');
const { ALBUM, FICHAS } = require('./album');
Object.assign(CANCIONES, ...T, ALBUM);
const { construir } = require('./motor/secuencia');
const LISTA = [
  ['neonRooftopGroove', 'tabernaBanger', 'Neon Rooftop Groove'], ['neonNightcap', 'tabernaJazz', 'Neon Nightcap'],
  ['cobreMedianoche', 'alb_cobreMedianoche', 'Midnight Copper Lounge'], ['lluviaEnElCristal', 'tabernaSax', 'Rain on the Glass'],
  ['ultimoTren', 'tabernaPiano', 'Last Train to Neon Street'], ['reflejoDeNeon', 'alb_reflejoDeNeon', 'Neon Reflections'],
  ['latonYEngranajes', 'tabernaSalon', 'Brass & Gears'], ['cenizaYLuna', 'alb_cenizaYLuna', 'Ash & Moonlight'],
  ['suenosCromados', 'tabernaVibra', 'Chrome Dreams'], ['tinteAzul', 'alb_tinteAzul', 'Blue Ink Alley'],
  ['humoYMetal', 'tabernaNoir', 'Smoke & Brass'], ['pianoDeLaBarra', 'alb_pianoDeLaBarra', 'The Bar Piano'],
  ['discoViejo', 'alb_discoViejo', 'Old Record Waltz'], ['vaporDeBronce', 'alb_vaporDeBronce', 'Bronze Steam'],
  ['lunaCromada', 'alb_lunaCromada', 'Chrome Moon'], ['cuerdasAzulNeon', 'tabernaGuitarra', 'Blue Neon Strings'],
  ['ultimoCliente', 'alb_ultimoCliente', 'The Last Customer'], ['amanecerEnLaBarra', 'alb_amanecerEnLaBarra', 'Dawn at the Counter'],
  ['ultimaRonda', 'tabernaCierre', 'Last Call'],
];
const out = LISTA.map(([id, v, titulo]) => { const r = construir(CANCIONES[id], v); return { titulo, id, fin: r.fin, marcas: r.marcas.map(m => ({ s: m.seccion, t: +m.t.toFixed(2) })) }; });
console.log(JSON.stringify(out, null, 1));
