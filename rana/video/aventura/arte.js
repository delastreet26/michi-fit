// Núcleo de arte pixel para «Pip's Great Adventure»: lienzo de 384×216 (×5 = 1080p) y sprites con sombreado automático.
// Los personajes y el atrezzo se construyen con elipses/rectángulos/triángulos; cada forma lleva una RAMPA de 5 tonos
// (contorno, sombra, base, luz, brillo). La luz viene de arriba a la izquierda: las elipses se sombrean como esferas,
// los planos resaltan arriba/izquierda y se oscurecen abajo/derecha, y alrededor de todo se dibuja un contorno del
// color más oscuro de la forma vecina. Es el truco de los juegos de 16 bits: pocos colores, mucho volumen.
'use strict';
const R = require('../escena');
const { texto, anchoTexto } = R;
const W = 384, H = 216;

const cacheRgb = {};
const rgb = c => {
  if (Array.isArray(c)) return c;
  if (cacheRgb[c]) return cacheRgb[c];
  const n = parseInt(c.slice(1), 16);
  return (cacheRgb[c] = [(n >> 16) & 255, (n >> 8) & 255, n & 255]);
};
const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
const hex = c => '#' + c.map(v => Math.max(0, Math.min(255, v)).toString(16).padStart(2, '0')).join('');
const mezclaCol = (a, b, t) => hex(mix(rgb(a), rgb(b), t));

class Lienzo {
  constructor() { this.px = new Uint8ClampedArray(W * H * 4); }
  P(x, y, w, h, c, a = 1) {
    x = Math.round(x); y = Math.round(y); w = Math.round(w); h = Math.round(h);
    const x0 = Math.max(0, x), y0 = Math.max(0, y), x1 = Math.min(W, x + w), y1 = Math.min(H, y + h);
    if (x1 <= x0 || y1 <= y0) return;
    const [r, g, b] = rgb(c), px = this.px;
    for (let j = y0; j < y1; j++) for (let i = x0; i < x1; i++) {
      const k = (j * W + i) * 4;
      if (a >= 1) { px[k] = r; px[k + 1] = g; px[k + 2] = b; }
      else { px[k] += (r - px[k]) * a; px[k + 1] += (g - px[k + 1]) * a; px[k + 2] += (b - px[k + 2]) * a; }
      px[k + 3] = 255;
    }
  }
  linea(x0, y0, x1, y1, c, a = 1) {
    const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
    for (let i = 0; i <= n; i++) this.P(x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n, 1, 1, c, a);
  }
  elipse(cx, cy, rx, ry, c, a = 1) {
    for (let y = Math.floor(-ry); y <= Math.ceil(ry); y++) {
      const f = 1 - (y * y) / (ry * ry); if (f < 0) continue;
      const w = Math.round(rx * Math.sqrt(f)); this.P(cx - w, cy + y, w * 2 + 1, 1, c, a);
    }
  }
  disco(cx, cy, r, c, a = 1) { this.elipse(cx, cy, r, r, c, a); }
  // resplandor: anillos concéntricos muy suaves (luces, fogatas, sol)
  brillo(cx, cy, r, c, fuerza = .5) { const n = 7; for (let k = n; k >= 1; k--) this.elipse(cx, cy, r * k / n, r * k / n * .85, c, fuerza / n * 1.4); }
  copiar(o) { this.px.set(o.px); }
  // pasa lo que haya en `otro` por una máscara de tramado hacia este lienzo (fundidos «de píxel»)
  mezclar(otro, f, BAYER) { for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (f > BAYER[(y % 4) * 4 + (x % 4)]) { const k = (y * W + x) * 4; this.px[k] = otro.px[k]; this.px[k + 1] = otro.px[k + 1]; this.px[k + 2] = otro.px[k + 2]; } }
}

// ── rampas de color ───────────────────────────────────────────────────────────────────
const RAMPAS = {};
function rampa(c) {
  if (RAMPAS[c]) return RAMPAS[c];
  const b = rgb(c);
  // sombras hacia el violeta, luces hacia el crema: la paleta se ve «pintada» y no plana
  return (RAMPAS[c] = [mix(b, [22, 10, 40], .74), mix(b, [46, 26, 92], .40), b, mix(b, [255, 242, 205], .34), mix(b, [255, 255, 255], .74)]);
}

