#!/usr/bin/env node
// Renderiza canciones a WAV y MP3 sin abrir el juego.
//
//   node render.js muestra amanecer,nocturno dia,noche,lofi   → salida/muestras/
//   node render.js pista   amanecer dia                        → salida/pistas/
//   node render.js pista   todas todas
//
// Cadena: eventos → sintetizador → (eco, reverb) → filtro maestro → cinta/vinilo/lluvia
//         → compresión suave → fundidos → WAV flotante → ffmpeg loudnorm (−14 LUFS, −1.5 dBTP)
//         → WAV 16 bits + MP3 VBR.
'use strict';
const fs = require('fs');
const path = require('path');
const { execFileSync, spawnSync } = require('child_process');
const { SR, Bus, INST, nota, golpe, azar } = require('./motor/sinte');
const FX = require('./motor/efectos');
const { construir } = require('./motor/secuencia');
const { CANCIONES } = require('./canciones');
const { VARIANTES } = require('./variantes');

const LUFS = -14, TP = -1.5;

function mezclar(c, variante, opciones = {}) {
  const { eventos, fin, mezcla, bpm, marcas, paradas } = construir(c, variante, opciones);
  const cola = opciones.cola != null ? opciones.cola : 5.5;
  const n = Math.ceil((fin + cola) * SR);
  // buses por grupo: el sidechain y el chorus solo afectan a la armonía y al bajo
  const seco = new Bus(n), arm = new Bus(n), baj = new Bus(n), bat = new Bus(n), envRev = new Bus(n), envEco = new Bus(n);
  const BUS = { arm, bajo: baj, bat };
  const rnd = azar(1234);
  const bombos = [];
  for (const e of eventos) {
    const dest = [[BUS[e.g] || seco, 1]];
    if (e.rev) dest.push([envRev, e.rev * mezcla.rev]);
    // los instrumentos pulsados (piano, guitarra, koto) mandan menos al eco: cada repetición se oye como una nota
    if (e.eco) { const I = INST[e.inst]; dest.push([envEco, e.eco * mezcla.eco * (I && I.eco != null ? I.eco : 1)]); }
    if (e.drum) { golpe(dest, e, rnd); if (e.drum === 'K' || e.drum === 'k') bombos.push([e.t, Math.min(1, e.vel / .6)]); }
    else nota(dest, e, rnd);
  }
  if (mezcla.chorus) FX.chorus(arm, { mezcla: mezcla.chorus });
  if (mezcla.duck) {
    const curva = FX.curvaDuck(n, bombos, { prof: mezcla.duck, suelta: mezcla.duckSuelta || .22 });
    FX.aplicarCurva(arm, curva, 1); FX.aplicarCurva(baj, curva, .7);
  }
  // batería polvorienta: sin agudos de más y un poco de saturación
  if (mezcla.lpBat) FX.biquad(bat, 'lp', mezcla.lpBat);
  FX.sumar(seco, arm); FX.sumar(seco, baj); FX.sumar(seco, bat);
  // eco a una negra (en 6/8, a negra con puntillo): cae siempre en parte fuerte, donde no hay swing,
  // así las repeticiones van a tempo. Realimentación contenida para que no se cuele en los silencios.
  const paso = (c.compas === '6/8' ? 60 / bpm / 3 : 60 / bpm / 2);
  const ecoOut = FX.eco(envEco, { tiempo: paso * (c.compas === '6/8' ? 3 : 2), fb: Math.min(.22, mezcla.ecoFb || .3) });
  FX.sumar(seco, ecoOut, 1);
  FX.sumar(envRev, ecoOut, .5);
  const rev = FX.reverb(envRev, { sala: mezcla.sala || .8, amort: mezcla.amort || .45 });
  FX.sumar(seco, rev, 1);
  const m = seco;
  FX.biquad(m, 'hp', 32);
  FX.biquad(m, 'lp', mezcla.lp || 9000);
  // la intro empieza como oída a través de una pared y se abre
  const fIntro = marcas.find(x => x.seccion !== 'intro');
  if (mezcla.abrir && marcas[0].seccion === 'intro' && fIntro) FX.barrido(m, marcas[0].t, fIntro.t, mezcla.abrir, 16000);
  // efectitos: «shhh» al revés antes de cada sección y parada de cinta donde la forma lo pida
  if (mezcla.barridos) {
    const pulso = 60 / bpm, nivelB = mezcla.barridos * (FX.pico(m) || 1) * .12;
    marcas.slice(1).forEach((mk, k) => { if (mk.seccion !== 'fin') FX.barridoInverso(m, mk.t, pulso * 2, nivelB, 31 + k); });
  }
  for (const tp of paradas || []) FX.paradaCinta(m, tp, .9);
  if (mezcla.cinta) FX.cinta(m);
  // nivel de trabajo y compresión suave
  // (opciones.crudo: sin normalizar ni comprimir, para medir el equilibrio entre capas)
  if (!opciones.crudo) { FX.ganancia(m, .5 / (FX.pico(m) || 1)); FX.comprimir(m, { umbral: -16, ratio: 2 }); }
  const rms = Math.sqrt(m.L.reduce((a, x) => a + x * x, 0) / n);
  if (mezcla.vinilo) { const v = FX.vinilo(n); FX.sumar(m, v, mezcla.vinilo * rms / .0045 * .05); }
  if (mezcla.lluvia) { const ll = FX.lluvia(n); const r2 = Math.sqrt(ll.L.reduce((a, x) => a + x * x, 0) / n) || 1; FX.sumar(m, ll, rms * .3 / r2 * mezcla.lluvia); }
  FX.fundidos(m, opciones.fundidoEntrada || .8, 3.5, n / SR);
  return { bus: m, duracion: n / SR, marcas, bpm };
}

