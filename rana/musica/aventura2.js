// «La gran aventura» · las 19 mini canciones restantes (las otras 4 están en aventura.js).
// Camino de tonalidades pensado para que el final de cada una enlace con el principio de la siguiente
// (misma tónica, relativa o quinta/cuarta; los acordes finales no chocan con los de la siguiente intro):
//  1 do · 2 sol · 3 mi m · 4 do · 5 fa · 6 re dórico · 7 si♭ · 8 sol m · 9 mi♭ · 10 si♭ (6/8) · 11 fa · 12 do
//  13 sol · 14 re (6/8) · 15 si m · 16 mi m · 17 la frigio · 18 la m · 19 do · 20 fa · 21 la→do · 22 do · 23 do
// Todas las melodías son originales. «registro» = tónica (en alguna octava) para que la melodía case con los acordes.
'use strict';

const SOLO = { terceras: 0, contra: 0, bajo: 0, bateria: 0 };
const kit = (k, vel) => ({ kit: k, vel });
const chispas = { modo: '16', inst: 'chispa', vel: .05, pan: .3 };
// velocidades que igualan a la flauta .19 (ver scratchpad/calib.js)
const V = { flauta: .19, ocarina: .152, shaku: .153, koto: .484, metales: .37, corno: .425, violines: .303, piano: .226,
  guitarraBrillante: .309, guitarra: .334, picolo: .185, campana: .225, organo: .149, cuerdas: .315, arpa: .308 };
const L = (inst, k = 1) => ({ inst, vel: +(V[inst] * k).toFixed(3), pan: 0 });
const pic = { inst: 'picolo', paso: 0, oct: 1, vel: .1 };
const graveD = { inst: 'corno', paso: 0, oct: -1, vel: .2 };
const oca = { inst: 'ocarina', vel: .14 }, pz = { inst: 'pizz', vel: .11 }, cc = { inst: 'cuerdasCortas', vel: .12 };
const cuerd = v => ({ inst: 'cuerdas', vel: v }), viol = v => ({ inst: 'violines', vel: v });
const bajoR = { modo: 'bounce', inst: 'bajoRock', vel: .38 }, bajoL = { modo: 'lofi', inst: 'bajoRock', vel: .3 };
const tubaB = { modo: 'bounce', inst: 'tuba', vel: .36 }, oomPah = { modo: [0, 1], inst: 'tuba', vel: .34 };
const dron = { modo: 'drone', inst: 'tuba', vel: .26 };

// sube todos los grados de una melodía n pasos de escala (para «Companions», que viste el tema del hogar)
const sube = (mel, n) => mel.replace(/\d+/g, d => +d + n);

// ── constructor de formas: cada token del plan es una entrada ────────────────────────────────────
//   i = intro · p = puente (respiro) · A / B = secciones · f = final
//   dígito = nivel de intensidad: 0 voz sola · 1 +bajo y contra · 2 +terceras y ritmo · 3 +metales/chispas · 4 todo
//   @N (suelto) = a partir de aquí, N semitonos más arriba · ^ = melodía una octava arriba
function forma(pal, plan) {
  let tr = 0;
  const out = [];
  for (const tk of plan.split(/\s+/).filter(Boolean)) {
    if (tk[0] === '@') { tr = +tk.slice(1); continue; }
    const m = /^([ABCVipf])(\d)?(\^)?(?::(\w+))?$/.exec(tk);
    if (!m) throw new Error('token de plan inválido: ' + tk);
    const [, s, lv = '0', up, quien] = m, N = +lv;
    const E = { s: { i: 'intro', p: 'puente', f: 'fin' }[s] || s };
    if (tr) E.trans = tr;
    if (up) E.oct = 1;
    if (s === 'i' || s === 'p') {
      Object.assign(E, SOLO, { lead: 0, arp: { vel: .17 }, pad: { ...(pal.pad || cuerd(.07)), vel: .11 } }, pal.respiro || {});
      out.push(E); continue;
    }
    Object.assign(E, SOLO);
    if (N >= 1 && pal.bajo) E.bajo = { ...pal.bajo, vel: +(pal.bajo.vel * (N === 1 ? .75 : N >= 4 ? 1.12 : 1)).toFixed(3) };
    if (N >= 1 && pal.con) E.contra = pal.con;
    if (N >= 2 && pal.ter) E.terceras = pal.ter;
    if (N >= 2 && pal.kit) E.bateria = kit(pal.kit, [.4, .48, .56, .62][Math.min(N, 5) - 2] || .62);
    if (N >= 3 && pal.hi) E.lead = pal.hi;
    if (N >= 3 && pal.chis) E.arp = chispas;
    if (N >= 3 && pal.pad) E.pad = { ...pal.pad, vel: +(pal.pad.vel + .03).toFixed(3) };
    if (N >= 4 && pal.kit2) E.bateria = kit(pal.kit2, .66);
    if (N >= 4 && pal.ter2) E.terceras = pal.ter2;
    if (quien) E.lead = L(quien, N >= 3 ? 1.15 : 1);          // cambia quién lleva la melodía en esta entrada
    if (s === 'f') Object.assign(E, pal.fin || {});
    out.push(E);
  }
  return out;
}

// plantilla de canción: secciones + paleta + plan
function cancion(id, o) {
  const sec = {
    A: { melodia: o.A, acordes: o.cA },
    ...(o.B ? { B: { melodia: o.B, acordes: o.cB } } : {}),
    ...(o.C ? { C: { melodia: o.C, acordes: o.cC } } : {}),
    ...(o.V ? { V: { melodia: o.V, acordes: o.cV || o.cA } } : {}),
    intro: { melodia: '', acordes: o.i },
    puente: { melodia: '', acordes: o.p || o.i },
    fin: { melodia: o.fin, acordes: o.cF, rit: o.rit || .3, final: 1 },
  };
  return {
    id, aventura: 1, titulo: o.titulo, tituloEs: o.tituloEs, escena: o.escena, variante: o.variante || 'camino',
    tonica: o.tonica, escala: o.escala || 'MAY', compas: o.compas || '4/4', bpm: o.bpm, registro: o.registro,
    mov: o.mov, secciones: sec,
    variantes: { [o.variante || 'camino']: {
      lead: o.lead, arp: o.arp === undefined ? { modo: 'harp', inst: 'arpaBrillante', vel: .11, pan: 'abierto' } : o.arp,
      pad: o.pad || cuerd(.07), mezcla: o.mezcla || { rev: .24, sala: .76 },
      ...(o.var || {}),
    } },
    forma: forma(o, o.plan),
  };
}