// ── sprite con sombreado ─────────────────────────────────────────────────────────────────
class Spr {
  constructor(w = 96, h = 112, ox = 48, oy = 100) {
    w = Math.ceil(w); h = Math.ceil(h); ox = Math.round(ox); oy = Math.round(oy);
    this.w = w; this.h = h; this.ox = ox; this.oy = oy;
    this.rp = new Int16Array(w * h).fill(-1); this.tn = new Uint8Array(w * h); this.pl = new Uint8Array(w * h);
    this.lit = new Map(); this.pal = []; this.ix = {};
  }
  id(col) { if (this.ix[col] == null) { this.ix[col] = this.pal.length; this.pal.push(rampa(col)); } return this.ix[col]; }
  _s(x, y, r, t, pl) { x = Math.round(x + this.ox); y = Math.round(y + this.oy); if (x < 0 || y < 0 || x >= this.w || y >= this.h) return; const k = y * this.w + x; this.rp[k] = r; this.tn[k] = t; this.pl[k] = pl; this.lit.delete(k); }
  // elipse con sombreado esférico. o.luz = [lx, ly] (por defecto arriba-izquierda); o.brillo = true pone un punto de luz fuerte
  elip(cx, cy, rx, ry, col, o = {}) {
    const r = this.id(col), lx = o.luz ? o.luz[0] : -.55, ly = o.luz ? o.luz[1] : -.8, n = Math.hypot(lx, ly);
    for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) {
      const nx = (x - cx) / rx, ny = (y - cy) / ry, d = nx * nx + ny * ny; if (d > 1) continue;
      const l = (nx * lx + ny * ly) / n;
      let t = 2; if (l > .45) t = 3; if (l > .88 && o.brillo) t = 4; if (l < -.28 || d > .86 && l < .1) t = 1;
      if (o.plano) t = 2;
      this._s(x, y, r, t, o.plano ? 1 : 0);
    }
  }
  rect(x, y, w, h, col, o = {}) { const r = this.id(col); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this._s(x + i, y + j, r, o.tono || 2, 1); }
  tri(x1, y1, x2, y2, x3, y3, col) {
    const r = this.id(col), x0 = Math.floor(Math.min(x1, x2, x3)), x9 = Math.ceil(Math.max(x1, x2, x3)), y0 = Math.floor(Math.min(y1, y2, y3)), y9 = Math.ceil(Math.max(y1, y2, y3));
    const area = (x2 - x1) * (y3 - y1) - (x3 - x1) * (y2 - y1) || 1;
    for (let y = y0; y <= y9; y++) for (let x = x0; x <= x9; x++) {
      const a = ((x2 - x) * (y3 - y) - (x3 - x) * (y2 - y)) / area, b = ((x3 - x) * (y1 - y) - (x1 - x) * (y3 - y)) / area, c = 1 - a - b;
      if (a >= -.02 && b >= -.02 && c >= -.02) this._s(x, y, r, 2, 1);
    }
  }
  lin(x0, y0, x1, y1, col, g = 1) {
    const r = this.id(col), n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
    for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n, y = y0 + (y1 - y0) * i / n; for (let j = 0; j < g; j++) for (let k = 0; k < g; k++) this._s(x + j, y + k, r, 2, 1); }
  }
  // detalle literal (ojos, boca, brillos): se pinta al final, sin sombreado ni contorno
  det(x, y, w, h, col, a = 1) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const px = Math.round(x + i + this.ox), py = Math.round(y + j + this.oy); if (px >= 0 && py >= 0 && px < this.w && py < this.h && this.rp[py * this.w + px] >= 0) this.lit.set(py * this.w + px, [rgb(col), a]); } }
  // calcula el color final de cada píxel: planos con luz/sombra en los bordes + contorno
  _color() {
    const { w, h, rp, tn, pl } = this, out = new Uint8ClampedArray(w * h * 4);
    const dif = (k, k2) => rp[k2] !== rp[k];
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const k = y * w + x, o = k * 4, r = rp[k];
      if (r >= 0) {
        let t = tn[k];
        if (pl[k] && t === 2) {
          const arr = y > 0 && dif(k, k - w), izq = x > 0 && dif(k, k - 1), aba = y < h - 1 && dif(k, k + w), der = x < w - 1 && dif(k, k + 1);
          if (arr || izq) t = 3; else if (aba || der) t = 1;
        }
        let c = this.pal[r][t];
        const li = this.lit.get(k); if (li) c = li[1] >= 1 ? li[0] : mix(c, li[0], li[1]);
        out[o] = c[0]; out[o + 1] = c[1]; out[o + 2] = c[2]; out[o + 3] = 255;
      } else {
        // contorno: vecino relleno (abajo manda sobre arriba para que el suelo «asiente» la figura)
        let v = -1;
        if (y < h - 1 && rp[k + w] >= 0) v = rp[k + w]; else if (x > 0 && rp[k - 1] >= 0) v = rp[k - 1]; else if (x < w - 1 && rp[k + 1] >= 0) v = rp[k + 1]; else if (y > 0 && rp[k - w] >= 0) v = rp[k - w];
        if (v >= 0) { const c = this.pal[v][0]; out[o] = c[0]; out[o + 1] = c[1]; out[o + 2] = c[2]; out[o + 3] = 255; }
      }
    }
    return out;
  }
  // volcado al lienzo: (x, y) = posición de los pies; tinte = [r,g,b,fuerza] para teñir con luz ambiente
  dibujar(L, x, y, o = {}) {
    const out = this._color(), { w, h } = this, flip = o.flip, tn = o.tinte, al = o.alfa == null ? 1 : o.alfa;
    const bx = Math.round(x) - this.ox, by = Math.round(y) - this.oy, px = L.px;
    const X0 = Math.round(x);
    for (let j = 0; j < h; j++) {
      const yy = by + j; if (yy < 0 || yy >= H) continue;
      for (let sx = 0; sx < w; sx++) {
        const so = (j * w + sx) * 4; if (!out[so + 3]) continue;
        const xf = flip ? X0 + this.ox - sx : bx + sx;
        if (xf < 0 || xf >= W) continue;
        const d = (yy * W + xf) * 4;
        let r = out[so], g = out[so + 1], b = out[so + 2];
        if (tn) { r += (tn[0] - r) * tn[3]; g += (tn[1] - g) * tn[3]; b += (tn[2] - b) * tn[3]; }
        if (al >= 1) { px[d] = r; px[d + 1] = g; px[d + 2] = b; } else { px[d] += (r - px[d]) * al; px[d + 1] += (g - px[d + 1]) * al; px[d + 2] += (b - px[d + 2]) * al; }
        px[d + 3] = 255;
      }
    }
  }
}

