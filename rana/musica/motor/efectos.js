// Efectos de mezcla: reverb (Freeverb), eco estéreo, filtros, cinta, vinilo,
// lluvia, compresión suave y fundidos. Todo trabaja sobre Bus {L,R}.
'use strict';
const { SR, TAU, Bus, azar } = require('./sinte');

// --- Reverb tipo Freeverb (8 peines + 4 pasatodo por canal) -------------------
function reverb(entrada, { sala = .8, amort = .45, predelay = .025, brillo = 5500 } = {}) {
  const n = entrada.n, out = new Bus(n);
  const COMB = [1116, 1188, 1277, 1356, 1422, 1491, 1557, 1617], AP = [556, 441, 341, 225], SPREAD = 23;
  const fb = sala * .28 + .7, damp = amort * .4;
  const pd = Math.round(predelay * SR);
  // filtra el envío para que la cola no tenga agudos
  const c = 1 - Math.exp(-TAU * brillo / SR);
  for (const [canal, off] of [['L', 0], ['R', SPREAD]]) {
    const x = entrada[canal], y = out[canal];
    const combs = COMB.map(l => ({ b: new Float32Array(l + off), i: 0, f: 0 }));
    const aps = AP.map(l => ({ b: new Float32Array(l + off), i: 0 }));
    let lp = 0;
    for (let k = 0; k < n; k++) {
      const xin = k >= pd ? (x[k - pd] + (canal === 'L' ? entrada.R[k - pd] : entrada.L[k - pd]) * .3) : 0;
      lp += c * (xin - lp);
      const inp = lp * .015;
      let s = 0;
      for (const cb of combs) {
        const o = cb.b[cb.i];
        cb.f = o * (1 - damp) + cb.f * damp;
        cb.b[cb.i] = inp + cb.f * fb;
        if (++cb.i >= cb.b.length) cb.i = 0;
        s += o;
      }
      for (const ap of aps) {
        const bo = ap.b[ap.i];
        const o = -s + bo;
        ap.b[ap.i] = s + bo * .5;
        if (++ap.i >= ap.b.length) ap.i = 0;
        s = o;
      }
      y[k] = s;
    }
  }
  return out;
}

// --- Eco estéreo (ping-pong) con realimentación filtrada --------------------------
function eco(entrada, { tiempo = .45, fb = .35, lp = 2800, hp = 250 } = {}) {
  const n = entrada.n, out = new Bus(n);
  const d = Math.round(tiempo * SR);
  const bl = new Float32Array(d), br = new Float32Array(d);
  const c = 1 - Math.exp(-TAU * lp / SR), ch = Math.exp(-TAU * hp / SR);
  let fl = 0, fr = 0, hl = 0, hr = 0, xl = 0, xr = 0, i = 0;
  for (let k = 0; k < n; k++) {
    const ol = bl[i], or = br[i];
    // ping-pong: lo que sale por la izquierda entra por la derecha
    fl += c * (ol - fl); fr += c * (or - fr);
    hl = ch * (hl + fl - xl); xl = fl; hr = ch * (hr + fr - xr); xr = fr;
    bl[i] = (entrada.L[k] + entrada.R[k]) * .5 + hr * fb;
    br[i] = hl * fb;
    out.L[k] = ol; out.R[k] = or;
    if (++i >= d) i = 0;
  }
  return out;
}

// --- Biquad (RBJ) ---------------------------------------------------------------------
function biquad(bus, tipo, f, q = .707) {
  const w = TAU * f / SR, cs = Math.cos(w), al = Math.sin(w) / (2 * q);
  let b0, b1, b2, a0, a1, a2;
  if (tipo === 'lp') { b0 = (1 - cs) / 2; b1 = 1 - cs; b2 = b0; }
  else { b0 = (1 + cs) / 2; b1 = -(1 + cs); b2 = b0; }
  a0 = 1 + al; a1 = -2 * cs; a2 = 1 - al;
  b0 /= a0; b1 /= a0; b2 /= a0; a1 /= a0; a2 /= a0;
  for (const x of [bus.L, bus.R]) {
    let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
    for (let k = 0; k < x.length; k++) {
      const x0 = x[k], y0 = b0 * x0 + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2;
      x2 = x1; x1 = x0; y2 = y1; y1 = y0; x[k] = y0;
    }
  }
  return bus;
}