const FIN_SUAVE = '2 - 1 - 0 - - - | 0 - - - - - - -';
const A = {};

// ═══ I · El hogar ═══════════════════════════════════════════════════════════════════════
A.mov1b = cancion('mov1b', {
  titulo: 'I. Morning in the Village', tituloEs: 'I. Mañana en la aldea', mov: 1, escena: 'sakura',
  tonica: 55, escala: 'MAY', bpm: 100, registro: 55,
  A: '4 - 4 5 4 - 2 - | 0 - 2 4 - - 2 - | 3 - 3 4 3 - 1 - | 2 - - - 0 - - - |' +
     '4 - 4 5 4 - 7 - | 5 - 4 2 - - 4 - | 3 - 4 5 4 - 2 - | 0 - - - _ _ _ _',
  cA: ['Imaj7', 'vi7', 'IVmaj9', 'Imaj7', 'Imaj9', 'vi9', 'IVmaj9', 'Imaj9'],
  B: '5 - - 7 - 9 - 7 | 5 - - - 4 - - - | 3 - - 5 - 7 - 5 | 4 - - - 2 - - -',
  cB: ['vi7', 'vi9', 'IVmaj7', 'Imaj7'],
  i: ['Imaj7', 'vi7'], fin: FIN_SUAVE, cF: ['IVmaj9', 'Imaj9'],
  lead: L('guitarraBrillante'), arp: { modo: 'harp', inst: 'koto', vel: .09, pan: 'abierto' }, pad: { inst: 'organo', vel: .05 },
  bajo: bajoL, con: pz, ter: L('flauta', .7), kit: 'suave', hi: L('flauta'),
  C: '5 - - 7 - 9 - 7 | 11 - - - 9 - 7 - | 12 - - 11 - 9 - 7 | 8 - - - 11 - - - |' +
     '10 - - 12 - 14 - 12 | 13 - - - 11 - 9 - | 8 - 10 - 12 - 10 - | 11 - - - 8 - - -',
  cC: ['IVmaj9', 'Imaj9', 'vi9', 'V7sus4', 'IVmaj9', 'iii7', 'ii9', 'V7sus4'],
  plan: 'i A0 A1 B1 C2 p A2 B2 @2 C3 A3^ B3 @0 f',
});

A.mov1c = cancion('mov1c', {
  titulo: 'I. Packing the Bag', tituloEs: 'I. Preparando la mochila', mov: 1, escena: 'lluvia',
  tonica: 52, escala: 'MEN', bpm: 116, registro: 52,
  A: '0 - 2 - 4 - 2 - | 3 - 5 - 4 - 2 - | 0 - 2 - 4 - 7 - | 6 - 5 - 4 - - - |' +
     '0 - 2 - 4 - 2 - | 3 - 5 - 7 - 9 - | 8 - 7 - 5 - 3 - | 4 - - - _ _ _ _',
  cA: ['i7', 'iv9', 'i7', 'bVImaj9', 'i7', 'iv9', 'bVII7', 'i7'],
  B: '7 - - 9 - 11 - 9 | 7 - - - 5 - - - | 6 - - 8 - 10 - 8 | 7 - - - 4 - - -',
  cB: ['i7', 'bVImaj7', 'bVII7', 'i7'],
  i: ['i7', 'iv9'], fin: FIN_SUAVE, cF: ['iv9', 'i7'],
  lead: L('koto'), arp: { modo: 'harp', inst: 'guitarraBrillante', vel: .1, pan: 'abierto' }, pad: cuerd(.06),
  bajo: bajoR, con: pz, ter: oca, kit: 'jrpg', hi: L('flauta', 1.1),
  C: '9 - 9 11 - 9 6 - | 8 - 8 10 - 8 5 - | 7 - 9 - 11 - 13 - | 12 - - - 10 - - - |' +
     '9 - 9 11 - 13 - 11 | 12 - 10 - 8 - 10 - | 7 - 9 - 11 - 9 - | 7 - - - 4 - - -',
  cC: ['bIIImaj7', 'bVII7', 'i7', 'iv9', 'bIIImaj7', 'bVII7', 'bVImaj7', 'i7'],
  plan: 'i A0 A1 B2 C2 p A3 B3 C3 @3 A3 C3 B3^ @0 f',
});

// ═══ II · El camino ═════════════════════════════════════════════════════════════════════
A.mov2b = cancion('mov2b', {
  titulo: 'II. Meadow Breeze', tituloEs: 'II. Brisa en la pradera', mov: 2, escena: 'estanque',
  tonica: 53, escala: 'MAY', compas: '6/8', bpm: 96, registro: 53,
  A: '4 - 5 7 - 5 | 4 - - 2 - - | 3 - 4 5 - 3 | 2 - - 0 - - |' +
     '4 - 5 7 - 9 | 8 - 7 5 - 4 | 3 - 5 4 - 2 | 0 - - - - -',
  cA: ['Imaj7', 'vi7', 'IVmaj7', 'Imaj7', 'Imaj9', 'ii7', 'IVmaj9', 'Imaj9'],
  B: '7 - 9 11 - 9 | 7 - - 5 - - | 8 - 7 5 - 3 | 4 - - - - -',
  cB: ['Imaj7', 'vi7', 'ii7', 'V7sus4'],
  i: ['Imaj7', 'IVmaj7'], fin: '4 - 2 - 0 - | 0 - - - - -', cF: ['IVmaj9', 'Imaj9'],
  lead: L('ocarina'), arp: { modo: 'harp', inst: 'arpa', vel: .1, pan: 'abierto' }, pad: cuerd(.06),
  bajo: bajoL, con: pz, ter: L('flauta', .7), kit: 'suave', hi: L('flauta'),
  C: '9 - 7 5 - 7 | 7 - - 5 - 3 | 4 - 5 7 - 9 | 8 - 7 - - - |' +
     '9 - 11 12 - 11 | 10 - 9 8 - 7 | 7 - 5 3 - 5 | 4 - - - - -',
  cC: ['vi7', 'IVmaj7', 'Imaj7', 'V7sus4', 'vi7', 'ii7', 'IVmaj9', 'Imaj9'],
  plan: 'i A0 A1 B1 C1 p A2 B2 C2 @2 A2 C3 B3 @0 f',
});