// ── animación ────────────────────────────────────────────────────────────────────────
const kf = (t, pts) => {
  if (t <= pts[0][0]) return pts[0][1];
  for (let k = 1; k < pts.length; k++) if (t <= pts[k][0]) { const [t0, v0] = pts[k - 1], [t1, v1] = pts[k]; return v0 + (v1 - v0) * (t - t0) / (t1 - t0 || 1); }
  return pts[pts.length - 1][1];
};
const esc = (t, pts) => { let v = pts[0][1]; for (const [tt, vv] of pts) if (t >= tt) v = vv; return v; };
const azar = s => () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(v => (v + .5) / 16);

// cielo en degradado con tramado de Bayer (el aspecto de las paletas limitadas de 16 bits)
function cielo(L, cols, y0, y1) {
  const n = cols.length - 1;
  for (let y = y0; y < y1; y++) {
    const f = (y - y0) / (y1 - y0) * n, i = Math.min(n - 1, Math.floor(f)), g = f - i;
    for (let x = 0; x < W; x++) L.P(x, y, 1, 1, g > BAYER[(y % 4) * 4 + (x % 4)] ? cols[i + 1] : cols[i]);
  }
}

// ── posproceso global: viñeta y color ──────────────────────────────────────────────────────
function vineta(L, fuerza = .3) {
  const px = L.px, cx = W / 2, cy = H / 2;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const dx = (x - cx) / cx, dy = (y - cy) / cy, d = Math.max(0, dx * dx * .8 + dy * dy * .9 - .35), f = 1 - Math.min(.5, d * fuerza);
    const k = (y * W + x) * 4; px[k] *= f; px[k + 1] *= f; px[k + 2] *= f;
  }
}
function tintar(L, col, a) { const [r, g, b] = rgb(col), px = L.px; for (let k = 0; k < px.length; k += 4) { px[k] += (r - px[k]) * a; px[k + 1] += (g - px[k + 1]) * a; px[k + 2] += (b - px[k + 2]) * a; } }

module.exports = { W, H, Lienzo, Spr, rgb, mix, hex, mezclaCol, rampa, kf, esc, azar, BAYER, cielo, vineta, tintar, texto, anchoTexto };
