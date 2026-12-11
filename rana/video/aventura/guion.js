// Guion de «Pip's Great Adventure»: cada canción es una serie de láminas casi quietas (tipo fondo de pantalla).
// Lámina: { bg, w (peso de duración), cast: [[nombre, x, y, opciones]], pri: [capas de primer plano], lines: [[quién, texto]], fx(L,t,tl,c) }
'use strict';
const { kf } = require('./arte');
const PJ = require('./personajes'), DC = require('./decorados');

// grupo en formación tranquila (poses y mochilas personalizables)
const G = (y = 182, o = {}) => [
  ['pip', o.px || 120, y, { pose: 'idle', mochila: 1, ...(o.pip || {}) }],
  ['mochi', o.mx || 168, y + 3, { ...(o.mochi || {}) }],
  ['bruno', o.bx || 224, y + 2, { ...(o.bruno || {}) }],
  ['luna', o.lx || 280, y + 3, { ...(o.luna || {}) }],
];
const P = ['hierba', 'polvo'];

const CAP = { 1: ['CHAPTER I', 'A QUIET POND'], 4: ['CHAPTER II', 'THE ROAD'], 9: ['CHAPTER III', 'A STRANGER'], 12: ['CHAPTER IV', 'THE VILLAGE'], 16: ['CHAPTER V', 'INTO THE DARK'], 21: ['CHAPTER VI', 'SET SAIL'] };