A.mov2e = cancion('mov2e', {
  titulo: 'II. Gone Fishing', tituloEs: 'II. A pescar', mov: 2, escena: 'estanque',
  tonica: 53, escala: 'MAY', bpm: 80, registro: 53,
  A: '4 - 4 2 - 0 - 2 | 2 - - - 4 - - - | 5 - 5 4 - 2 - 0 | 2 - - - 0 - - - |' +
     '4 - 4 2 - 0 - 2 | 4 - - - 6 - 4 - | 5 - 3 - 1 - 3 - | 4 - - - _ _ _ _',
  cA: ['Imaj7', 'vi7', 'IVmaj9', 'Imaj9', 'Imaj7', 'iii7', 'ii9', 'V7sus4'],
  B: '7 - - - 5 - 3 - | 4 - - - 2 - 4 - | 5 - 7 - 9 - 7 - | 8 - - - 10 - - - |' +
     '12 - - 10 - 9 - 7 | 11 - - - 9 - 7 - | 8 - 10 - 12 - 10 - | 11 - - - 8 - - -',
  cB: ['IVmaj9', 'Imaj9', 'vi9', 'ii9', 'IVmaj9', 'Imaj9', 'ii9', 'V7sus4'],
  C: '4 - 7 - 9 - 7 4 | 8 - 6 - 4 - 6 - | 9 - 7 - 5 - 7 - | 6 - 4 - 2 - 4 - |' +
     '3 - 5 - 7 - 9 - | 11 - 9 - 7 - 4 - | 8 - 10 - 12 - 10 - | 4 - - - _ _ _ _',
  cC: ['Imaj7', 'V7', 'vi7', 'iii7', 'IVmaj7', 'Imaj7', 'ii7', 'V7sus4'],
  i: ['Imaj7', 'IVmaj7'], fin: FIN_SUAVE, cF: ['IVmaj9', 'Imaj9'], rit: .4,
  lead: L('guitarra'), arp: { modo: 'harp', inst: 'koto', vel: .08, pan: 'abierto' }, pad: cuerd(.05),
  bajo: bajoL, con: pz, ter: L('flauta', .7), kit: 'suave', hi: L('flauta', 1.05),
  plan: 'i A0 A1 B1 C2 p B2 A2 C2 f',
});

A.mov2c = cancion('mov2c', {
  titulo: 'II. Mountain Pass', tituloEs: 'II. El paso de montaña', mov: 2, escena: 'ruinas', variante: 'heroe',
  tonica: 50, escala: 'DOR', bpm: 104, registro: 62,
  A: '0 - - 4 - 3 4 - | 5 - - - 4 - - - | 0 - - 4 - 3 4 - | 7 - - - 6 - - - |' +
     '5 - - 7 - 6 5 - | 4 - - - 3 - - - | 2 - 3 4 - 3 1 - | 0 - - - _ _ _ _',
  cA: ['i7', 'IV9', 'i7', 'i9', 'IV9', 'i11', 'bIIImaj7', 'i9'],
  B: '7 - - 9 - 8 - 7 | 6 - - - 4 - - - | 5 - - 7 - 6 - 5 | 4 - - - 3 - - -',
  cB: ['i9', 'i7', 'IV9', 'i11'],
  i: ['i7', 'IV9'], fin: '3 - 2 - 0 - - - | 0 - - - - - - -', cF: ['IV9', 'i7'],
  lead: L('corno'), arp: 0, pad: cuerd(.07), mezcla: { rev: .2, sala: .72 },
  bajo: oomPah, con: cc, ter: { ...graveD, vel: .16 }, kit: 'marcha', hi: L('metales', 1.1),
  C: '4 - - 6 - 4 2 - | 6 - - - 8 - 7 - | 7 - 9 - 10 - 9 - | 11 - - - 9 - 7 - |' +
     '9 - 11 - 13 - 11 - | 14 - - - 13 - 12 - | 12 - 10 - 7 - 10 - | 7 - - - _ _ _ _',
  cC: ['i9', 'bVIImaj7', 'IV9', 'i7', 'bIIImaj7', 'bVIImaj7', 'IV9', 'i11'],
  plan: 'i A0 A1 B2 C2 p A3 B3 C3^ @2 A3 C3 B3 @0 f',
});

A.mov2d = cancion('mov2d', {
  titulo: 'II. Starry Camp', tituloEs: 'II. Campamento bajo las estrellas', mov: 2, escena: 'luciernagas',
  tonica: 58, escala: 'MAY', bpm: 76, registro: 58,
  A: '4 - - 2 - 4 - 5 | 7 - - - 5 - - - | 4 - - 2 - 4 - 5 | 3 - - - 2 - - - |' +
     '4 - - 2 - 4 - 7 | 9 - - - 8 - 7 - | 5 - 4 - 2 - 1 - | 0 - - - _ _ _ _',
  cA: ['Imaj7', 'vi7', 'Imaj9', 'IVmaj7', 'Imaj7', 'Imaj9', 'vi9', 'Imaj9'],
  B: '2 - 4 - 5 - 7 - | 9 - - - 8 - - - | 7 - 5 - 4 - 2 - | 3 - - - 4 - - -',
  cB: ['vi7', 'Imaj9', 'vi7', 'IVmaj9'],
  i: ['Imaj7', 'Imaj9'], fin: FIN_SUAVE, cF: ['IVmaj9', 'Imaj9'], rit: .4,
  lead: L('piano'), arp: { modo: 'harp', inst: 'arpa', vel: .09, pan: 'abierto' }, pad: cuerd(.05),
  bajo: null, con: pz, ter: L('ocarina', .6), kit: null,
  C: '9 - - - 11 - 9 - | 10 - - - 12 - - - | 14 - - - 11 - 9 - | 8 - - - 11 - - - |' +
     '9 - 11 - 12 - 14 - | 17 - - - 16 - 14 - | 13 - - - 11 - 9 - | 8 - - - 10 - 12 - |' +
     '12 - - 10 - 12 - 14 | 14 - - - 11 - 9 - | 9 - 11 - 14 - 12 - | 15 - - - 12 - 10 - |' +
     '10 - - 12 - 14 - 12 | 13 - - - 11 - - - | 8 - 10 - 12 - 10 - | 11 - - - 8 - - -',
  cC: ['vi9', 'IVmaj9', 'Imaj9', 'V7sus4', 'vi9', 'IVmaj9', 'iii7', 'ii9', 'IVmaj9', 'Imaj9', 'vi9', 'ii9', 'IVmaj9', 'iii7', 'ii9', 'V7sus4'],
  plan: 'i A0 B0 C1 p A1 B1 f',
});

