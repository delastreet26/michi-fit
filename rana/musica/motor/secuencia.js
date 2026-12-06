// Secuenciador: canción (formato de grados por secciones) + variante -> eventos.
'use strict';
const { azar } = require('./sinte');
const { VARIANTES, KITS } = require('../variantes');

const ESCALAS = {
  MAY: [0, 2, 4, 5, 7, 9, 11], // jónico (mayor)
  MEN: [0, 2, 3, 5, 7, 8, 10], // eólico (menor natural)
  DOR: [0, 2, 3, 5, 7, 9, 10], // dórico
  MIX: [0, 2, 4, 5, 7, 9, 10], // mixolidio
  LID: [0, 2, 4, 6, 7, 9, 11], // lidio
  FRI: [0, 1, 3, 5, 7, 8, 10], // frigio (grados 0 1 3 4 5 = escala «in» japonesa)
};
const CAPAS = ['lead', 'terceras', 'contra', 'arp', 'pad', 'teclas', 'bajo', 'bateria'];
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
  const regLead = (c.registro != null ? c.registro : tonica + 12) + (CV.transponer || 0);
  let baseBajo = tonica; while (baseBajo > 46) baseBajo -= 12;
  const baseArp = plegar(tonica + 12, 64, 75), baseArpa = plegar(tonica, 50, 61);
  const rnd = azar(hash(c.id + nombreVar));
  const swing = meter === 8 ? mezcla.swing || 0 : 0;
  const hum = mezcla.humano || 0;
  const ev = [];
  let t = opciones.inicio != null ? opciones.inicio : .5;
  const marcas = [];
  let contraPrev = regLead - 5, voces = null;

  for (const entrada of forma) {
    const E = typeof entrada === 'string' ? { s: entrada } : entrada;
    const S = secciones[E.s];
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
    const acordeEn = i => S.acordes[Math.floor(i / chordLen)];

    // --- melodía (y terceras) ---------------------------------------------------
    for (let i = 0; i < N; i++) {
      const tok = L[i]; if (!esNota(tok)) continue;
      let len = 1; while (i + len < N && L[i + len] === '-') len++;
      let dur = (T[i + len] - T[i]) * .92;
      if (S.final && i + len >= N) dur += .6;
      const t0 = T[i] + desv(i);
      const partes = tok.split('.').map(Number);
      const vozes = [[C.lead, 0, 1]];
      if (C.terceras) vozes.push([C.terceras, -2, .6]);
      for (const [cp, dd, eco] of vozes) {
        if (!cp) continue;
        const v = cp.vel * vh();
        const pan = cp.pan || 0;
        if (partes.length === 2) {
          const ga = (T[i + 1] - T[i]) * .25;
          ev.push({ t: t0, dur: ga, f: hz(midi(partes[0] + dd, escala, regLead + oct)), inst: cp.inst, vel: v * .8, pan, rev: 1, eco: eco });
          ev.push({ t: t0 + ga, dur: dur - ga, f: hz(midi(partes[1] + dd, escala, regLead + oct)), inst: cp.inst, vel: v, pan, rev: 1, eco: eco });
        } else {
          ev.push({ t: t0, dur, f: hz(midi(partes[0] + dd, escala, regLead + oct)), inst: cp.inst, vel: v, pan, rev: 1, eco: eco });
        }
      }
    }

    // --- por acorde: contramelodía, pad, bajo dron, acorde final -------------------
    for (let j = 0; j < nAc; j++) {
      const r = S.acordes[j], i0 = j * chordLen, i1 = i0 + chordLen;
      const tA = T[i0], tB = T[i1], span = tB - tA;
      const esFinal = S.final && i0 >= ultimoCompas;
      if (C.contra) {
        // notas guía: 3ª/5ª/7ª del acorde, siempre la más cercana a la anterior
        const cand = [r + 2, r + 4, r + 6].flatMap(d => [-12, 0, 12].map(o => midi(d, escala, regLead - 12) + o))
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
        for (const d of [r, r + 2, r + 4]) {
          const m = plegar(midi(d, escala, tonica), 55, 67);
          ev.push({ t: tA, dur: span * 1.02 + (esFinal ? 3 : 0), f: hz(m), inst: C.pad.inst, vel: C.pad.vel, pan: (d - r - 2) * .15, rev: 1.3 });
        }
      }
      if (C.bajo && (C.bajo.modo === 'drone' || esFinal)) {
        const larga = esFinal ? span + 3 : span * .97;
        ev.push({ t: tA, dur: larga, f: hz(midi(r, escala, baseBajo)), inst: C.bajo.inst, vel: C.bajo.vel, rev: .3 });
        if (!esFinal) ev.push({ t: tA, dur: larga, f: hz(midi(r + 4, escala, baseBajo)), inst: C.bajo.inst, vel: C.bajo.vel * .45, rev: .3 });
      }
      if (esFinal) {
        // acorde final arpegiado hacia arriba
        const inst = C.teclas ? C.teclas.inst : 'arpa';
        const notas = C.teclas ? [r, r + 2, r + 4, r + 6, r + 8] : [r, r + 2, r + 4, r + 7, r + 9, r + 11];
        notas.forEach((d, k) => ev.push({ t: tA + k * .07, dur: 3.5, f: hz(midi(d, escala, baseArpa)), inst, vel: (C.teclas ? C.teclas.vel * 1.1 : .16) * (1 - k * .06), pan: (k - 2.5) * .15, rev: 1.4 }));
      }
    }

    // --- por paso: arpegios, acordes rítmicos, bajo, batería ---------------------------
    for (let i = 0; i < N; i++) {
      if (i >= ultimoCompas) break;
      const b = i % meter, r = acordeEn(i), e = T[i + 1] - T[i], t0 = T[i] + desv(i);
      if (C.arp && C.arp.modo === '16') {
        const tri = [r, r + 2, r + 4, r + 7];
        for (let k = 0; k < 2; k++)
          ev.push({ t: t0 + k * e / 2, dur: e / 2 * .6, f: hz(midi(tri[(i * 2 + k) % 4], escala, baseArp)), inst: C.arp.inst, vel: C.arp.vel * vh(), pan: k ? .3 : -.1, rev: .8 });
      } else if (C.arp && C.arp.modo === 'harp') {
        const seq = meter === 6 ? [r, r + 2, r + 4, r + 7, r + 9, r + 7] : [r, r + 2, r + 4, r + 7, r + 9, r + 7, r + 4, r + 2];
        const d = seq[b];
        ev.push({ t: t0, dur: e * 2.2, f: hz(midi(d, escala, baseArpa)), inst: C.arp.inst, vel: C.arp.vel * vh() * (b === 0 ? 1.15 : 1), pan: Math.max(-.5, Math.min(.5, (d - r - 4) * .1)), rev: 1.2 });
      }
      if (C.teclas) {
        const pat = meter === 6 ? { 0: [2.7, 1], 3: [2.7, .8] } : { 0: [2.6, 1], 3: [4.4, .78] };
        if (pat[b]) {
          const ds = C.teclas.novenas ? [r + 2, r + 4, r + 6, r + 8] : C.teclas.septimas ? [r, r + 2, r + 4, r + 6] : [r, r + 2, r + 4];
          // voces que se mueven lo mínimo (conducción de voces)
          let ms = ds.map(d => plegar(midi(d, escala, tonica), 55, 70)).sort((a, b) => a - b);
          if (voces) ms = ms.map((m, k) => { const p = voces[k] || m; return [m - 12, m, m + 12].filter(x => x >= 53 && x <= 74).sort((a, b) => Math.abs(a - p) - Math.abs(b - p))[0]; });
          voces = ms;
          ms.forEach((m, k) => ev.push({ t: t0 + k * .012, dur: e * pat[b][0], f: hz(m), inst: C.teclas.inst, vel: C.teclas.vel * pat[b][1] * vh(), pan: (k - 1.5) * .2, rev: .9 }));
        }
      }
      if (C.bajo && C.bajo.modo !== 'drone') {
        const B = C.bajo, bm = midi(r, escala, baseBajo);
        if (B.modo === 'bounce') ev.push({ t: t0, dur: e * .7, f: hz(bm + (i % 2 ? 12 : 0)), inst: B.inst, vel: B.vel * (i % 2 ? .8 : 1) * vh() });
        else if (B.modo === 'arp6') ev.push({ t: t0, dur: e * .8, f: hz(midi(r + [0, 4, 7, 4, 0, 4][b % 6], escala, baseBajo)), inst: B.inst, vel: B.vel * vh() });
        else if (B.modo === 'lofi') {
          const pat = meter === 6 ? { 0: [0, 2.7], 3: [4, 2.6] } : { 0: [0, 2.6], 3: [0, .9], 4: [4, 2.5], 7: [7, .8] };
          if (pat[b]) ev.push({ t: t0, dur: e * pat[b][1], f: hz(midi(r + pat[b][0], escala, baseBajo)), inst: B.inst, vel: B.vel * vh() });
        } else if (Array.isArray(B.modo)) ev.push({ t: t0, dur: e * .75, f: hz(midi(r + B.modo[b % B.modo.length], escala, baseBajo)), inst: B.inst, vel: B.vel * vh() });
      }
      if (C.bateria) {
        const pat = KITS[C.bateria.kit][meter];
        const NIVEL = { k: .9, K: 1, s: .3, S: .42, r: .22, h: .1, o: .07, z: .1, t: .45 };
        const PAN = { h: .25, o: .25, z: -.25, r: -.1 };
        for (const g of (pat[b] || '').split(' ').filter(Boolean)) {
          const m = g.match(/^(\d?)([a-zA-Z])$/); if (!m) continue;
          const vol = m[1] ? +m[1] / 10 : 1, tipo = m[2];
          ev.push({ drum: tipo, t: t0, vel: C.bateria.vel * vol * NIVEL[tipo] * vh(), pan: PAN[tipo] || 0, rev: tipo === 's' || tipo === 'S' || tipo === 'r' ? .5 : .15 });
        }
      }
    }
    t = T[N];
  }
  return { eventos: ev, fin: t, mezcla, bpm, marcas, escala: CV.escala || c.escala, meter };
}

module.exports = { construir, ESCALAS, tokens, midi, hz };