// --- Cinta: wow & flutter + saturación suave -----------------------------------------------
function cinta(bus, { wow = .0011, flutter = .00006, sat = 1.3, semilla = 7 } = {}) {
  const n = bus.n, rnd = azar(semilla);
  const N = Math.round(.03 * SR);
  for (const x of [bus.L, bus.R]) {
    const src = Float32Array.from(x);
    let deriva = 0, dobj = 0;
    for (let k = 0; k < n; k++) {
      if (k % 4410 === 0) dobj = (rnd() - .5) * .6;
      deriva += (dobj - deriva) * .00005;
      const t = k / SR;
      const dl = (.012 + wow * (Math.sin(TAU * .45 * t) + deriva) + flutter * Math.sin(TAU * 6.3 * t)) * SR;
      const p = k - dl; const i = Math.floor(p), fr = p - i;
      const a = i >= 0 && i < n ? src[i] : 0, b = i + 1 >= 0 && i + 1 < n ? src[i + 1] : 0;
      const v = a + (b - a) * fr;
      x[k] = Math.tanh(v * sat) / sat;
    }
    void N;
  }
  return bus;
}

// --- Vinilo: crujidos y siseo muy bajos ----------------------------------------------------------
function vinilo(n, { nivel = 1, semilla = 11 } = {}) {
  const out = new Bus(n), rnd = azar(semilla);
  let hl = 0, hx = 0, lpL = 0;
  const cl = 1 - Math.exp(-TAU * 5000 / SR);
  let chasq = 0, chasqVal = 0;
  for (let k = 0; k < n; k++) {
    // siseo
    const w = rnd() * 2 - 1;
    lpL += cl * (w - lpL);
    let s = lpL * .0025;
    // crujidos: ~4 por segundo, algunos más fuertes
    if (rnd() < 4 / SR) { chasq = 1; chasqVal = (rnd() < .15 ? .06 : .018) * (rnd() < .5 ? -1 : 1); }
    if (chasq > .001) { s += chasqVal * chasq * (rnd() * .6 + .4); chasq *= .82; }
    // paso alto para que no retumbe
    const h = .995 * (hl + s - hx); hx = s; hl = h;
    out.L[k] = h * nivel; out.R[k] = h * nivel * (.85 + .15 * Math.sin(k * .0001));
  }
  return out;
}

// --- Lluvia: ruido rosa filtrado + gotas -------------------------------------------------------------
function lluvia(n, { nivel = 1, semilla = 23 } = {}) {
  const out = new Bus(n), rnd = azar(semilla);
  for (const [canal, sd] of [['L', 0], ['R', 1]]) {
    const r2 = azar(semilla + sd * 101);
    let b0 = 0, b1 = 0, b2 = 0, lp = 0, lp2 = 0, hp = 0, hx = 0;
    const c = 1 - Math.exp(-TAU * 1900 / SR);
    const gotas = [];
    const y = out[canal];
    for (let k = 0; k < n; k++) {
      const w = r2() * 2 - 1;
      b0 = .99765 * b0 + w * .099046; b1 = .963 * b1 + w * .2965164; b2 = .57 * b2 + w * 1.0526913;
      const rosa = (b0 + b1 + b2 + w * .1848) * .11;
      lp += c * (rosa - lp); lp2 += c * (lp - lp2);
      // intensidad que respira lentamente
      const resp = .8 + .2 * Math.sin(TAU * k / SR / 17 + sd);
      let s = lp2 * .05 * resp;
      if (r2() < 14 / SR) gotas.push({ k, f: 900 + r2() * 1600, a: .0015 + r2() * .004 });
      for (let g = gotas.length - 1; g >= 0; g--) {
        const G = gotas[g], t = (k - G.k) / SR;
        if (t > .025) { gotas.splice(g, 1); continue; }
        s += G.a * Math.sin(TAU * G.f * t * (1 - t * 8)) * Math.exp(-t * 160);
      }
      const h = .996 * (hp + s - hx); hx = s; hp = h;
      y[k] = h * nivel;
    }
  }
  void rnd;
  return out;
}

// --- Compresor suave (enlazado en estéreo, rodilla blanda) ------------------------------------------
function comprimir(bus, { umbral = -18, ratio = 2.2, ataque = .02, suelta = .35, rodilla = 6 } = {}) {
  const n = bus.n;
  const aA = Math.exp(-1 / (ataque * SR)), aR = Math.exp(-1 / (suelta * SR));
  let env = 0;
  for (let k = 0; k < n; k++) {
    const x = Math.max(Math.abs(bus.L[k]), Math.abs(bus.R[k]));
    const sq = x * x;
    env = sq > env ? aA * env + (1 - aA) * sq : aR * env + (1 - aR) * sq;
    const db = 10 * Math.log10(env + 1e-12);
    let sobre = db - umbral, red = 0;
    if (sobre > rodilla / 2) red = sobre * (1 - 1 / ratio);
    else if (sobre > -rodilla / 2) { const z = sobre + rodilla / 2; red = (1 - 1 / ratio) * z * z / (2 * rodilla); }
    const g = Math.pow(10, -red / 20);
    bus.L[k] *= g; bus.R[k] *= g;
  }
  return bus;
}

