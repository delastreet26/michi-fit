// Acordes: grado diatónico (número) o símbolo romano con calidad.
//
//   0, 3, 6 ...        acorde diatónico de la escala de la canción (como antes)
//   'i9' 'IV13'        romano: MAYÚSCULA = tercera mayor, minúscula = menor
//   'bVImaj7' '#iv°'   b/# alteran la raíz respecto a la escala mayor de la tónica
//   'V7sus4' 'ii7b5' 'Iadd9' 'vi6' 'I69' 'iiø' 'vii°7'
//   'IVmaj7/V'         barra: nota del bajo (otro romano, sin calidad)
//
// Devuelve { raiz, t, bajo }: raiz = semitonos sobre la tónica (0..11),
// t = [fundamental, 3ª, 5ª, 7ª, 9ª, extensión] en semitonos sobre la raíz,
// bajo = semitonos sobre la tónica de la nota más grave.
// Las capas piden notas por su función (0 = fundamental, 1 = 3ª, 2 = 5ª, 3 = 7ª, 4 = 9ª, 5 = 11ª/13ª),
// así el mismo arreglo funciona con acordes diatónicos y con acordes prestados.
'use strict';

const ROMANO = { I: 0, II: 2, III: 4, IV: 5, V: 7, VI: 9, VII: 11 };
const RE = /^([b#]?)(VII|VI|V|IV|III|II|I|vii|vi|v|iv|iii|ii|i)(.*)$/;
const mod12 = x => ((x % 12) + 12) % 12;

function raizRomana(s) {
  const m = s.match(RE); if (!m) throw new Error('acorde ilegible: ' + s);
  return { raiz: mod12(ROMANO[m[2].toUpperCase()] + (m[1] === 'b' ? -1 : m[1] === '#' ? 1 : 0)), mayor: m[2] === m[2].toUpperCase(), num: m[2].toUpperCase(), resto: m[3] };
}

// 7ª y 9ª que da la escala, si la raíz pertenece a ella y la tercera coincide
function diatonicas(raiz, tercera, escala) {
  const d = escala.indexOf(raiz); if (d < 0) return null;
  const sc = k => mod12(escala[(d + k) % 7] - raiz);
  if (sc(2) !== tercera) return null;
  return { quinta: sc(4), septima: sc(6), novena: sc(1) + 12 };
}

function acorde(sim, escala) {
  if (typeof sim === 'number') {
    const n = Math.floor(sim / 7), d = ((sim % 7) + 7) % 7;
    const raiz = mod12(escala[d] + 12 * n);
    // 1ª 3ª 5ª 7ª 9ª 11ª apiladas por terceras dentro de la escala
    const t = [0, 2, 4, 6, 8, 10].map(k => escala[(d + k) % 7] + 12 * Math.floor((d + k) / 7) - escala[d]);
    return { raiz, t, bajo: raiz, sim: String(sim) };
  }
  const [cuerpo, barra] = sim.split('/');
  const R = raizRomana(cuerpo);
  let q = R.resto;
  let tercera = R.mayor ? 4 : 3, quinta = 7, septima = null, novena = null, ext = null;
  if (/^(ø|m7b5|7b5)/.test(q) && !R.mayor) { tercera = 3; quinta = 6; septima = 10; q = q.replace(/^(ø|m7b5|7b5)/, ''); }
  else if (/^(°|o|dim)/.test(q)) {
    tercera = 3; quinta = 6; q = q.replace(/^(°|o|dim)/, '');
    if (/^7/.test(q)) { septima = 9; q = q.slice(1); }
  }
  if (/^\+/.test(q)) { quinta = 8; q = q.slice(1); }
  const mj = /^maj/.test(q); if (mj) q = q.slice(3);
  const num = (q.match(/^(69|13|11|9|7|6)/) || [])[1]; if (num) q = q.slice(num.length);
  if (num === '6') septima = 9;
  else if (num === '69') { septima = 9; novena = 14; }
  else if (num) {
    septima = mj ? 11 : 10;
    if (num !== '7') novena = 14;
    if (num === '11') ext = 17;
    if (num === '13') ext = 21;
  }
  // modificadores en cualquier orden
  for (const mo of q.match(/sus2|sus4|sus|add9|add11|b9|#9|#11|b13|b5/g) || []) {
    if (mo === 'sus2') tercera = 2;
    else if (mo === 'sus4' || mo === 'sus') tercera = 5;
    else if (mo === 'add9') novena = 14;
    else if (mo === 'add11') ext = 17;
    else if (mo === 'b9') novena = 13;
    else if (mo === '#9') novena = 15;
    else if (mo === '#11') ext = 18;
    else if (mo === 'b13') ext = 20;
    else if (mo === 'b5') quinta = 6;
  }
  // lo que el símbolo no dice lo pone la escala (o un valor de jazz razonable)
  const D = diatonicas(R.raiz, tercera, escala);
  if (septima == null) septima = D && D.quinta === quinta ? D.septima : tercera === 4 ? (R.num === 'V' ? 10 : 11) : 10;
  if (novena == null) novena = D && D.quinta === quinta ? D.novena : 14;
  const t = [0, tercera, quinta, septima, novena, ext];
  if (ext == null) t[5] = tercera === 3 ? 17 : 21;
  const bajo = barra ? (/^\d+$/.test(barra) ? mod12(R.raiz + t[+barra === 3 ? 1 : +barra === 5 ? 2 : +barra === 7 ? 3 : 0]) : raizRomana(barra).raiz) : R.raiz;
  return { raiz: R.raiz, t, bajo, sim, conExt: ext != null };
}

// nota k-ésima del acorde (semitonos sobre la tónica); k ≥ 6 sube de octava
function tono(A, k) { const o = Math.floor(k / 6); return A.raiz + A.t[k % 6] + 12 * o; }

module.exports = { acorde, tono };