// ═══ III · El encuentro ═════════════════════════════════════════════════════════════════
A.mov3a = cancion('mov3a', {
  titulo: 'III. A Stranger Appears', tituloEs: 'III. Aparece un desconocido', mov: 3, escena: 'ruinas',
  tonica: 55, escala: 'MEN', bpm: 84, registro: 67,
  A: '0 - - - 1 - 2 - | 4 - - - 3 - - - | 2 - - - 1 - 0 - | 1 - - - _ _ _ _ |' +
     '0 - - - 2 - 4 - | 5 - - - 4 - - - | 3 - 2 - 1 - 2 - | 0 - - - _ _ _ _',
  cA: ['i9', 'iv9', 'i9', 'v7', 'i9', 'bVImaj7', 'iv9', 'i9'],
  B: '4 - - 6 - 5 - 4 | 2 - - - 1 - - - | 4 - - 7 - 6 - 5 | 4 - - - _ _ _ _',
  cB: ['v7', 'i9', 'v7', 'i9'],
  i: ['i9', 'iv9'], fin: FIN_SUAVE, cF: ['iv9', 'i9'], rit: .4,
  lead: L('ocarina'), arp: { modo: 'harp', inst: 'campana', vel: .06, pan: 'abierto' }, pad: cuerd(.06),
  bajo: dron, con: pz, ter: { ...graveD, vel: .15 }, kit: 'marcha', hi: L('corno', .9),
  respiro: { bajo: { ...dron, vel: .2 } },
  C: '4 - - - 2 - 4 - | 5 - - - 7 - - - | 9 - - 8 - 6 - 4 | 6 - - - 8 - 7 - |' +
     '9 - 11 - 9 - 7 - | 5 - - - 7 - 5 - | 5 - 7 - 9 - 7 - | 4 - - - _ _ _ _',
  cC: ['i9', 'bVImaj7', 'bIIImaj7', 'bVII7', 'i9', 'iv9', 'bVImaj7', 'v7'],
  plan: 'i A0 A1 B1 C2 p A2 B2 C3 f',
});

A.mov3b = cancion('mov3b', {
  titulo: 'III. Companions', tituloEs: 'III. Compañeros', mov: 3, escena: 'sakura',
  tonica: 51, escala: 'MAY', bpm: 92, registro: 63,
  A: sube('4 - - 2 - 0 - 2 | 4 - - - 5 - 4 - | 7 - - 5 - 4 - 2 | 3 - - - 2 - - - |' +
     '4 - - 2 - 0 - 2 | 4 - - - 5 - 4 - | 5 - 4 - 2 - 1 - | 0 - - - _ _ _ _', 0),
  cA: ['Imaj7', 'vi7', 'IVmaj9', 'IVmaj7', 'Imaj7', 'vi7', 'ii9', 'Imaj9'],
  B: '2 - 4 - 7 - 9 - | 8 - 7 - 5 - 4 - | 3 - 5 - 7 - 8 - | 9 - - - 7 - - -',
  cB: ['Imaj7', 'ii7', 'IVmaj9', 'Imaj7'],
  i: ['Imaj7', 'vi7'], fin: FIN_SUAVE, cF: ['ii9', 'Imaj9'],
  lead: L('violines', .9), arp: { modo: 'harp', inst: 'arpa', vel: .1, pan: 'abierto' }, pad: cuerd(.06),
  bajo: bajoL, con: pz, ter: L('flauta', .7), kit: 'suave', hi: L('violines'), ter2: L('flauta', .8),
  C: '3 - 5 - 7 - 5 - | 9 - - - 11 - 9 - | 12 - - 11 - 9 - 7 | 8 - - - 10 - 8 - |' +
     '10 - 12 - 14 - 12 - | 13 - - - 11 - 13 - | 15 - 14 - 12 - 10 - | 11 - - - 8 - - -',
  cC: ['IVmaj9', 'Imaj9', 'vi7', 'ii7', 'IVmaj7', 'iii7', 'ii9', 'V7sus4'],
  plan: 'i A0 A1 B1 C2 p B2 A2 C3 f',
});

A.mov3c = cancion('mov3c', {
  titulo: 'III. Sharing a Meal', tituloEs: 'III. Compartiendo la comida', mov: 3, escena: 'farolillos',
  tonica: 58, escala: 'MAY', compas: '6/8', bpm: 108, registro: 58,
  A: '0 - 2 4 - 2 | 0 - 2 4 - - | 3 - 5 7 - 5 | 4 - - 2 - - |' +
     '0 - 2 4 - 2 | 0 - 2 7 - 5 | 3 - 5 4 - 2 | 0 - - - - -',
  cA: ['Imaj7', 'Imaj9', 'IVmaj7', 'vi7', 'Imaj7', 'Imaj9', 'IVmaj9', 'Imaj9'],
  B: '4 - 5 7 - 9 | 8 - 7 5 - 4 | 5 - 4 2 - 4 | 0 - - - - -',
  cB: ['Imaj9', 'ii7', 'vi7', 'Imaj9'],
  i: ['Imaj7', 'IVmaj7'], fin: '4 - 2 - 0 - | 0 - - - - -', cF: ['IVmaj9', 'Imaj9'],
  lead: L('organo'), arp: { modo: 'harp', inst: 'guitarraBrillante', vel: .1, pan: 'abierto' }, pad: cuerd(.05),
  bajo: bajoL, con: pz, ter: L('flauta', .7), kit: 'suave', hi: L('flauta', 1.1),
  C: '9 - 7 5 - 7 | 8 - 10 12 - 10 | 7 - 9 11 - 9 | 10 - - 12 - 10 |' +
     '9 - 11 12 - 14 | 11 - - 8 - - | 10 - 9 7 - 5 | 4 - - - - -',
  cC: ['vi7', 'ii7', 'Imaj7', 'IVmaj7', 'vi7', 'V7sus4', 'IVmaj9', 'Imaj9'],
  plan: 'i A0 A1 B1 C1 p A2 B2 C2 @2 A2 C3 B3 @0 f',
});

