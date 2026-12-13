// Secuenciador: canción (formato de grados por secciones) + variante -> eventos.
'use strict';
const { azar } = require('./sinte');
const { acorde, tono } = require('./acordes');
const { VARIANTES, KITS } = require('../variantes');

const ESCALAS = {
  MAY: [0, 2, 4, 5, 7, 9, 11], // jónico (mayor)
  MEN: [0, 2, 3, 5, 7, 8, 10], // eólico (menor natural)
  DOR: [0, 2, 3, 5, 7, 9, 10], // dórico
  MIX: [0, 2, 4, 5, 7, 9, 10], // mixolidio
  LID: [0, 2, 4, 6, 7, 9, 11], // lidio
  FRI: [0, 1, 3, 5, 7, 8, 10], // frigio (grados 0 1 3 4 5 = escala «in» japonesa)
};
const CAPAS = ['lead', 'terceras', 'contra', 'arp', 'pad', 'teclas', 'bajo', 'bateria', 'adornos'];
const APAGADAS_POR_DEFECTO = new Set(['terceras', 'contra']);

const tokens = s => (s || '').replace(/\|/g, ' ').trim().split(/\s+/).filter(Boolean);
const midi = (deg, sc, base) => { const o = Math.floor(deg / 7), d = ((deg % 7) + 7) % 7; return base + 12 * o + sc[d]; };
const hz = m => 440 * Math.pow(2, (m - 69) / 12);
const esNota = t => t !== '-' && t !== '_';
function hash(s) { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
function plegar(m, lo, hi) { while (m < lo) m += 12; while (m > hi) m -= 12; return m; }

// combina la variante base con lo que la canción redefine para esa variante
function resolverVariante(c, nombre) {
  const VB = VARIANTES[nombre];
  if (!VB) throw new Error('variante desconocida: ' + nombre);
  const base = VB.base ? (c.variantes || {})[VB.base] || {} : {};
  const CV = Object.assign({}, base, (c.variantes || {})[nombre] || {});
  const capas = {};
  for (const k of CAPAS) {
    if (k in CV) capas[k] = CV[k] && VB[k] ? Object.assign({}, VB[k], CV[k]) : CV[k];
    else capas[k] = VB[k];
  }
  const mezcla = Object.assign({}, VB.mezcla, CV.mezcla || {});
  const secciones = {};
  for (const [k, S] of Object.entries(c.secciones)) secciones[k] = Object.assign({}, S, (CV.secciones || {})[k] || {});
  return { VB, CV, capas, mezcla, secciones };
}

function construir(c, nombreVar, opciones = {}) {
  const { VB, CV, capas, mezcla, secciones } = resolverVariante(c, nombreVar);
  const escala = ESCALAS[CV.escala || c.escala];
  const tonica = c.tonica + (CV.transponer || 0);
  const meter = c.compas === '6/8' ? 6 : 8;
  const bpm = CV.bpm || Math.round(c.bpm * (CV.tempo != null ? CV.tempo : VB.tempo || 1));
  const e0 = meter === 6 ? 60 / bpm / 3 : 60 / bpm / 2;
  const forma = opciones.forma || CV.forma || c.forma;
  const tonica0 = tonica, regLead0 = (c.registro != null ? c.registro : tonica + 12) + (CV.transponer || 0);
  // «trans» en una entrada de la forma sube o baja esa sección en semitonos (modulación); todo lo que depende
  // de la tónica se recalcula al empezar cada entrada
  let regLead = regLead0, baseBajo, baseArp, baseArpa, tonicaSec = tonica0;
  const fijarTono = tr => {
    tonicaSec = tonica0 + tr; regLead = regLead0 + tr;
    baseBajo = tonicaSec; while (baseBajo > 46) baseBajo -= 12;
    baseArp = plegar(tonicaSec + 12, 64, 75); baseArpa = plegar(tonicaSec, 50, 61);
  };
  fijarTono(0);
  const rnd = azar(hash(c.id + nombreVar));
  const swing = meter === 8 ? mezcla.swing || 0 : 0;
  const hum = mezcla.humano || 0;
  const ev = [];
  let t = opciones.inicio != null ? opciones.inicio : .5;
  const marcas = [], paradas = [];
  let contraPrev = regLead0 - 5, voces = null, walkLinea = null;

  for (let fi = 0; fi < forma.length; fi++) {
    const entrada = forma[fi];
    const E = typeof entrada === 'string' ? { s: entrada } : entrada;
    const sigE = forma[fi + 1], sigS = sigE && secciones[typeof sigE === 'string' ? sigE : sigE.s];
    const primeroSiguiente = sigS ? acorde(sigS.acordes[0], escala) : null;
    const S = secciones[E.s];
    fijarTono(E.trans || 0);
    if (!S) throw new Error(`${c.id}: sección desconocida «${E.s}»`);
    let L = tokens(S.melodia);
    const nAc = S.acordes.length, chordLen = S.chordLen || meter;
    if (!L.length) L = Array(nAc * chordLen).fill('_');
    const N = L.length;
    if (N % meter) throw new Error(`${c.id}/${E.s}: ${N} pasos no es múltiplo de ${meter}`);
    if (nAc * chordLen !== N) throw new Error(`${c.id}/${E.s}: ${nAc} acordes × ${chordLen} ≠ ${N} pasos`);
    // tiempos de cada paso (con ritardando opcional)
    const T = [t];
    for (let i = 0; i < N; i++) {
      const rit = S.rit ? 1 + S.rit * Math.pow(i / N, 2) : 1;
      T.push(T[i] + e0 * rit);
    }
    marcas.push({ seccion: E.s, t });
    // capas activas en esta sección: entrada > sección > variante
    const capa = k => {
      let v = k in E ? E[k] : k in S ? S[k] : undefined;
      if (v === undefined) return APAGADAS_POR_DEFECTO.has(k) ? null : capas[k];
      if (!v) return null;
      if (v === true || v === 1) return capas[k] || VARIANTES.dia[k];
      if (typeof v === 'string') return Object.assign({}, capas[k] || VARIANTES.dia[k], { inst: v });
      return Object.assign({}, capas[k] || {}, v);
    };
    const C = {}; for (const k of CAPAS) C[k] = capa(k);
    const oct = (E.oct || 0) * 12;
    const ultimoCompas = S.final ? N - meter : Infinity;
    const desv = i => (swing && i % 2 ? T[i + 1] - T[i] : 0) * swing + (hum ? (rnd() - .5) * .012 * hum : 0);
    const vh = () => hum ? 1 + (rnd() - .5) * .16 * hum : 1;
    const ACS = S.acordes.map(a => acorde(a, escala));
    const acordeEn = i => ACS[Math.floor(i / chordLen)];
    // nota k del acorde A sobre la base dada (k: 0 fund., 1 3ª, 2 5ª, 3 7ª, 4 9ª, 5 ext.; +6 = octava)
    const nt = (A, k, base) => base + tono(A, k);
    const notaBajo = A => plegar(baseBajo + A.bajo, baseBajo - 4, baseBajo + 7);

    // --- melodía (y terceras) ---------------------------------------------------
    for (let i = 0; i < N; i++) {
      const tok = L[i]; if (!esNota(tok)) continue;
      let len = 1; while (i + len < N && L[i + len] === '-') len++;
      let dur = (T[i + len] - T[i]) * .92;
      if (S.final && i + len >= N) dur += .6;
      const t0 = T[i] + desv(i);
      const partes = tok.split('.').map(Number);
      const vozes = [[C.lead, 0, 1]];
      if (C.terceras) vozes.push([C.terceras, C.terceras.paso != null ? C.terceras.paso : -2, .6]);
      for (const [cp, dd, eco] of vozes) {
        if (!cp) continue;
        const v = cp.vel * vh();
        const pan = cp.pan || 0;
        if (partes.length === 2) {
          const ga = (T[i + 1] - T[i]) * .25;
          ev.push({ t: t0, dur: ga, f: hz(midi(partes[0] + dd, escala, regLead + oct + 12 * (cp.oct || 0))), inst: cp.inst, vel: v * .8, pan, rev: 1, eco: eco });
          ev.push({ t: t0 + ga, dur: dur - ga, f: hz(midi(partes[1] + dd, escala, regLead + oct + 12 * (cp.oct || 0))), inst: cp.inst, vel: v, pan, rev: 1, eco: eco });
        } else {
          ev.push({ t: t0, dur, f: hz(midi(partes[0] + dd, escala, regLead + oct + 12 * (cp.oct || 0))), inst: cp.inst, vel: v, pan, rev: 1, eco: eco });
        }
      }
    }

    // --- frases de jazz: nota a nota. Un texto por compás: «tiempo:nota:duración[:fuerza]», p. ej. «1:E5:1.5 2.5:G5:.5 3:Eb5:1».
    // tiempo 1..5 (fracciones = corcheas, con swing), duración en tiempos, nota con nombre (C4, F#5, Bb3). «r» = silencio.
    if (S.frases && C.lead && meter === 8) {
      const NN = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
      const trs = tonicaSec - tonica0;
      S.frases.forEach((fr, j) => {
        const i0 = j * chordLen; if (!fr) return;
        for (const tk of fr.split(/\s+/).filter(Boolean)) {
          const [bt, nm, du, vl] = tk.split(':'); if (!nm || nm === 'r') continue;
          const mm = nm.match(/^([A-G])([b#]?)(-?\d)$/); if (!mm) throw new Error(`${c.id}/${E.s}: nota «${nm}»`);
          const nota = 12 * (+mm[3] + 1) + NN[mm[1]] + (mm[2] === '#' ? 1 : mm[2] === 'b' ? -1 : 0) + trs + oct;
          const x = (+bt - 1) * 2, ib = Math.floor(x / 2) * 2, p = x - ib;   // p: posición dentro del tiempo (0..2 corcheas)
          const w = p < 1 ? p * (1 + swing) : (1 + swing) + (p - 1) * (1 - swing);
          const ee = T[i0 + ib + 1] - T[i0 + ib];
          const t0 = T[i0 + ib] + w * ee + (hum ? (rnd() - .5) * .014 * hum : 0);
          const dur = Math.max(.08, +(du || 1) * 2 * ee * .94);
          ev.push({ t: t0, dur, f: hz(nota), inst: C.lead.inst, vel: C.lead.vel * (vl ? +vl : 1) * vh(), pan: C.lead.pan || 0, rev: 1, eco: 1 });
          // segunda voz que dobla la melodía (p. ej. vibráfono una octava arriba)
          if (C.terceras) ev.push({ t: t0 + .006, dur, f: hz(nota + 12 * (C.terceras.oct != null ? C.terceras.oct : 1)), inst: C.terceras.inst, vel: C.terceras.vel * (vl ? +vl : 1) * vh(), pan: C.terceras.pan != null ? C.terceras.pan : .25, rev: 1, eco: 1 });
        }
      });
    }

    // --- por acorde: contramelodía, pad, bajo dron, acorde final -------------------
    for (let j = 0; j < nAc; j++) {
      const A = ACS[j], i0 = j * chordLen, i1 = i0 + chordLen;
      const tA = T[i0], tB = T[i1], span = tB - tA;
      const esFinal = S.final && i0 >= ultimoCompas;
      if (C.contra) {
        // notas guía: 3ª/5ª/7ª del acorde, siempre la más cercana a la anterior
        const cand = [1, 2, 3].flatMap(k => [-12, 0, 12].map(o => nt(A, k, regLead - 12) + o))
          .filter(m => m >= regLead - 10 && m <= regLead + 7);
        cand.sort((a, b) => Math.abs(a - contraPrev) - Math.abs(b - contraPrev));
        const m1 = cand[0] === contraPrev && cand[1] != null && !esFinal && j % 2 ? cand[1] : cand[0];
        const m2 = cand.find(m => m !== m1 && Math.abs(m - m1) <= 4) || m1;
        if (esFinal || meter === 6) {
          ev.push({ t: tA, dur: esFinal ? span + 2 : span * .95, f: hz(m1), inst: C.contra.inst, vel: C.contra.vel, pan: C.contra.pan, rev: 1.2, eco: .3 });
        } else {
          ev.push({ t: tA, dur: span * .58, f: hz(m1), inst: C.contra.inst, vel: C.contra.vel, pan: C.contra.pan, rev: 1.2, eco: .3 });
          ev.push({ t: tA + span * .625, dur: span * .35, f: hz(m2), inst: C.contra.inst, vel: C.contra.vel * .85, pan: C.contra.pan, rev: 1.2, eco: .3 });
        }
        contraPrev = m1;
      }
      if (C.pad) {
        for (const k of [0, 1, 2]) {
          const m = plegar(nt(A, k, tonicaSec), 55, 67);
          ev.push({ t: tA, dur: span * 1.02 + (esFinal ? 3 : 0), f: hz(m), inst: C.pad.inst, vel: C.pad.vel, pan: (k - 1) * .3, rev: 1.3, g: 'arm' });
        }
      }
      if (C.bajo && (C.bajo.modo === 'drone' || esFinal)) {
        const larga = esFinal ? span + 3 : span * .97;
        ev.push({ t: tA, dur: larga, f: hz(notaBajo(A)), inst: C.bajo.inst, vel: C.bajo.vel, rev: .3, g: 'bajo' });
        if (!esFinal) ev.push({ t: tA, dur: larga, f: hz(notaBajo(A) + 7), inst: C.bajo.inst, vel: C.bajo.vel * .45, rev: .3, g: 'bajo' });
      }
      if (esFinal) {
        // acorde final arpegiado hacia arriba
        const inst = C.teclas ? C.teclas.inst : 'arpa';
        const notas = C.teclas ? [0, 1, 2, 3, 4] : [0, 1, 2, 6, 7, 8];
        notas.forEach((d, k) => ev.push({ t: tA + k * .07, dur: 3.5, f: hz(nt(A, d, baseArpa)), inst, vel: (C.teclas ? C.teclas.vel * 1.1 : .16) * (1 - k * .06), pan: (k - 2.5) * .15, rev: 1.4 }));
      }
    }

    // --- adornos: fūrin (campanita de viento) que suena de vez en cuando con notas del acorde ---
    if (C.adornos) {
      const AD = C.adornos;
      for (let cmp = 0; cmp * meter < Math.min(N, ultimoCompas); cmp++) {
        if (rnd() > (AD.prob != null ? AD.prob : .3)) continue;
        const A = acordeEn(cmp * meter), golpes = 1 + Math.floor(rnd() * 3);
        let paso = Math.floor(rnd() * meter);
        for (let g = 0; g < golpes && paso < meter; g++) {
          const i = cmp * meter + paso, k = [1, 2, 4, 7, 8][Math.floor(rnd() * 5)];
          ev.push({ t: T[i] + rnd() * .05, dur: 1.6, f: hz(nt(A, k, tonicaSec + 24)), inst: AD.inst || 'campana', vel: AD.vel * (.6 + rnd() * .5), pan: (rnd() - .5) * 1.2, rev: 1.6, eco: .4 });
          paso += 1 + Math.floor(rnd() * 2);
        }
      }
    }

    // --- por paso: arpegios, acordes rítmicos, bajo, batería ---------------------------
    for (let i = 0; i < N; i++) {
      if (i >= ultimoCompas) break;
      const b = i % meter, A = acordeEn(i), e = T[i + 1] - T[i], t0 = T[i] + desv(i);
      const compas = Math.floor(i / meter);
      if (C.arp && C.arp.modo === '16') {
        const tri = [0, 1, 2, 6];
        for (let k = 0; k < 2; k++)
          ev.push({ t: t0 + k * e / 2, dur: e / 2 * .6, f: hz(nt(A, tri[(i * 2 + k) % 4], baseArp)), inst: C.arp.inst, vel: C.arp.vel * vh(), pan: k ? .3 : -.1, rev: .8, g: 'arm' });
      } else if (C.arp && C.arp.modo === 'harp') {
        const seq = meter === 6 ? [0, 1, 2, 6, 7, 6] : [0, 1, 2, 6, 7, 6, 2, 1];
        const k = seq[b], m = nt(A, k, baseArpa);
        ev.push({ t: t0, dur: e * 2.2, f: hz(m), inst: C.arp.inst, vel: C.arp.vel * vh() * (b === 0 ? 1.15 : 1), pan: Math.max(-.5, Math.min(.5, (m - baseArpa - 9) * .05)), rev: 1.2, g: 'arm' });
      }
      if (C.teclas) {
        const COMP = [{ 0: [2.6, 1], 3: [4.4, .78] }, { 3: [2.2, .8], 6: [2.2, .72] }, { 0: [1.6, .9], 4: [1.5, .7], 7: [2.6, .7] }, { 1: [1.6, .75], 5: [4, .82] }];
        const pat = meter === 6 ? { 0: [2.7, 1], 3: [2.7, .8] } : C.teclas.comp === 'jazz' ? COMP[(compas * 5 + (compas >> 1)) % 4] : { 0: [2.6, 1], 3: [4.4, .78] };
        if (pat[b]) {
          // sin fundamental (la da el bajo): 3ª 5ª 7ª 9ª; con extensión (11ª/13ª) en lugar de la 5ª
          const ds = C.teclas.novenas ? [1, A.conExt ? 5 : 2, 3, 4] : C.teclas.septimas ? [0, 1, 2, 3] : [0, 1, 2];
          // voces que se mueven lo mínimo (conducción de voces)
          let ms = ds.map(k => plegar(nt(A, k, tonicaSec), 55, 70)).sort((a, b) => a - b);
          if (voces) ms = ms.map((m, k) => { const p = voces[k] || m; return [m - 12, m, m + 12].filter(x => x >= 53 && x <= 74).sort((a, b) => Math.abs(a - p) - Math.abs(b - p))[0]; });
          voces = ms;
          ms.forEach((m, k) => ev.push({ t: t0 + k * .012, dur: e * pat[b][0], f: hz(m), inst: C.teclas.inst, vel: C.teclas.vel * pat[b][1] * vh(), pan: (k - 1.5) * .2, rev: .9, g: 'arm' }));
        }
      }
      if (C.bajo && C.bajo.modo !== 'drone') {
        const B = C.bajo, bm = notaBajo(A), g = 'bajo';
        // quinta del acorde por encima del bajo (con barra, la del acorde, no la del bajo)
        const quinta = bm + (A.bajo === A.raiz ? A.t[2] : 7);
        if (B.modo === 'bounce') ev.push({ t: t0, dur: e * .7, f: hz(bm + (i % 2 ? 12 : 0)), inst: B.inst, vel: B.vel * (i % 2 ? .8 : 1) * vh(), g });
        else if (B.modo === 'arp6') ev.push({ t: t0, dur: e * .8, f: hz([bm, quinta, bm + 12, quinta, bm, quinta][b % 6]), inst: B.inst, vel: B.vel * vh(), g });
        else if (B.modo === 'lofi') {
          const pat = meter === 6 ? { 0: [0, 2.7], 3: [1, 2.6] } : { 0: [0, 2.6], 3: [0, .9], 4: [1, 2.5], 7: [2, .8] };
          if (pat[b]) {
            let m = [bm, quinta, bm + 12][pat[b][0]];
            // último paso del compás: nota de paso que lleva al bajo del siguiente acorde
            const finCompas = b === meter - 1 && (i + 1) % chordLen === 0;
            const prox = i + 1 < N ? acordeEn(i + 1) : primeroSiguiente;
            if (finCompas && prox && B.aprox !== 0) {
              const dest = notaBajo(prox);
              if (dest !== bm) m = dest + (dest > bm ? -1 : 1);       // semitono hacia el destino
              else if (rnd() < .5) m = bm + (rnd() < .5 ? -2 : 3);    // mismo acorde: bordadura
            }
            ev.push({ t: t0, dur: e * pat[b][1], f: hz(m), inst: B.inst, vel: B.vel * vh() * (finCompas ? .8 : 1), g });
          }
        } else if (B.modo === 'walk') {
          // contrabajo caminando: negra a negra; fundamental, tercera/séptima, quinta y aproximación cromática al siguiente acorde
          if (b === 0) {
            const F = m => plegar(m, baseBajo - 9, baseBajo + 8);
            const prox = i + chordLen < N ? acordeEn(i + chordLen) : primeroSiguiente;
            const dest = prox ? notaBajo(prox) : bm;
            const asc = compas % 2 === 0;
            const m1 = asc ? F(bm + A.t[1]) : F(bm + (A.t[3] != null ? A.t[3] : A.t[2]) - 12);
            const m2 = asc ? F(bm + A.t[2]) : F(bm + A.t[2] - 12);
            const arriba = m2 > dest || (m2 === dest && rnd() < .5);
            walkLinea = [bm, m1, m2, dest === bm ? bm + (arriba ? 2 : -2) : dest + (arriba ? 1 : -1)];
          }
          if (b % 2 === 0 && walkLinea) ev.push({ t: t0, dur: e * 1.85, f: hz(walkLinea[b / 2]), inst: B.inst, vel: B.vel * vh() * (b === 0 ? 1.05 : .88), g });
        } else if (Array.isArray(B.modo)) ev.push({ t: t0, dur: e * .75, f: hz(bm + [0, 7, 12, 3, 4, 5, 9][B.modo[b % B.modo.length] % 7]), inst: B.inst, vel: B.vel * vh(), g });
      }
      if (C.bateria) {
        const KIT = KITS[C.bateria.kit];
        // cada 4 compases, el último lleva el patrón de variación (si el kit lo tiene)
        const pat = (KIT['var' + meter] && compas % 4 === 3 ? KIT['var' + meter] : KIT[meter]);
        const NIVEL = { k: .9, K: 1, s: .3, S: .42, g: .42, r: .22, h: .1, o: .07, z: .1, t: .45, T: .6, c: .16, m: .5, M: .5, d: .17, p: .12 };
        const PAN = { h: .25, o: .25, z: -.25, r: -.1, g: .05, c: -.2, m: .15, M: .1, d: .3, p: -.2 };
        for (const tk of (pat[b] || '').split(' ').filter(Boolean)) {
          // «5K» = bombo al 50 % · «2g+» = nota fantasma en la semicorchea siguiente
          const m = tk.match(/^(\d?)([a-zA-Z])(\+?)$/); if (!m) continue;
          const vol = m[1] ? +m[1] / 10 : 1, tipo = m[2];
          const td = m[3] ? t0 + e * (.5 + .12 * (C.bateria.swing16 != null ? C.bateria.swing16 : 1)) : t0;
          ev.push({ drum: tipo === 'g' ? 'S' : tipo, t: td, vel: C.bateria.vel * vol * NIVEL[tipo] * vh(), pan: PAN[tipo] || 0, rev: 'sSrg'.includes(tipo) ? .5 : .15, g: 'bat' });
        }
      }
    }
    if (E.parada) paradas.push(T[N]);
    t = T[N];
  }
  return { eventos: ev, fin: t, mezcla, bpm, marcas, paradas, escala: CV.escala || c.escala, meter };
}

module.exports = { construir, ESCALAS, tokens, midi, hz };