function escribirWav(archivo, bus) {
  const n = bus.n, buf = Buffer.alloc(44 + n * 8);
  buf.write('RIFF', 0); buf.writeUInt32LE(36 + n * 8, 4); buf.write('WAVE', 8);
  buf.write('fmt ', 12); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(3, 20); buf.writeUInt16LE(2, 22);
  buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 8, 28); buf.writeUInt16LE(8, 32); buf.writeUInt16LE(32, 34);
  buf.write('data', 36); buf.writeUInt32LE(n * 8, 40);
  for (let k = 0; k < n; k++) { buf.writeFloatLE(bus.L[k], 44 + k * 8); buf.writeFloatLE(bus.R[k], 48 + k * 8); }
  fs.writeFileSync(archivo, buf);
}

// normaliza a −14 LUFS con loudnorm en dos pasadas (modo lineal: no altera la dinámica)
function masterizar(crudo, wav, mp3, etiquetas = {}) {
  // primera pasada: medir (loudnorm escribe el JSON en stderr)
  const err = spawnSync('ffmpeg', ['-hide_banner', '-nostats', '-i', crudo, '-af',
    `loudnorm=I=${LUFS}:TP=${TP}:LRA=11:print_format=json`, '-f', 'null', '-'], { encoding: 'utf8' }).stderr;
  const j = JSON.parse(err.slice(err.lastIndexOf('{'), err.lastIndexOf('}') + 1));
  const af = `loudnorm=I=${LUFS}:TP=${TP}:LRA=11:measured_I=${j.input_i}:measured_TP=${j.input_tp}:` +
    `measured_LRA=${j.input_lra}:measured_thresh=${j.input_thresh}:offset=${j.target_offset}:linear=true,aresample=${SR}`;
  execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-i', crudo, '-af', af, '-c:a', 'pcm_s16le', wav]);
  const meta = Object.entries(etiquetas).flatMap(([k, v]) => ['-metadata', `${k}=${v}`]);
  execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-i', wav, '-c:a', 'libmp3lame', '-q:a', '2', ...meta, mp3]);
  return { lufsEntrada: +j.input_i };
}

function medir(archivo) {
  const err = spawnSync('ffmpeg', ['-hide_banner', '-nostats', '-i', archivo, '-af',
    'loudnorm=print_format=json', '-f', 'null', '-'], { encoding: 'utf8' }).stderr;
  const j = JSON.parse(err.slice(err.lastIndexOf('{'), err.lastIndexOf('}') + 1));
  return { lufs: +j.input_i, tp: +j.input_tp };
}

function renderizar(id, variante, modo) {
  const c = CANCIONES[id];
  if (!c) throw new Error('canción desconocida: ' + id);
  const dir = path.join(__dirname, 'salida', modo === 'muestra' ? 'muestras' : 'pistas');
  fs.mkdirSync(dir, { recursive: true });
  const base = path.join(dir, id);
  const t0 = Date.now();
  const opciones = modo === 'muestra' ? { forma: c.muestra } : {};
  const { bus, duracion, marcas, bpm } = mezclar(c, variante, opciones);
  const crudo = base + '.crudo.wav';
  escribirWav(crudo, bus);
  const V = VARIANTES[variante];
  masterizar(crudo, base + '.wav', base + '.mp3', {
    title: `${c.titulo} (${V.nombre})`, artist: 'Ribbit Radio', album: 'Ribbit Radio' });
  fs.unlinkSync(crudo);
  const m = medir(base + '.mp3');
  const info = { id, variante, titulo: c.titulo, duracion: +duracion.toFixed(2), bpm, lufs: m.lufs, tp: m.tp, marcas };
  fs.writeFileSync(base + '.json', JSON.stringify(info, null, 1));
  console.log(`✓ ${id}-${variante}: ${duracion.toFixed(1)} s · ${bpm} bpm · ${m.lufs} LUFS · pico ${m.tp} dBTP · ${((Date.now() - t0) / 1000).toFixed(1)} s`);
  return info;
}

if (require.main === module) {
  // node render.js pista primerPez,charcaNeon        (variante propia de cada canción)
  // node render.js pista primerPez neon              (forzar variante)
  const [modo = 'pista', ids = 'todas', vars] = process.argv.slice(2);
  const lista = ids === 'todas' ? Object.keys(CANCIONES) : ids.split(',');
  for (const id of lista) for (const v of (vars ? vars.split(',') : [CANCIONES[id].variante])) renderizar(id, v, modo);
}

module.exports = { mezclar, escribirWav, masterizar, renderizar, medir };