// ═══ IV · El poblado ════════════════════════════════════════════════════════════════════
A.mov4a = cancion('mov4a', {
  titulo: 'IV. Village Square', tituloEs: 'IV. La plaza del pueblo', mov: 4, escena: 'farolillos',
  tonica: 53, escala: 'MAY', bpm: 120, registro: 53,
  A: '0 - 2 4 - 4 5 4 | 2 - - 0 - - - - | 3 - 5 7 - 7 8 7 | 5 - - 4 - - - - |' +
     '0 - 2 4 - 4 5 7 | 9 - 8 7 - 5 4 - | 3 - 4 5 - 4 2 - | 0 - - - _ _ _ _',
  cA: ['Imaj7', 'Imaj9', 'IVmaj9', 'vi7', 'Imaj7', 'Imaj9', 'IVmaj9', 'Imaj9'],
  B: '7 - 9 - 11 - 9 - | 8 - - - 7 - - - | 5 - 7 - 9 - 7 - | 8 - - - 7 - - -',
  cB: ['Imaj7', 'Imaj9', 'vi7', 'Imaj9'],
  i: ['Imaj7', 'IVmaj9'], fin: FIN_SUAVE, cF: ['IVmaj9', 'Imaj9'],
  lead: L('flauta'), arp: { modo: 'harp', inst: 'guitarraBrillante', vel: .12, pan: 'abierto' }, pad: cuerd(.06),
  bajo: oomPah, con: pz, ter: pic, kit: 'jrpg', hi: L('metales', .85), chis: 1,
  C: '3 - 5 7 - 7 9 7 | 11 - 9 - 7 - 4 - | 8 - 10 - 12 - 10 - | 11 - 8 - 11 - - - |' +
     '10 - 12 14 - 14 12 10 | 9 - 7 - 5 - 7 - | 8 - 10 - 12 - 15 - | 14 - - - _ _ _ _',
  cC: ['IVmaj9', 'Imaj7', 'ii7', 'V7sus4', 'IVmaj9', 'vi7', 'ii9', 'Imaj9'],
  plan: 'i A1 A2 B2 C3 p B3 C3^ A3 @2 C3 B3 A4^ @0 f',
});

A.mov4b = cancion('mov4b', {
  titulo: 'IV. Market Day', tituloEs: 'IV. Día de mercado', mov: 4, escena: 'neon',
  tonica: 48, escala: 'MAY', bpm: 108, registro: 60,
  A: '4 - 4 - 7 - 5 - | 4 - 2 - 0 - - - | 3 - 3 - 5 - 4 - | 2 - 1 - 0 - - - |' +
     '4 - 4 - 7 - 9 - | 8 - 7 - 5 - 4 - | 3 - 4 - 5 - 3 - | 0 - - - _ _ _ _',
  cA: ['Imaj7', 'vi7', 'IVmaj9', 'Imaj9', 'Imaj7', 'ii7', 'IVmaj9', 'Imaj9'],
  B: '2 - 4 - 5 - 4 - | 2 - - - 0 - - - | 3 - 5 - 7 - 5 - | 4 - - - 2 - - -',
  cB: ['vi7', 'Imaj7', 'IVmaj9', 'Imaj7'],
  i: ['Imaj7', 'vi7'], fin: FIN_SUAVE, cF: ['ii9', 'Imaj9'],
  lead: L('koto'), arp: { modo: 'harp', inst: 'guitarraBrillante', vel: .1, pan: 'abierto' }, pad: cuerd(.05),
  bajo: bajoR, con: pz, ter: { inst: 'campana', paso: 0, oct: 1, vel: .1 }, kit: 'jrpg', hi: L('flauta', 1.05),
  C: '4 - 7 - 9 - 7 - | 10 - 9 - 7 - 5 - | 9 - 11 - 13 - 11 - | 12 - - - 9 - 7 - |' +
     '10 - 8 - 5 - 8 - | 4 - 7 - 8 - 7 - | 10 - 12 - 14 - 12 - | 11 - - - 9 - - -',
  cC: ['Imaj7', 'IVmaj7', 'iii7', 'vi7', 'ii7', 'V7sus4', 'IVmaj9', 'Imaj9'],
  plan: 'i A1 A2 B2 C3 p B3 C3 A3 @2 C3 B3 A3^ @0 f',
});

A.mov4c = cancion('mov4c', {
  titulo: 'IV. Inn at Night', tituloEs: 'IV. La posada de noche', mov: 4, escena: 'lluvia',
  tonica: 55, escala: 'MAY', bpm: 72, registro: 55,
  A: '4 - - 5 4 - 2 - | 0 - - - 2 - - - | 3 - - 4 3 - 1 - | 2 - - - 0 - - - |' +
     '4 - - 5 4 - 7 - | 5 - - - 4 - - - | 3 - 2 - 1 - 3 - | 0 - - - _ _ _ _',
  cA: ['Imaj7', 'Imaj9', 'IVmaj7', 'Imaj7', 'Imaj9', 'vi7', 'ii7', 'Imaj9'],
  B: '2 - 4 - 7 - 9 - | 8 - - - 7 - - - | 5 - 7 - 9 - 8 - | 7 - - - _ _ _ _',
  cB: ['Imaj7', 'ii7', 'vi7', 'Imaj9'],
  i: ['Imaj7', 'Imaj9'], fin: FIN_SUAVE, cF: ['ii9', 'Imaj9'], rit: .4,
  lead: L('piano'), arp: { modo: 'harp', inst: 'rhodes', vel: .06, pan: 'abierto' }, pad: cuerd(.04),
  bajo: { modo: 'lofi', inst: 'bajoRock', vel: .26 }, con: pz, ter: L('ocarina', .6), kit: 'noche', hi: L('piano', 1.1),
  var: { mezcla: { rev: .3, sala: .8, lluvia: .06 } },
  C: '9 - - - 7 - 5 - | 3 - - - 5 - 7 - | 9 - - - 11 - 9 - | 13 - - - 11 - 9 - |' +
     '12 - - - 9 - 7 - | 8 - - - 10 - 12 - | 14 - - - 12 - 10 - | 9 - - - 7 - - -',
  cC: ['vi7', 'IVmaj7', 'Imaj9', 'iii7', 'vi9', 'ii7', 'IVmaj9', 'Imaj9'],
  plan: 'i A0 A1 B1 C1 p B2 C2 A2 f',
});