function pico(bus) { let m = 0; for (let k = 0; k < bus.n; k++) m = Math.max(m, Math.abs(bus.L[k]), Math.abs(bus.R[k])); return m; }
function ganancia(bus, g) { for (let k = 0; k < bus.n; k++) { bus.L[k] *= g; bus.R[k] *= g; } return bus; }
function sumar(dst, src, g = 1) { const n = Math.min(dst.n, src.n); for (let k = 0; k < n; k++) { dst.L[k] += src.L[k] * g; dst.R[k] += src.R[k] * g; } return dst; }

function fundidos(bus, entrada = 1, salida = 3, finSalida = bus.n / SR) {
  const n = bus.n, ni = Math.round(entrada * SR), fin = Math.min(n, Math.round(finSalida * SR)), no = Math.round(salida * SR);
  for (let k = 0; k < ni && k < n; k++) { const g = Math.sin(k / ni * Math.PI / 2) ** 2; bus.L[k] *= g; bus.R[k] *= g; }
  for (let k = Math.max(0, fin - no); k < n; k++) {
    const g = k >= fin ? 0 : Math.cos((k - (fin - no)) / no * Math.PI / 2) ** 2; bus.L[k] *= g; bus.R[k] *= g;
  }
  return bus;
}

// --- Chorus: dos líneas de retardo moduladas (izq./der. en cuadratura) ------------------------------
function chorus(bus, { retardo = .014, prof = .0028, vel = .55, mezcla = .45 } = {}) {
  const n = bus.n, L = Float32Array.from(bus.L), R = Float32Array.from(bus.R);
  const lee = (x, p) => { const i = Math.floor(p), f = p - i; return i >= 0 && i + 1 < n ? x[i] + (x[i + 1] - x[i]) * f : 0; };
  for (let k = 0; k < n; k++) {
    const ph = TAU * vel * k / SR;
    const dl = (retardo + prof * Math.sin(ph)) * SR, dr = (retardo + prof * Math.cos(ph)) * SR;
    bus.L[k] = L[k] * (1 - mezcla * .5) + lee(R, k - dl) * mezcla;
    bus.R[k] = R[k] * (1 - mezcla * .5) + lee(L, k - dr) * mezcla;
  }
  return bus;
}

// --- Sidechain: curva de ganancia que se hunde con cada bombo y vuelve despacio ---------------------
// golpes = [[tiempo, fuerza 0..1], ...]
function curvaDuck(n, golpes, { prof = .35, ataque = .006, suelta = .2 } = {}) {
  const g = new Float32Array(n).fill(0);
  for (const [t, f] of golpes) {
    const i0 = Math.round(t * SR), nA = Math.round(ataque * SR), nT = Math.round(suelta * 6 * SR);
    for (let k = 0; k < nA + nT; k++) {
      const idx = i0 + k; if (idx < 0) continue; if (idx >= n) break;
      const v = (k < nA ? k / nA : Math.exp(-(k - nA) / (suelta * SR))) * f;
      if (v > g[idx]) g[idx] = v;
    }
  }
  for (let k = 0; k < n; k++) g[k] = 1 - prof * g[k];
  return g;
}
function aplicarCurva(bus, curva, profRel = 1) {
  for (let k = 0; k < bus.n; k++) { const g = 1 - (1 - curva[k]) * profRel; bus.L[k] *= g; bus.R[k] *= g; }
  return bus;
}

// --- Barrido de filtro paso bajo (intro que se abre) ---------------------------------------------------
function barrido(bus, t0, t1, f0, f1) {
  const i0 = Math.round(t0 * SR), i1 = Math.min(bus.n, Math.round(t1 * SR));
  for (const x of [bus.L, bus.R]) {
    let y1 = x[0], y2 = x[0], c = 0;
    for (let k = 0; k < i1; k++) {
      if ((k & 31) === 0) {
        const u = Math.max(0, Math.min(1, (k - i0) / (i1 - i0)));
        const f = f0 * Math.pow(f1 / f0, u * u); // exponencial y lenta al principio
        c = 1 - Math.exp(-TAU * f / SR);
      }
      y1 += c * (x[k] - y1); y2 += c * (y1 - y2);
      // mezcla final hacia la señal sin filtrar para que no haya salto al terminar
      const u = Math.max(0, (k - (i1 - 2205)) / 2205);
      x[k] = y2 * (1 - u) + x[k] * u;
    }
  }
  return bus;
}

module.exports = { chorus, curvaDuck, aplicarCurva, barrido, reverb, eco, biquad, cinta, vinilo, lluvia, comprimir, pico, ganancia, sumar, fundidos };
