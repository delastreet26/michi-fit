// Sintetizador offline de «Torre de Baldosas».
// Misma paleta que el motor del juego (pulso con ciclo variable, triángulo,
// vibrato retardado, eco, ruido para la percusión), pero muestra a muestra,
// con osciladores sin aliasing (polyBLEP), filtros y envolventes suaves.
'use strict';
const SR = 44100;
const TAU = Math.PI * 2;

// --- azar reproducible -------------------------------------------------------
function azar(semilla) {
  let a = semilla >>> 0;
  return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

// --- buses ---------------------------------------------------------------------
class Bus {
  constructor(n) { this.L = new Float32Array(n); this.R = new Float32Array(n); }
  get n() { return this.L.length; }
}

function blep(t, dt) {
  if (t < dt) { t /= dt; return t + t - t * t - 1; }
  if (t > 1 - dt) { t = (t - 1) / dt; return t * t + t + t + 1; }
  return 0;
}

// --- instrumentos ----------------------------------------------------------------
// osc: 'pulso' (ciclo w), 'tri', 'seno', 'fm' (piano eléctrico de 16 bits)
// a/d/s/r: envolvente en segundos (s = nivel de sostenido 0..1)
// lp: corte del filtro paso bajo (Hz) · lpFin: corte al que se cierra (arpa)
// vib: [profundidad en semitonos, retardo s, velocidad Hz]
const INST = {
  pulso25:  { osc: 'pulso', w: .25, a: .012, d: .25, s: .75, r: .09, lp: 2600, vib: [.18, .28, 5.5] },
  pulso50:  { osc: 'pulso', w: .5,  a: .015, d: .3,  s: .7,  r: .1,  lp: 1900, vib: [.15, .3, 5.5] },
  pulso12:  { osc: 'pulso', w: .125, a: .012, d: .2, s: .7,  r: .08, lp: 2200, vib: [.15, .3, 5.5] },
  suave:    { osc: 'pulso', w: .5,  a: .03,  d: .4,  s: .65, r: .16, lp: 1300, vib: [.2, .32, 5.2] },
  flauta:   { osc: 'tri',   a: .045, d: .3,  s: .85, r: .14, lp: 3600, vib: [.22, .3, 5.5], aliento: .05 },
  ocarina:  { osc: 'seno',  a: .04,  d: .3,  s: .85, r: .12, lp: 5000, vib: [.2, .3, 5.3], arm2: .18, aliento: .03 },
  chispa:   { osc: 'pulso', w: .25, a: .002, d: .11, s: 0,   r: .04, lp: 2300 },
  arpa:     { osc: 'tri',   a: .003, d: 1.1, s: 0,   r: .25, lp: 3800, lpFin: 1100, arm2: .12 },
  campana:  { osc: 'fm',    ratio: 3.5, indice: 1.6, idxDec: .5, a: .002, d: 1.6, s: 0, r: .4, lp: 4200 },
  teclas:   { osc: 'fm',    ratio: 1, indice: 1.4, idxDec: .35, a: .004, d: 1.4, s: .25, r: .22, lp: 2600, trem: [.12, 4.6] },
  pad:      { osc: 'pulso', w: .5,  a: .9,   d: 1,   s: 1,   r: 1.3, lp: 950, desafina: 7, voces: 2 },
  padTri:   { osc: 'tri',   a: 1.1,  d: 1,   s: 1,   r: 1.6, lp: 1400, desafina: 5, voces: 2 },
  bajo:     { osc: 'tri',   a: .006, d: .2,  s: .85, r: .05, lp: 900 },
  bajoLofi: { osc: 'tri',   a: .01,  d: .5,  s: .6,  r: .09, lp: 420, arm2: 0 },
  // — instrumentos japoneses —
  // koto: cuerda pulsada brillante que se apaga rápido; sube un poco de afinación al atacar
  koto:     { osc: 'pulso', eco: .3, w: .18, a: .002, d: .55, s: 0, r: .18, lp: 3400, lpFin: 900, glide: -.6, arm2: .1 },
  // shakuhachi: flauta de bambú, entra desde abajo, soplo constante y vibrato lento
  shaku:    { osc: 'seno',  a: .09, d: .4, s: .85, r: .2, lp: 2600, vib: [.3, .35, 4.6], arm2: .22, aliento: .12, soplo: .035, glide: -1.2, glideT: .12 },
  // sintetizador de sierra suave para lo cyberpunk (pulso ancho muy filtrado, dos voces)
  neonPad:  { osc: 'pulso', w: .42, a: .5, d: 1, s: 1, r: 1.2, lp: 1700, desafina: 12, voces: 2 },
  neonLead: { osc: 'pulso', w: .3, a: .02, d: .3, s: .75, r: .15, lp: 2100, vib: [.2, .25, 5.8] },
  // — lofi —
  // piano eléctrico tipo Rhodes: cuerpo FM suave + «tine» metálico al atacar + ladrido con la fuerza
  rhodes:   { osc: 'rhodes', eco: .4, ratio: 1, indice: .9, idxDec: .28, tine: [14.2, .22, .012], a: .002, d: 2.2, s: .22, r: .35, lp: 3200, trem: [.16, 4.3], drive: 1.8 },
  // bajo redondo: seno con segundo armónico y algo de saturación; ataque con un poco de «dedo»
  // guitarra de nailon (cuerda pulsada Karplus-Strong): sost = segundos hasta apagarse, brillo 0..1
  guitarra: { osc: 'cuerda', eco: .3, sost: 3.4, brillo: .45, cuerpo: .35, r: .12, lp: 3600 },
  guitarraBrillante: { osc: 'cuerda', eco: .3, sost: 3.2, brillo: .7, cuerpo: .25, r: .12, lp: 5200 },
  // piano de fieltro: armónicos con decaimiento propio, dos cuerdas por nota y golpe de macillo apagado
  piano:    { osc: 'piano', eco: .3, sost: 2.4, brillo: .5, fieltro: 1, r: .3, lp: 2600 },
  // --- JRPG de 16 y 32 bits: sierra bandlimitada con filtro, como las orquestas de sintetizador de la época ---
  cuerdas:  { osc: 'sierra', a: .14, d: .6, s: .88, r: .4, lp: 3200, desafina: 9, voces: 3, vib: [.12, .45, 5.1] },
  cuerdasCortas: { osc: 'sierra', a: .012, d: .22, s: .35, r: .08, lp: 2800, desafina: 7, voces: 2 },
  pizz:     { osc: 'pulso', w: .3, a: .002, d: .16, s: 0, r: .05, lp: 3000, lpFin: 1200, arm2: .1 },
  metales:  { osc: 'sierra', a: .045, d: .3, s: .8, r: .14, lp: 3600, desafina: 5, voces: 2, vib: [.14, .35, 5.4], arm2: .1 },
  corno:    { osc: 'sierra', a: .08, d: .4, s: .78, r: .2, lp: 1300, desafina: 4, voces: 2, vib: [.12, .4, 5], arm2: .06 },
  arpaBrillante: { osc: 'tri', a: .003, d: .9, s: 0, r: .2, lp: 5400, lpFin: 2800, arm2: .3 },
  // registros extremos: grave (tuba) y agudo (flautín, violines)
  tuba:     { osc: 'sierra', a: .035, d: .3, s: .8, r: .1, lp: 620, drive: 1.3, arm2: .15 },
  picolo:   { osc: 'pulso', w: .25, a: .02, d: .2, s: .8, r: .08, lp: 6800, vib: [.12, .3, 5.8], arm2: .1 },
  violines: { osc: 'sierra', a: .1, d: .5, s: .9, r: .3, lp: 5200, desafina: 11, voces: 3, vib: [.15, .4, 5.4] },
  bajoRock: { osc: 'sierra', a: .004, d: .22, s: .72, r: .06, lp: 950, drive: 1.5 },
  organo:   { osc: 'pulso', w: .5, a: .01, d: .2, s: .9, r: .08, lp: 2800, arm2: .5, trem: [.08, 5.5] },
  bajoSub:  { osc: 'seno', a: .006, d: .45, s: .62, r: .08, lp: 700, arm2: .32, drive: 1.6, aliento: .04 },
};

// --- instrumentos que se calculan nota entera ---------------------------------------
// Cuerda pulsada (Karplus-Strong): un retardo del largo de una vibración, realimentado y filtrado.
function genCuerda(I, f, n, nSost, vel, rnd) {
  const out = new Float32Array(n);
  const N = SR / f, L = Math.ceil(N) + 3, buf = new Float32Array(L);
  // excitación: ruido filtrado (más brillo = menos filtrado), más fuerte si se toca fuerte
  const br = Math.min(.95, I.brillo * (.55 + vel * 1.6));
  let lp = 0;
  for (let k = 0; k < L; k++) { lp += br * ((rnd() * 2 - 1) - lp); buf[k] = lp; }
  // pérdida por vuelta para que tarde «sost» segundos en caer 60 dB
  const g = Math.pow(10, -3 / (I.sost * f));
  let w = 0, prev = 0, apagar = 1;
  const nR = Math.max(1, Math.round((I.r || .1) * SR));
  for (let k = 0; k < n; k++) {
    // el filtro de la vuelta retrasa media muestra: se compensa para que afine
    let p = w - (N - .5); while (p < 0) p += L;
    const i = Math.floor(p), fr = p - i;
    const a = buf[i], b = buf[(i + 1) % L];
    const x = a + (b - a) * fr;
    const y = g * (.5 * x + .5 * prev); prev = x;
    // al soltar, la mano apaga la cuerda
    if (k >= nSost) apagar = Math.max(0, 1 - (k - nSost) / nR);
    buf[w] = y * (k >= nSost ? .97 : 1);
    if (++w >= L) w = 0;
    out[k] = y * apagar * 3.6;
  }
  return out;
}

// Piano de fieltro: suma de armónicos ligeramente inarmónicos, cada uno con su caída,
// dos cuerdas un pelín desafinadas (el «batido» del piano) y un golpecito de macillo.
function genPiano(I, f, n, nSost, vel, rnd) {
  const out = new Float32Array(n);
  const B = .00035, nP = Math.max(3, Math.min(14, Math.floor(7000 / f)));
  const brillo = I.brillo * (.5 + vel * 2.2);
  const parc = [];
  for (let k = 1; k <= nP; k++) {
    const fk = k * f * Math.sqrt(1 + B * k * k);
    const amp = Math.pow(k, -1.15 - (1 - Math.min(1, brillo)) * 1.2) * (k === 1 ? 1 : .8);
    // los armónicos agudos se apagan antes; las notas graves duran más
    const tau = I.sost * Math.pow(220 / f, .35) / (1 + .45 * (k - 1));
    parc.push({ d1: fk / SR, d2: fk * (1 + .0007 * (k < 4 ? 1 : .3)) / SR, amp, tau, p1: rnd(), p2: rnd() });
  }
  const nR = Math.max(1, Math.round((I.r || .3) * SR));
  let ruido = 0;
  for (let k = 0; k < n; k++) {
    const t = k / SR;
    let s = 0;
    for (const P of parc) {
      const e = Math.exp(-t / P.tau);
      if (e < 1e-4) continue;
      // primera caída rápida y luego cola larga (doble decaimiento típico del piano)
      const e2 = e * (.55 + .45 * Math.exp(-t / (P.tau * .18)));
      s += P.amp * e2 * (Math.sin(TAU * P.p1) + .85 * Math.sin(TAU * P.p2));
      P.p1 += P.d1; if (P.p1 >= 1) P.p1 -= 1; P.p2 += P.d2; if (P.p2 >= 1) P.p2 -= 1;
    }
    // macillo con fieltro: un golpe de ruido grave muy corto
    if (t < .03) { ruido += .25 * ((rnd() * 2 - 1) - ruido); s += ruido * I.fieltro * .5 * Math.exp(-t / .006); }
    const at = Math.min(1, k / (SR * .002));
    const rel = k < nSost ? 1 : Math.max(0, 1 - (k - nSost) / nR);
    out[k] = s * .55 * at * rel;
  }
  return out;
}
const GENERADORES = { cuerda: genCuerda, piano: genPiano };

// escribe una nota en uno o varios buses: destinos = [[bus, ganancia], ...]
function nota(destinos, ev, rnd) {
  const I = typeof ev.inst === 'string' ? INST[ev.inst] : ev.inst;
  if (!I) throw new Error('instrumento desconocido: ' + ev.inst);
  if (GENERADORES[I.osc]) {
    const i0 = Math.round(ev.t * SR), nSost = Math.round(Math.max(.02, ev.dur) * SR);
    const n = nSost + Math.round((I.r || .2) * SR);
    const x = GENERADORES[I.osc](I, ev.f, n, nSost, ev.vel, rnd || Math.random);
    const pan = ev.pan || 0, gL = Math.cos((pan + 1) * Math.PI / 4), gR = Math.sin((pan + 1) * Math.PI / 4);
    // cuerpo/caja: el filtro suave de siempre
    const c = 1 - Math.exp(-TAU * Math.min(I.lp, SR * .45) / SR);
    let y1 = 0, y2 = 0;
    for (let k = 0; k < n; k++) {
      const idx = i0 + k; if (idx < 0) continue; if (idx >= destinos[0][0].n) break;
      y1 += c * (x[k] - y1); y2 += c * (y1 - y2);
      const out = (I.cuerpo ? y2 * (1 - I.cuerpo) + y1 * I.cuerpo : y2) * ev.vel;
      for (const [bus, g] of destinos) { bus.L[idx] += out * g * gL; bus.R[idx] += out * g * gR; }
    }
    return;
  }
  const i0 = Math.round(ev.t * SR);
  const durS = Math.max(.02, ev.dur), rel = I.r;
  const n = Math.round((durS + rel) * SR);
  const nSost = Math.round(durS * SR);
  const vel = ev.vel;
  const pan = ev.pan || 0;
  const gL = Math.cos((pan + 1) * Math.PI / 4), gR = Math.sin((pan + 1) * Math.PI / 4);
  const voces = I.voces || 1;
  const f0 = ev.f;
  // filtro: dos polos simples en cascada (12 dB/oct), sin resonancia: nada chillón
  let lp = Math.min(I.lp * (ev.brillo || 1), SR * .45);
  let y1 = 0, y2 = 0, y1b = 0, y2b = 0;
  let coef = 1 - Math.exp(-TAU * lp / SR);
  const ph = [], dph = [];
  for (let v = 0; v < voces; v++) {
    ph.push(rnd ? rnd() : 0);
    const cents = voces > 1 ? (v - (voces - 1) / 2) * (I.desafina || 0) * 2 / Math.max(1, voces - 1) : 0;
    dph.push(f0 * Math.pow(2, cents / 1200) / SR);
  }
  let fmPh = 0;
  const vib = I.vib && durS > .25 ? I.vib : null;
  const aS = I.a * SR, dS = I.d * SR, rS = rel * SR;
  let envAlSoltar = 0;
  for (let k = 0; k < n; k++) {
    const idx = i0 + k; if (idx < 0) continue; if (idx >= destinos[0][0].n) break;
    const t = k / SR;
    // envolvente
    let env;
    if (k < nSost) {
      if (k < aS) env = k / aS;
      else { const x = (k - aS) / dS; env = I.s + (1 - I.s) * Math.exp(-x * 3); }
      envAlSoltar = env;
    } else {
      env = envAlSoltar * (1 - (k - nSost) / rS);
      if (env <= 0) break;
    }
    if (I.s === 0 && k < nSost && k >= aS) { /* pulsado: ya decae solo */ }
    // vibrato retardado
    let fm = 1;
    if (vib && t > vib[1] * .5) {
      const prof = Math.min(1, (t - vib[1] * .5) / vib[1]) * vib[0];
      fm = Math.pow(2, prof * Math.sin(TAU * vib[2] * t) / 12);
    }
    const gl = ev.glide != null ? ev.glide : I.glide;
    if (gl) fm *= Math.pow(2, gl * Math.max(0, 1 - t / (I.glideT || .05)) / 12);
    let s = 0;
    for (let v = 0; v < voces; v++) {
      const d = dph[v] * fm;
      let p = ph[v];
      let x;
      switch (I.osc) {
        case 'pulso': {
          const w = I.w;
          x = (p < w ? 1 : -1) + blep(p, d) - blep((p + 1 - w) % 1, d) - (2 * w - 1);
          x *= .7;
          break;
        }
        case 'sierra': x = ((2 * p - 1) - blep(p, d)) * .6; break;
        case 'tri': x = 1 - 4 * Math.abs(p - .5); break;
        case 'seno': x = Math.sin(TAU * p); break;
        case 'rhodes': {
          // la fuerza de la nota abre el índice (más brillo y «ladrido» al tocar fuerte)
          const idxM = I.indice * (.6 + vel * 4) * (.3 + .7 * Math.exp(-t / I.idxDec));
          fmPh += d * I.ratio; if (fmPh >= 1) fmPh -= 1;
          x = Math.sin(TAU * p + idxM * Math.sin(TAU * fmPh));
          const [tr, ta, td] = I.tine;
          x += ta * Math.sin(TAU * p * tr) * Math.exp(-t / td);
          break;
        }
        case 'fm': {
          const idxM = I.indice * (.25 + .75 * Math.exp(-t / I.idxDec));
          fmPh += d * I.ratio; if (fmPh >= 1) fmPh -= 1;
          x = Math.sin(TAU * p + idxM * Math.sin(TAU * fmPh));
          break;
        }
      }
      if (I.arm2) x += I.arm2 * Math.sin(TAU * 2 * p);
      s += x;
      p += d; if (p >= 1) p -= 1; ph[v] = p;
    }
    s /= Math.sqrt(voces);
    if (I.drive) s = Math.tanh(s * I.drive) / Math.tanh(I.drive);
    if (I.aliento && rnd) s += (rnd() * 2 - 1) * I.aliento * Math.exp(-t * 6);
    if (I.soplo && rnd) s += (rnd() * 2 - 1) * I.soplo;
    if (I.trem) s *= 1 - I.trem[0] * (.5 + .5 * Math.sin(TAU * I.trem[1] * t));
    // filtro que se cierra (arpa) — se recalcula cada 64 muestras
    if (I.lpFin && (k & 63) === 0) {
      const c = I.lpFin + (lp - I.lpFin) * Math.exp(-t * 2.5);
      coef = 1 - Math.exp(-TAU * c / SR);
    }
    y1 += coef * (s - y1); y2 += coef * (y1 - y2);
    const out = y2 * env * vel;
    for (const [bus, g] of destinos) { bus.L[idx] += out * g * gL; bus.R[idx] += out * g * gR; }
  }
}

// --- percusión -------------------------------------------------------------------
// k bombo · s caja · h charles · t tom · K bombo lofi · S caja lofi · z shaker · r aro
function golpe(destinos, ev, rnd) {
  const tipo = ev.drum, vel = ev.vel, i0 = Math.round(ev.t * SR);
  const pan = ev.pan || 0;
  const gL = Math.cos((pan + 1) * Math.PI / 4), gR = Math.sin((pan + 1) * Math.PI / 4);
  const P = {
    k: { len: .28, f0: 120, f1: 46, barr: .09, dec: .16, ruido: 0, tono: 1 },
    // bombo lofi: barrido grave largo, clic de mazo y saturación (se oye en altavoces pequeños)
    K: { len: .5, f0: 120, f1: 47, barr: .1, dec: .3, ruido: .05, tono: 1.15, lpR: 900, clic: .5, sat: 2.2 },
    t: { len: .3, f0: 190, f1: 85, barr: .14, dec: .16, ruido: .04, tono: .9, lpR: 1500 },
    s: { len: .18, f0: 210, f1: 170, barr: .05, dec: .05, ruido: .7, tono: .35, decR: .07, hpR: 900, lpR: 4200 },
    // caja lofi: cuerpo a ~190 Hz, ruido polvoriento con cola, algo de saturación
    S: { len: .38, f0: 205, f1: 178, barr: .04, dec: .075, ruido: .75, tono: .45, decR: .13, hpR: 380, lpR: 3300, clic: .25, sat: 1.7 },
    // timbal: golpe grave y redondo con cola; platillo: ruido largo y brillante
    T: { len: .9, f0: 112, f1: 62, barr: .18, dec: .5, ruido: .06, tono: 1.1, lpR: 1300, clic: .15 },
    // caja militar: golpe seco con bordón (ruido alto y brillante)
    M: { len: .16, f0: 230, f1: 190, barr: .02, dec: .03, ruido: .95, tono: .3, decR: .045, hpR: 1800, lpR: 8500, clic: .2 },
    c: { len: 1.3, ruido: 1, tono: 0, decR: .55, hpR: 4200, lpR: 11000, ataque: .004 },
    m: { len: .35, f0: 150, f1: 70, barr: .1, dec: .22, ruido: .08, tono: 1, lpR: 1800 },
    r: { len: .08, f0: 820, f1: 760, barr: .01, dec: .018, ruido: .3, tono: .6, decR: .015, hpR: 1500, lpR: 5000 },
    h: { len: .07, ruido: 1, tono: 0, decR: .02, hpR: 6000, lpR: 9000 },
    o: { len: .3, ruido: 1, tono: 0, decR: .13, hpR: 6000, lpR: 10000 },
    // platillo ride (escobilla/ride suave) y pedal de charles
    d: { len: .5, ruido: 1, tono: 0, decR: .17, hpR: 5200, lpR: 10500, ataque: .003 },
    p: { len: .09, ruido: 1, tono: 0, decR: .025, hpR: 3000, lpR: 6500 },
    z: { len: .09, ruido: 1, tono: 0, decR: .03, hpR: 3500, lpR: 7500, ataque: .012 },
  }[tipo];
  if (!P) return;
  const n = Math.round(P.len * SR);
  let ph = 0, lpY = 0, hpY = 0, hpX = 0, lp2 = 0;
  const cl = 1 - Math.exp(-TAU * (P.lpR || 12000) / SR);
  const ch = Math.exp(-TAU * (P.hpR || 20) / SR);
  for (let k = 0; k < n; k++) {
    const idx = i0 + k; if (idx < 0) continue; if (idx >= destinos[0][0].n) break;
    const t = k / SR;
    let s = 0;
    if (P.tono) {
      const f = P.f1 + (P.f0 - P.f1) * Math.exp(-t / (P.barr * .35));
      ph += f / SR; if (ph >= 1) ph -= 1;
      s += P.tono * Math.sin(TAU * ph) * Math.exp(-t / P.dec);
    }
    if (P.ruido) {
      let r = rnd() * 2 - 1;
      // paso alto + paso bajo sobre el ruido
      const hp = ch * (hpY + r - hpX); hpX = r; hpY = hp;
      lpY += cl * (hp - lpY); lp2 += cl * (lpY - lp2);
      const at = P.ataque ? Math.min(1, t / P.ataque) : 1;
      s += P.ruido * lp2 * Math.exp(-t / (P.decR || .05)) * at;
    }
    if (P.clic) s += P.clic * (rnd() * 2 - 1) * Math.exp(-t / .0012);
    if (P.sat) s = Math.tanh(s * P.sat) / Math.tanh(P.sat);
    const out = s * vel;
    for (const [bus, g] of destinos) { bus.L[idx] += out * g * gL; bus.R[idx] += out * g * gR; }
  }
}

module.exports = { SR, TAU, Bus, INST, nota, golpe, azar };