A.mov4d = cancion('mov4d', {
  titulo: 'IV. Festival', tituloEs: 'IV. La fiesta', mov: 4, escena: 'farolillos', variante: 'heroe',
  tonica: 50, escala: 'MAY', compas: '6/8', bpm: 126, registro: 50,
  A: '4 - 5 7 - 5 | 4 - 2 4 - - | 5 - 7 9 - 7 | 8 - - 7 - - |' +
     '4 - 5 7 - 9 | 11 - 9 8 - 7 | 5 - 4 2 - 4 | 0 - - - - -',
  cA: ['Imaj7', 'vi7', 'IVmaj7', 'Imaj9', 'Imaj7', 'Imaj9', 'vi7', 'Imaj9'],
  B: '9 - 8 7 - 5 | 4 - - 2 - - | 3 - 5 7 - 5 | 4 - - - - -',
  cB: ['vi7', 'Imaj7', 'IVmaj7', 'Imaj9'],
  i: ['Imaj7', 'V7sus4'], fin: '4 - 2 - 0 - | 0 - - - - -', cF: ['IVmaj9', 'Imaj9'],
  lead: L('flauta', 1.05), arp: { modo: 'harp', inst: 'guitarraBrillante', vel: .12, pan: 'abierto' }, pad: cuerd(.06),
  bajo: oomPah, con: pz, ter: pic, kit: 'jrpg', hi: L('metales', .9), chis: 1,
  C: '7 - 9 11 - 9 | 8 - 11 13 - 11 | 12 - 11 9 - 7 | 10 - 12 14 - 12 |' +
     '11 - 9 7 - 9 | 8 - 10 12 - 10 | 11 - 13 11 - 8 | 14 - - - - -',
  cC: ['Imaj7', 'V7', 'vi7', 'IVmaj7', 'Imaj9', 'ii7', 'V7', 'Imaj9'],
  plan: 'i A1 A2 B2 C3 p B3 A3^ C3 @2 A3 B3 C4^ @0 p A3 f',
});

// ═══ V · Enemigos ═══════════════════════════════════════════════════════════════════════
A.mov5a = cancion('mov5a', {
  titulo: 'V. Shadows Gather', tituloEs: 'V. Las sombras se juntan', mov: 5, escena: 'ruinas', variante: 'combate',
  tonica: 47, escala: 'MEN', bpm: 88, registro: 59,
  A: '4 - - 3 2 - - - | 1 - - - 0 - - - | 4 - - 3 2 - 3 - | 4 - - - - - - - |' +
     '5 - - 4 3 - - - | 2 - - - 1 - - - | 2 - 3 - 4 - 2 - | 0 - - - _ _ _ _',
  cA: ['i7', 'iiø', 'i7', 'V7', 'iv9', 'i9', 'i7', 'i9'],
  B: '4 - - 6 - 5 - 4 | 3 - - - 2 - - - | 4 - - 6 - 7 - 6 | 4 - - - _ _ _ _',
  cB: ['i7', 'iv9', 'i7', 'V7'],
  i: ['i7', 'iv9'], fin: FIN_SUAVE, cF: ['iv9', 'i7'], rit: .4,
  lead: L('corno'), arp: { modo: 'harp', inst: 'campana', vel: .05, pan: 'abierto' }, pad: cuerd(.07),
  bajo: dron, con: cc, ter: viol(.12), kit: 'marcha', hi: L('metales', .95),
  respiro: { bajo: { ...dron, vel: .22 } }, mezcla: { rev: .24, sala: .76 },
  C: '4 - - - 2 - 0 - | 5 - - - 4 - 2 - | 6 - - - 4 - 6 - | 5 - - - 3 - 1 - |' +
     '3 - 5 - 7 - 5 - | 9 - - - 7 - 4 - | 8 - - - 6 - - - | 7 - - - _ _ _ _',
  cC: ['i7', 'bVImaj7', 'bIIImaj7', 'bVII7', 'iv9', 'bVImaj7', 'v7', 'i9'],
  plan: 'i A0 A1 B1 C2 p B2 A3 C3 f',
});

A.mov5b = cancion('mov5b', {
  titulo: 'V. Battle!', tituloEs: 'V. ¡Batalla!', mov: 5, escena: 'neon', variante: 'combate',
  tonica: 52, escala: 'MEN', bpm: 168, registro: 52,
  A: '0 - 0 2 - 0 4 - | 3 - 2 1 - 0 - - | 0 - 0 2 - 0 4 - | 5 - 4 3 - 2 - - |' +
     '7 - 7 9 - 7 11 - | 10 - 9 8 - 7 - - | 5 - 7 - 9 - 8 - | 7 - - - _ _ _ _',
  cA: ['i7', 'iv9', 'i7', 'bVImaj7', 'i7', 'iv9', 'bVImaj7', 'i9'],
  B: '4 - 4 - 6 - 4 - | 3 - 3 - 5 - 3 - | 2 - 2 - 4 - 2 - | 1 - - - 0 - - -',
  cB: ['i7', 'iv9', 'bVImaj7', 'i9'],
  i: ['i7', 'bVImaj7'], fin: '4 - 2 - 0 - - - | 0 - - - - - - -', cF: ['i7', 'i7'], rit: .2,
  lead: L('metales', 1.15), arp: { modo: '16', inst: 'cuerdasCortas', vel: .07, pan: .3 }, pad: cuerd(.08),
  bajo: { modo: 'bounce', inst: 'bajoRock', vel: .44 }, con: cc, ter: viol(.14), kit: 'marcha', hi: L('metales', 1.25), chis: 0, kit2: 'desfile',
  C: '7 - 9 - 11 - 9 - | 10 - - - 8 - 9 - | 7 - 9 - 11 - 13 - | 14 - - - - - 11 - |' +
     '9 - 11 - 12 - 11 - | 10 - 12 - 13 - 10 - | 10 - - 9 - 7 - 9 | 11 - - - 8 - - -',
  cC: ['bVImaj7', 'bVII7', 'i7', 'i7', 'bVImaj7', 'bVII7', 'iv9', 'V7'],
  V: '7 - 7 9 - 7 11 - | 10 - 9 8 - 7 - - | 7 - 7 9 - 7 11 - | 12 - 11 10 - 9 - - |' +
     '14 - 14 12 - 11 9 - | 7 - 9 - 11 - 12 - | 14 - 12 - 11 - 9 - | 7 - - - _ _ _ _',
  plan: 'i A2 A3 B3 V3 p C3:organo A4 B4 @2 V4 C4:organo A4^ @0 f',
});

