// Compositor de jazz por reglas. Dada una progresión de acordes, escribe frases «tiempo:nota:duración» como un improvisador:
//  · tiempos fuertes y notas largas = notas del acorde (3.ª y 7.ª primero), siempre la más cercana a la anterior
//  · corcheas flojas = notas de la escala, a pasos, con vecinas cromáticas ocasionales
//  · la última nota del compás aproxima por semitono a la nota objetivo del compás siguiente
//  · contorno por sección (sube a un punto alto hacia el compás 5–6 y vuelve) y silencios según la densidad
//  · el gancho de la casa (grados 2 4 3 1 2) abre las secciones «tema»
// Todo es determinista a partir de la semilla: el mismo número da siempre la misma música.
'use strict';
const { acorde } = require('./motor/acordes');
const { ESCALAS } = require('./motor/secuencia');

const NOMBRES = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];
const nom = m => NOMBRES[((m % 12) + 12) % 12] + (Math.floor(m / 12) - 1);
function azar(semilla) { let a = semilla >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };

// plantillas rítmicas de un compás: [tiempo, duración]
const PLANTILLAS = {
  calma: [
    [[1, 1.5], [2.5, .5], [3, 2]], [[1, 2], [3, 1], [4, 1]], [[2, 1], [3, .5], [3.5, .5], [4, 1]],
    [[1.5, .5], [2, 1.5], [3.5, .5], [4, 1]], [[1, 1], [2, 1], [3, 2]], [[3, 1], [4, 1]],
  ],
  media: [
    [[1.5, .5], [2, 1], [3, .5], [3.5, .5], [4, 1]], [[1, 1.5], [2.5, .5], [3, 1], [4, .5], [4.5, .5]],
    [[1, 1], [2, .5], [2.5, .5], [3, 1.5], [4.5, .5]], [[1, .5], [1.5, .5], [2, 1], [3, 1.5], [4.5, .5]],
    [[1, 1.5], [2.5, .5], [3, .5], [3.5, .5], [4, 1]], [[2, .5], [2.5, .5], [3, 1], [4, .5], [4.5, .5]],
  ],
  viva: [
    [[1, .5], [1.5, .5], [2, .5], [2.5, .5], [3, 1], [4, .5], [4.5, .5]], [[1, .5], [1.5, .5], [2, .5], [2.5, .5], [3, .5], [3.5, .5], [4, 1]],
    [[1.5, .5], [2, .5], [2.5, .5], [3, 1.5], [4, .5], [4.5, .5]], [[1, 1], [2, .5], [2.5, .5], [3, .5], [3.5, .5], [4, .5], [4.5, .5]],
    [[1, .5], [1.5, .5], [2, 1], [3, .5], [3.5, .5], [4, .5], [4.5, .5]],
  ],
};
const CONTORNOS = {
  tema: [.35, .5, .38, .55, .55, .68, .55, .4],
  estribillo: [.6, .7, .64, .74, .62, .78, .86, .62],
  solo: [.45, .55, .5, .7, .78, .9, .72, .5],
};

function frases({ tonica, escala, acordes, semilla, rol = 'tema', densidad = 'media', lo = 64, hi = 84, gancho = false }) {
  const r = azar(semilla), sc = ESCALAS[escala];
  const pcsEscala = sc.map(x => (tonica + x) % 12);
  const A = acordes.map(a => acorde(a, sc));
  const base = A.map(c => ({
    raiz: (tonica + c.raiz) % 12,
    tonos: [0, 1, 2, 3, 4].map(k => (tonica + c.raiz + c.t[k]) % 12),
    guia: [1, 3].map(k => (tonica + c.raiz + c.t[k]) % 12),
    ext: (tonica + c.raiz + c.t[5]) % 12,
  }));
  const cerca = (pcs, ref, fuera) => {      // la altura de esos pitch classes más cercana a ref dentro del rango
    let mejor = null;
    for (let m = lo; m <= hi; m++) if (pcs.includes(m % 12) && m !== fuera && (mejor === null || Math.abs(m - ref) < Math.abs(mejor - ref) - (r() < .25 ? 1 : 0))) mejor = m;
    return mejor != null ? mejor : ref;
  };
  const cont = CONTORNOS[rol] || CONTORNOS.tema;
  const alturaObj = i => lo + Math.round((cont[i % 8] + (r() - .5) * .1) * (hi - lo));
  // nota objetivo de cada compás: 3.ª o 7.ª del acorde cerca de la altura del contorno
  const obj = base.map((b, i) => cerca(b.guia.concat(r() < .35 ? [b.tonos[2], b.tonos[4]] : []), alturaObj(i)));
  const mid = Math.round((lo + hi) / 2);
  const salida = [];
  let prev = obj[0];
  for (let i = 0; i < acordes.length; i++) {
    // gancho de la casa en los compases 1 y 3 de las secciones «tema»
    if (gancho && (i === 0 || i === 2)) {
      const grados = [2, 4, 3, 1, 2], ritmo = [[1.5, .5], [2, 1], [3, .5], [3.5, .5], [4, 1]];
      const mp = d => { let m = tonica + 12 * Math.floor((mid - tonica) / 12) + sc[((d % 7) + 7) % 7] + 12 * Math.floor(d / 7); while (m < mid - 6) m += 12; while (m > mid + 6) m -= 12; return m; };
      const ns = ritmo.map(([p, d], k) => `${p}:${nom(mp(grados[k]))}:${d}`);
      if (i === 2) ns[4] = `4:${nom(mp(2))}:.5 4.5:${nom(mp(4))}:.5`;
      prev = mp(i === 2 ? 4 : 2);
      salida.push(ns.join(' ')); continue;
    }
    // plantilla según densidad (la calma baja una marcha, el pico de contorno sube una)
    const nivel = densidad === 'calma' ? 0 : densidad === 'viva' ? 2 : 1;
    const marcha = Math.max(0, Math.min(2, nivel + (cont[i % 8] > .8 ? 1 : cont[i % 8] < .45 ? -1 : 0)));
    const lista = PLANTILLAS[['calma', 'media', 'viva'][marcha]];
    const pl = lista[Math.floor(r() * lista.length)];
    const sig = obj[(i + 1) % obj.length];
    const notas = [];
    let ref = prev;
    pl.forEach(([p, d], k) => {
      const ultima = k === pl.length - 1;
      let m;
      if (k === 0) m = obj[i];
      else if (ultima && p >= 3.5 && d <= .5) m = sig + (ref > sig ? 1 : -1) * (r() < .8 ? 1 : 2);   // aproximación cromática al compás siguiente
      else if (Number.isInteger(p) || d >= 1.5) m = cerca(base[i].tonos.concat([base[i].ext]), ref + Math.round((sig - ref) * .2) + Math.round((r() - .5) * 3), ref);   // tiempo fuerte o nota larga: del acorde
      else {                                                                                // corchea floja: paso de escala hacia el objetivo
        const dir = Math.sign(sig - ref) || (r() < .5 ? 1 : -1);
        const sube = r() < .65 ? dir : -dir;
        m = cerca(pcsEscala.concat(base[i].tonos), ref + sube * (1 + Math.floor(r() * 2)), ref);
        if (r() < .14) m = ref + sube;                                                      // vecina cromática
      }
      m = Math.max(lo - 2, Math.min(hi + 1, m));
      notas.push(`${p}:${nom(m)}:${d}`); ref = m;
    });
    prev = ref;
    salida.push(notas.join(' '));
  }
  return salida;
}
module.exports = { frases, nom };