const S = {};
// 1 ── Home
S.mov1 = [
  { bg: 'cuarto', w: 2, cast: [['cama', 210, 196], ['pip', 214, 183, { pose: 'sleep' }], ['gallo', 70, 196, {}]], pri: ['rayos'], rayos: '#ffe0a0', lines: [['gallo', 'COCK-A-DOODLE-DOO!'], ['pip', 'Five more minutes... zzz...']] },
  { bg: 'rio', w: 3, cast: [['pip', 130, 202, { pose: 'fish', mochila: 0, linea: [72, -22] }]], pri: ['hierba', 'polvo'], lines: [['pip', 'Perfect morning. Perfect pond. Zero fish.'], ['pip', 'They are just shy. That is all.']] },
  { bg: 'rio', w: 2, cast: [['pip', 130, 202, { pose: 'shock', mochila: 0 }], ['botella', 215, 172]], pri: ['hierba', 'polvo'], lines: [['pip', 'A bottle?! With a MAP inside?!'], ['pip', 'The Golden Fish... at the end of the world?']] },
  { bg: 'dia', w: 2, cast: [['pip', 150, 188, { pose: 'cheer', mochila: 1 }], ['caracol', 250, 192]], pri: P, lines: [['pip', 'A fish of GOLD. I have to go.'], ['pip', "Just me, my rod, and... a sandwich."]] },
];
// 2 ── Morning in the village
S.mov1b = [
  { bg: 'plaza', w: 1, cast: [['pip', 120, 190, { pose: 'walk', mochila: 1 }], ['pato', 280, 192, { flip: 1 }]], pri: ['polvo'], lines: [['pato', 'Quack. Nice hat, frog.']] },
  { bg: 'rio', w: 1, cast: [['pip', 130, 202, { pose: 'fish', mochila: 1, linea: [72, -22] }], ['pato', 250, 206, { flip: 1 }]], pri: P, lines: [['pip', 'Maybe in this river...'], ['pato', 'Quack. Try the pond.']] },
];
// 3 ── Packing the bag
S.mov1c = [
  { bg: 'cuarto', w: 1, cast: [['pip', 190, 186, { pose: 'idle', mochila: 1 }], ['cama', 300, 196]], pri: ['rayos'], rayos: '#c8d8ff', lines: [['pip', 'Rod. Rod. Spare rod. Tiny rod...'], ['pip', 'And one sandwich. Priorities!']] },
  { bg: 'camino', w: 1, cast: [['pip', 130, 190, { pose: 'cheer', mochila: 1 }]], pri: P, lines: [['pip', 'Nine thousand kilometers? Easy!']] },
];
// 4 ── The Road
S.mov2 = [
  { bg: 'camino', w: 2, cast: [['cartelMadera', 250, 140, { s: "WORLD'S END 9999 KM" }], ['pip', 140, 196, { pose: 'idle', mochila: 1 }]], pri: P, lines: [['pip', '...Is that a typo?']] },
  { bg: 'camino', w: 2, cast: [['pip', 200, 196, { pose: 'walk', mochila: 1 }]], pri: ['hierba', 'polvo', 'rayos'], rayos: '#fff4c0', lines: [['pip', 'La la la... ow! Rock!']] },
];
// 5 ── Meadow
S.mov2b = [
  { bg: 'pradera', w: 1, cast: [['pip', 190, 196, { pose: 'sleep', mochila: 1 }]], pri: ['hierba', 'polvo'], lines: [['pip', 'Just a tiny nap...']] },
];
// 6 ── Gone Fishing
S.mov2e = [
  { bg: 'rio', w: 3, cast: [['pip', 150, 202, { pose: 'fish', mochila: 1, linea: [72, -22] }]], pri: P, lines: [['pip', 'Quiet river. Good feeling.'], ['pip', 'A boot. Again?!']] },
  { bg: 'rio', w: 2, cast: [['pip', 150, 202, { pose: 'shock', mochila: 1 }], ['pez', 250, 176, { c: '#ff9a3a', esc: 1.4, flip: 1 }]], pri: P, lines: [['pip', 'A BITE! A real one! Whoa--!'], ['pip', 'Dinner is served!']] },
];
// 7 ── Mountain Pass
S.mov2c = [
  { bg: 'montana', w: 2, cast: [['pip', 160, 190, { pose: 'idle', mochila: 1 }]], pri: ['polvo'], lines: [['pip', 'My hat! Come back!']] },
  { bg: 'montana', w: 2, cast: [['pip', 230, 190, { pose: 'cheer', mochila: 1, sombrero: 0 }]], pri: ['polvo'], lines: [['pip', 'I can see the whole world from here!']] },
];
// 8 ── Starry Camp
S.mov2d = [
  { bg: 'noche', w: 1, cast: [['hoguera', 200, 196], ['pip', 150, 196, { pose: 'sit', mochila: 1 }]], pri: ['hierbaN', 'polvo'], polvo: '#ffd890', lines: [['pip', 'A shooting star! I wish for... a BIGGER fish.']] },
];
// 9 ── A Stranger Appears
S.mov3a = [
  { bg: 'ruinas', w: 1, cast: [['pip', 150, 190, { pose: 'idle', mochila: 1 }], ['mochi', 270, 192, { flip: 1, pose: 'idle' }]], pri: ['polvo', 'bruma'], lines: [['mochi', 'I am MOCHI, Knight of the Cheese Order!'], ['mochi', 'Is that... a treasure map?']] },
];
// 10 ── Companions
S.mov3b = [
  { bg: 'camino', w: 1, cast: G(190, { pip: { pose: 'walk' }, mochi: { pose: 'walk' }, bruno: { pose: 'eat' }, luna: { pose: 'walk' } }), pri: P, lines: [['bruno', 'Free pie? I am in.'], ['luna', 'I drop from the trees. Sorry.']] },
];
// 11 ── Sharing a meal
S.mov3c = [
  { bg: 'noche', w: 1, cast: [['hoguera', 200, 196], ['pip', 130, 198, { pose: 'sit', mochila: 1 }], ['bruno', 250, 200, { flip: 1, pose: 'eat' }], ['luna', 170, 202, { pose: 'sit' }]], pri: ['hierbaN', 'polvo'], polvo: '#ffd890', lines: [['bruno', 'Is this fish still yours?'], ['luna', 'I made stew. Eat.']] },
];
// 12 ── Village square
S.mov4a = [
  { bg: 'plaza', w: 1, cast: [['fuente', 200, 190], ['pip', 120, 196, { pose: 'fish', mochila: 1, linea: [74, -12] }], ['pato', 300, 196, { flip: 1 }]], pri: ['polvo'], lines: [['pip', 'The fountain must have fish.'], ['pato', 'Quack. No.']] },
];
// 13 ── Market day
S.mov4b = [
  { bg: 'mercado', w: 1, cast: G(192, { bruno: { pose: 'eat' } }), pri: ['polvo'], lines: [['bruno', 'That pie is as big as me.'], ['mochi', 'Careful with my sword...'], ['luna', 'One Rainbow Trout, please.']] },
];
// 14 ── Inn at night
S.mov4c = [
  { bg: 'posada', w: 1, cast: [['cama', 90, 198], ['cama', 190, 198, { c: '#c85a4a' }], ['cama', 290, 198, { c: '#5ab070' }], ['bruno', 190, 190, { pose: 'sleep' }], ['pip', 90, 190, { pose: 'sit', mochila: 0 }]], pri: ['polvo'], polvo: '#ffe0a0', lines: [['pip', 'Bruno... can you snore quieter?']] },
];
// 15 ── Festival
S.mov4d = [
  { bg: 'festival', w: 1, cast: G(196, { pip: { pose: 'cheer' }, mochi: { pose: 'cheer' }, bruno: { pose: 'cheer' }, luna: { pose: 'cheer' } }), pri: ['polvo'], lines: [['pip', 'I do not know how to dance!']] },
];
// 16 ── Shadows gather
S.mov5a = [
  { bg: 'oscuro', w: 1, cast: G(192, { pip: { pose: 'shock' } }), pri: ['hierbaN', 'bruma'], lines: [['luna', 'Something is watching us.'], ['pip', 'Please be a fish. Please be a fish.']] },
];
// 17 ── Battle!
S.mov5b = [
  { bg: 'batalla', w: 1, cast: [['pip', 130, 190, { pose: 'fish', mochila: 1, linea: [80, -6] }], ['mochi', 100, 196, { pose: 'attack' }], ['slime', 290, 194, { flip: 1 }], ['murcielago', 250, 140, { flip: 1 }]], pri: ['polvo'], lines: [['pip', 'I hooked... a boot? 999 DAMAGE!?']] },
];
// 18 ── Dungeon depths
S.mov5c = [
  { bg: 'mazmorra', w: 1, cast: [...G(194, {}), ['cofre', 330, 200, {}]], pri: ['polvo'], lines: [['pip', 'The cave fish lights the way!'], ['pip', 'A chest... with a fish inside?!']] },
];
// 19 ── The final foe
S.mov5d = [
  { bg: 'jefe', w: 1, cast: [['pip', 110, 196, { pose: 'fish', mochila: 1, linea: [90, -6] }], ['jefe', 262, 190, { flip: 1 }]], pri: ['hierbaN'], lines: [['pip', 'It is HUGE... but is it biting?']] },
];
// 20 ── Victory
S.mov5e = [
  { bg: 'victoria', w: 1, cast: G(192, { pip: { pose: 'cheer' }, mochi: { pose: 'cheer' }, bruno: { pose: 'cheer' }, luna: { pose: 'cheer' } }), pri: ['polvo', 'rayos'], lines: [['pip', 'We did it! LEVEL UP!']] },
];
// 21 ── The March
S.mov6a = [
  { bg: 'camino', w: 1, cast: G(192, { pip: { pose: 'walk' }, mochi: { pose: 'walk' }, bruno: { pose: 'walk' }, luna: { pose: 'walk' } }), pri: P, lines: [['luna', 'Left, right, left, right...'], ['pip', 'Wait for me!']] },
  { bg: 'puerto', w: 1, cast: G(196, {}), pri: ['polvo'], lines: [['bruno', 'All aboard! Snacks first.']] },
];
// 22 ── Open sea
S.mov6b = [
  { bg: 'mar', w: 1, cast: [['pip', 220, 200, { pose: 'fish', mochila: 1, linea: [60, -66] }], ['mochi', 150, 200, {}], ['luna', 290, 202, {}], ['bruno', 80, 200, { pose: 'eat' }]], pri: ['polvo'], lines: [['pip', 'Fishing from a ship. A dream!'], ['pip', 'Oops. That was a seagull.']] },
];
// 23 ── Horizon
S.mov6c = [
  { bg: 'atardecer', w: 1, cast: G(200, {}), pri: ['polvo', 'rayos'], rayos: '#ffd890', lines: [['pip', 'The one that got away... was the best one.'], ['mochi', 'Look. The island is glowing.']] },
];
// 24 ── Home, from afar
S.mov6d = [
  { bg: 'nochemar', w: 3, cast: [['pip', 220, 200, { pose: 'sit', mochila: 1 }], ['mochi', 150, 202, { pose: 'sleep' }], ['bruno', 100, 200, { pose: 'sleep' }], ['luna', 290, 204, { pose: 'sit' }]], pri: ['polvo'], polvo: '#d8e0ff', lines: [['pip', 'I miss the pond. And the fireflies.']] },
  { bg: 'nochemar', w: 1, cast: [['pez', 200, 150, { c: '#ffd75e', esc: 3 }]], pri: ['polvo'], polvo: '#ffe890', lines: [['pez', '* wink *']], final: 1 },
];

module.exports = { S, CAP };