A.mov5c = cancion('mov5c', {
  titulo: 'V. Dungeon Depths', tituloEs: 'V. Las profundidades', mov: 5, escena: 'ruinas',
  tonica: 45, escala: 'FRI', bpm: 72, registro: 57,
  A: '0 - - 1 - 0 - - | 3 - - - 2 - - - | 0 - - 1 - 0 - 4 | 3 - - - 1 - - - |' +
     '4 - - 5 - 4 - - | 3 - - - 2 - 1 - | 0 - - 1 - 0 - 3 | 0 - - - _ _ _ _',
  cA: ['i7', 'iv7', 'i7', 'bIImaj7', 'i7', 'iv7', 'i7', 'i9'],
  B: '7 - - 8 - 7 - 4 | 5 - - - 4 - - - | 3 - - 4 - 3 - 1 | 0 - - - _ _ _ _',
  cB: ['i7', 'bVImaj7', 'iv7', 'i7'],
  i: ['i7', 'bIImaj7'], fin: '1 - - - 0 - - - | 0 - - - - - - -', cF: ['bIImaj7', 'i7'], rit: .4,
  lead: L('ocarina'), arp: { modo: 'harp', inst: 'campana', vel: .06, pan: 'abierto' }, pad: cuerd(.07),
  bajo: dron, con: cc, ter: { ...graveD, vel: .14 }, kit: 'marcha', hi: L('corno', .9),
  respiro: { bajo: { ...dron, vel: .22 } },
  var: { mezcla: { rev: .34, sala: .82, eco: .2 } },
  C: '0 - 2 - 4 - 2 - | 0 - - - 6 - - - | 1 - 3 - 5 - 3 - | 0 - - - _ _ _ _ |' +
     '3 - 5 - 7 - 5 - | 5 - 7 - 9 - 7 - | 8 - - - 10 - 8 - | 7 - - - - - - -',
  cC: ['i7', 'i7', 'bIImaj7', 'i7', 'iv7', 'bVImaj7', 'bIImaj7', 'i7'],
  plan: 'i A0 A1 B1 C2:organo p A2 B2 C3:organo A3 f',
});

A.mov5d = cancion('mov5d', {
  titulo: 'V. The Final Foe', tituloEs: 'V. El enemigo final', mov: 5, escena: 'neon', variante: 'combate',
  tonica: 57, escala: 'MEN', bpm: 176, registro: 57,
  A: '0 - 0 - 4 - 0 - | 5 - 4 - 2 - - - | 0 - 0 - 4 - 7 - | 6 - 5 - 4 - - - |' +
     '7 - 7 - 11 - 7 - | 12 - 11 - 9 - - - | 7 - 9 - 11 - 9 - | 7 - - - _ _ _ _',
  cA: ['i7', 'bVImaj7', 'i7', 'bVImaj9', 'i7', 'bVImaj7', 'i7', 'i9'],
  B: '7 - 9 - 11 - 9 - | 8 - - - 7 - - - | 5 - 7 - 9 - 7 - | 4 - - - 0 - - -',
  cB: ['i7', 'i9', 'bVImaj7', 'i7'],
  i: ['i7', 'bVImaj7'], fin: '7 - 9 - 11 - 14 - | 14 - - - - - - -', cF: ['bVImaj9', 'i9'], rit: .2,
  lead: L('metales', 1.15), arp: { modo: '16', inst: 'cuerdasCortas', vel: .07, pan: .3 }, pad: viol(.08),
  bajo: { modo: 'bounce', inst: 'bajoRock', vel: .46 }, con: cc, ter: pic, kit: 'marcha', hi: L('metales', 1.25), chis: 0, kit2: 'desfile',
  C: '14 - - - 12 - 11 - | 13 - - - 10 - 12 - | 14 - 11 - 9 - 11 - | 7 - - - 9 - 11 - |' +
     '12 - - 14 - 12 - 11 | 13 - - - 15 - 13 - | 10 - 12 - 14 - 12 - | 11 - - - 8 - - -',
  cC: ['bVImaj7', 'bVII7', 'i7', 'i7', 'bVImaj7', 'bVII7', 'iv9', 'V7'],
  V: '7 7 - 7 7 - 11 - | 12 - 11 - 9 - 7 - | 7 7 - 7 7 - 11 - | 13 - 12 - 11 - - - |' +
     '14 14 - 14 14 - 11 - | 12 - 11 - 9 - - - | 7 - 9 - 11 - 13 - | 14 - - - _ _ _ _',
  cV: ['i7', 'bVImaj7', 'i7', 'bVImaj9', 'i7', 'bVImaj7', 'i7', 'i9'],
  plan: 'i A2 A3 B3 V4 p C3:violines V4 B4 @2 A4 C4:violines V4^ @0 f',
});

A.mov5e = cancion('mov5e', {
  titulo: 'V. Victory!', tituloEs: 'V. ¡Victoria!', mov: 5, escena: 'sakura', variante: 'heroe',
  tonica: 48, escala: 'MAY', bpm: 120, registro: 48,
  A: '4 - 7 - 9 - 11 - | 14 - - - 12 - 11 - | 9 - 11 - 12 - 14 - | 16 - - - 14 - - - |' +
     '11 - 12 - 14 - 15 - | 16 - - - 14 - - - | 12 - 14 - 16 - 14 - | 14 - - - _ _ _ _',
  cA: ['Imaj7', 'I6', 'IVmaj9', 'Imaj9', 'Imaj9', 'Imaj9', 'IVmaj9', 'Imaj9'],
  B: '7 - 9 - 11 - 9 - | 10 - - - 9 - - - | 7 - 8 - 9 - 11 - | 14 - - - _ _ _ _',
  cB: ['Imaj7', 'IVmaj7', 'Imaj9', 'Imaj9'],
  i: ['Imaj7', 'V7sus4'], fin: '7 - 9 - 11 - 14 - | 14 - - - - - - -', cF: ['IVmaj9', 'Imaj9'], rit: .25,
  lead: L('metales', 1.1), arp: { modo: 'harp', inst: 'arpa', vel: .11, pan: 'abierto' }, pad: viol(.07),
  bajo: tubaB, con: cc, ter: pic, kit: 'jrpg', hi: L('metales', 1.2), chis: 1, kit2: 'marcha',
  C: '9 - - 11 - 9 - 7 | 10 - - - 12 - 11 - | 14 - 11 - 9 - 7 - | 8 - - - 11 - - - |' +
     '9 - 11 - 12 - 14 - | 17 - - - 14 - 12 - | 15 - 14 - 12 - 10 - | 11 - - - 8 - - -',
  cC: ['vi7', 'IVmaj9', 'Imaj7', 'V7sus4', 'vi7', 'IVmaj9', 'ii7', 'V7sus4'],
  V: '7 - 7 9 11 - 14 - | 14 - - - 12 - 11 - | 9 - 11 12 14 - 16 - | 16 - - - 14 - - - |' +
     '14 - 14 15 16 - 14 - | 11 - - - 14 - - - | 12 - 14 - 16 - 18 - | 18 - - - _ _ _ _',
  cV: ['Imaj7', 'I6', 'IVmaj9', 'Imaj9', 'Imaj9', 'Imaj9', 'IVmaj9', 'Imaj9'],
  plan: 'i A2 B3 A3 p C3:flauta V4 B4 @2 C4:violines V4^ @0 f',
});

// ═══ VI · Zarpar (las dos primeras, mov6a y mov6b, están en aventura.js) ═══════════════════════════
A.mov6c = cancion('mov6c', {
  titulo: 'VI. Horizon', tituloEs: 'VI. El horizonte', mov: 6, escena: 'farolillos',
  tonica: 48, escala: 'MAY', bpm: 108, registro: 60,
  A: '0 - - 4 - 7 - 8 | 9 - - - 7 - - - | 5 - - 7 - 9 - 11 | 10 - - - 9 - - - |' +
     '0 - - 4 - 7 - 8 | 9 - - 11 - 9 - 7 | 5 - 4 - 2 - 1 - | 0 - - - _ _ _ _',
  cA: ['Imaj7', 'Imaj9', 'vi9', 'IVmaj7', 'Imaj9', 'iii7', 'ii9', 'Imaj9'],
  B: '7 - 9 - 11 - 9 - | 10 - - - 9 - - - | 7 - 8 - 9 - 11 - | 14 - - - _ _ _ _',
  cB: ['Imaj7', 'IVmaj7', 'Imaj9', 'Imaj9'],
  i: ['Imaj7', 'IVmaj7'], fin: '4 - 2 - 0 - - - | 0 - - - - - - -', cF: ['IVmaj9', 'Imaj9'], rit: .35,
  lead: L('flauta'), arp: { modo: 'harp', inst: 'arpaBrillante', vel: .11, pan: 'abierto' }, pad: viol(.06),
  bajo: bajoR, con: pz, ter: oca, kit: 'jrpg', hi: L('violines'), chis: 1,
  C: '9 - 11 - 12 - 14 - | 10 - - - 12 - 14 - | 14 - 12 - 11 - 9 - | 11 - - - 8 - - - |' +
     '9 - 12 - 14 - 16 - | 17 - - - 16 - 14 - | 16 - - - 15 - 13 - | 11 - - - _ _ _ _',
  cC: ['vi9', 'IVmaj7', 'Imaj9', 'V7sus4', 'vi9', 'IVmaj9', 'iii7', 'V7sus4'],
  plan: 'i A0 A1 B2 @2 C2:guitarraBrillante A3 B3 @4 C3:organo A3^ B4 p @0 A1 f',
});

A.mov6d = cancion('mov6d', {
  titulo: 'VI. Home, from Afar', tituloEs: 'VI. Hogar, desde lejos', mov: 6, escena: 'luciernagas',
  tonica: 48, escala: 'MAY', bpm: 72, registro: 55,
  A: '4 - - 2 - 0 - 2 | 4 - - - 5 - 4 - | 7 - - 5 - 4 - 2 | 3 - - - 2 - - - |' +
     '4 - - 2 - 0 - 2 | 4 - - - 5 - 4 - | 5 - 4 - 2 - 1 - | 0 - - - _ _ _ _',
  cA: ['Imaj7', 'vi7', 'IVmaj9', 'IVmaj7', 'Imaj7', 'vi7', 'ii9', 'Imaj9'],
  B: '5 - - 7 - 8 - 7 | 5 - - - 4 - 2 - | 5 - - 7 - 8 - 9 | 8 - - - 7 - - - |' +
     '5 - - 7 - 8 - 7 | 9 - - - 8 - 7 - | 5 - 4 - 2 - 4 - | 4 - - - _ _ _ _',
  cB: ['vi9', 'IVmaj9', 'ii9', 'V7sus4', 'vi9', 'Imaj9', 'IVmaj9', 'V7sus4'],
  i: ['Imaj7', 'vi7'], fin: '2 - 1 - 0 - - - | 0 - - - - - - -', cF: ['ii9', 'Imaj9'], rit: .6,
  lead: L('flauta'), arp: { modo: 'harp', inst: 'arpaBrillante', vel: .1, pan: 'abierto' }, pad: cuerd(.06),
  mezcla: { rev: .3, sala: .8 },
  bajo: bajoL, con: pz, ter: L('ocarina', .8), kit: null,
  plan: 'i A0 A0 B1 A2 f',
});

const AVENTURA2 = A;
module.exports = { AVENTURA2, forma, cancion };
