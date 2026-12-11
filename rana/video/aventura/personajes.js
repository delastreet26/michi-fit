// Personajes de «Pip's Great Adventure» (pixel art de 16 bits con sombreado automático).
// Todos se dibujan con los pies en (x, y) y miran a la derecha; `flip` los voltea.
'use strict';
const { Spr, azar } = require('./arte');

const mk = () => new Spr(112, 120, 56, 108);
const ajustes = { sombra: true };
const sombraSuelo = (L, x, y, w) => { if (!ajustes.sombra) return; for (let k = 0; k < 3; k++) L.elipse(x, y - 1, w * (1 - k * .18), 3 - k * .6, '#0a0618', .09); };

// o: { pose, flip, t, mochila, sombrero, caña, linea:[dx,dy], tinte, mira }
function pip(L, x, y, o = {}) {
  const { pose = 'idle', flip = 0, t = 0, mochila = 0, sombrero = 1, caña = 1, linea = null, mira = 0 } = o;
  const camina = pose === 'walk', dormida = pose === 'sleep', sentada = pose === 'sit' || dormida;
  const salto = pose === 'cheer' ? -Math.abs(Math.sin(t * 7)) * 9 : pose === 'shock' ? -7 : pose === 'hit' ? -Math.abs(Math.sin(t * 11)) * 4 : camina ? -Math.abs(Math.sin(t * 9)) * 3 : 0;
  const resp = Math.sin(t * 2.2) * .8, agacha = sentada ? 6 : 0, estira = pose === 'shock' ? 3 : 0;
  sombraSuelo(L, x, y, 15);
  const S = mk(), VERDE = '#5fb84a', CREMA = '#b8e07a', PAJA = '#e6c27a';
  const by = -11 + agacha + salto + resp * .4;                // centro del cuerpo
  if (mochila) { S.elip(-23, by - 1, 7, 10, '#a8743e'); S.det(-25, by - 8, 2, 12, '#6a4228'); S.det(-20, by - 9, 7, 1, '#6a4228'); S.elip(-25, by - 2, 3, 3, '#c89458'); }
  // patas
  const alza = camina ? Math.sin(t * 9) : 0;
  S.rect(-20, -4 - Math.round(Math.max(0, alza) * 4 + salto * .3), 14, 4, VERDE, { tono: 1 }); S.rect(6, -4 - Math.round(Math.max(0, -alza) * 4 + salto * .3), 14, 4, VERDE, { tono: 1 });
  // cuerpo y barriga
  { const bh = 22 + estira; S.rect(-18, by - 11 - estira, 36, bh, VERDE); S.rect(-18, by - 11 - estira, 36, 3, VERDE, { tono: 3 }); S.rect(-18, by + 9, 36, 2, VERDE, { tono: 1 }); S.rect(-10, by - 7, 20, 16 + estira, CREMA); S.rect(-10, by - 7, 20, 2, CREMA, { tono: 3 }); S.rect(-10, by + 7 + estira, 20, 2, CREMA, { tono: 1 }); }
  // brazos
  const alt = pose === 'cheer' ? -12 : pose === 'fish' ? -5 : 0;
  S.rect(-23, by - 5 + (pose === 'cheer' ? alt : 0), 6, 14, VERDE, { tono: 1 }); S.rect(17, by - 5 + alt, 6, 14, VERDE, { tono: 1 });
  // cabeza ancha de rana y ojos saltones
  const hy = by - 17 - estira;
  S.rect(-20, hy - 8, 40, 16, VERDE); S.rect(-20, hy - 8, 40, 2, VERDE, { tono: 3 }); S.rect(-20, hy + 6, 40, 2, VERDE, { tono: 1 });
  S.rect(-16, hy - 16, 12, 8, VERDE); S.rect(4, hy - 16, 12, 8, VERDE); S.rect(-16, hy - 16, 12, 2, VERDE, { tono: 3 }); S.rect(4, hy - 16, 12, 2, VERDE, { tono: 3 });
  for (const ex of [-10, 10]) {
    const ey = hy - 12;
    S.rect(ex - 4, ey - 3, 8, 6, '#f6f2f0', { tono: 2 });
    if (dormida) { S.det(ex - 4, ey - 1, 9, 3, '#3f9a38'); S.det(ex - 4, ey + 1, 9, 1, '#1d3a1a'); }
    else if (pose === 'cheer') { S.det(ex - 3, ey + 1, 2, 1, '#1d1a2e'); S.det(ex - 2, ey, 4, 1, '#1d1a2e'); S.det(ex + 1, ey + 1, 2, 1, '#1d1a2e'); }
    else if (pose === 'sad') { S.det(ex - 4, ey - 2, 9, 2, '#3f9a38'); S.det(ex - 1 + mira, ey, 3, 3, '#1d1a2e'); S.det(ex - 1, ey + 3, 1, 3, '#7fd0ff'); }
    else if ((t % 4.9) < .14) { S.det(ex - 4, ey + 1, 9, 2, '#1d1a2e'); }
    else if (pose === 'shock') { S.det(ex, ey, 2, 2, '#1d1a2e'); }
    else { S.det(ex - 4, ey - 3, 8, 2, '#2f7a2e'); S.det(ex - 1 + mira, ey - 1, 3, 3, '#1d1a2e'); }
  }
  // boca, mofletes
  const my = hy + 3;
  if (pose === 'shock') { S.det(-2, my, 5, 4, '#2a1a22'); S.det(-1, my + 2, 3, 2, '#d8507a'); }
  else if (pose === 'sad') { S.det(-4, my + 1, 9, 1, '#1d3a1a'); S.det(-5, my + 2, 1, 1, '#1d3a1a'); S.det(5, my + 2, 1, 1, '#1d3a1a'); }
  else if (pose === 'eat') { const c = Math.floor(t * 7) % 2; S.det(-4, my - 1, 9, 2 + c * 2, '#2a1a22'); S.det(-2, my + c, 5, 1, '#d8507a'); }
  else if (pose === 'cheer') { S.det(-5, my - 1, 11, 4, '#2a1a22'); S.det(-3, my + 2, 7, 1, '#d8507a'); }
  else { S.det(-8, my, 17, 1, '#1d3a1a'); S.det(-9, my - 1, 1, 1, '#1d3a1a'); S.det(9, my - 1, 1, 1, '#1d3a1a'); }
  S.det(-17, hy, 4, 2, '#ff8f9c', .9); S.det(13, hy, 4, 2, '#ff8f9c', .9);
  // sombrero de paja
  if (sombrero) {
    const ca = pose === 'sad' || dormida ? 2 : 0, sy = hy - 21 + ca;
    for (let k = 0; k < 6; k++) { const w = ((k * 2 + 1) * 2 + 4) * 2; S.rect(-w / 2, sy - 2 * (6 - k), w, 2, PAJA); }
    S.rect(-28, sy, 56, 3, PAJA); S.rect(-28, sy, 56, 1, PAJA, { tono: 3 }); S.rect(-28, sy + 2, 56, 1, PAJA, { tono: 1 });
  }
  // caña
  let punta = null;
  if (caña) {
    if (pose === 'fish') {
      const hx = 22, hyy = by - 3 + alt; S.lin(hx, hyy, hx + 28, hyy - 31, '#8a5a38', 2); S.det(hx + 3, hyy - 4, 3, 3, '#5a3820');
      punta = [hx + 28, hyy - 31];
    } else if (!dormida) { const hx = 22, hyy = by - 2; S.lin(hx, hyy, hx + 7, hyy - 36, '#8a5a38', 2); S.det(hx, hyy - 3, 3, 3, '#5a3820'); }
  }
  S.dibujar(L, x, y, { flip, tinte: o.tinte, alfa: o.alfa });
  if (punta && linea) { const d = flip ? -1 : 1, tx = x + punta[0] * d, ty = y + punta[1], bx = x + linea[0] * d, by2 = y + linea[1]; L.linea(tx, ty, bx, by2, "#f0f0e8", .9); const bo = Math.round(Math.sin(t * 2) * 1); L.P(bx - 1, by2 - 2 + bo, 3, 2, "#e0463a"); L.P(bx - 1, by2 + bo, 3, 2, "#ffffff"); }
}

function mochi(L, x, y, o = {}) {
  const { pose = 'idle', flip = 0, t = 0 } = o;
  const camina = pose === 'walk', salto = pose === 'cheer' ? -Math.abs(Math.sin(t * 7)) * 8 : camina ? -Math.abs(Math.sin(t * 9 + 1)) * 3 : pose === 'shock' ? -6 : 0;
  sombraSuelo(L, x, y, 11);
  const S = mk(), GRIS = '#b7aaa8', ROSA = '#f2a4b4', CREMA = '#ece2dc';
  const by = -11 + salto + (pose === 'sleep' ? 5 : 0), sw = Math.sin(t * 5) * 2;
  // capa roja con vuelo
  S.tri(-5, by - 6, -14 - sw - (camina ? 3 : 0), by + 5, -1, by + 7, '#d04448'); S.tri(-5, by - 6, -1, by + 7, -11 - sw, by + 6, '#b03038');
  // espada enorme a la espalda (o en ataque)
  const atq = pose === 'attack' ? Math.sin(t * 13) : 0;
  S.lin(-4, by - 2, 7 + atq * 12, by - 36 - Math.abs(atq) * 3, '#e6eef8', 3); S.lin(-4, by - 2, 7 + atq * 12, by - 36 - Math.abs(atq) * 3, '#ffffff', 1); S.det(-8, by - 2, 9, 2, '#d8a030'); S.det(-5, by - 1, 3, 4, '#8a5a38');
  const alza = camina ? Math.sin(t * 9 + 1) : 0;
  S.elip(-4, -2.5 - Math.max(0, alza) * 3, 3.6, 2.6, GRIS); S.elip(4, -2.5 - Math.max(0, -alza) * 3, 3.6, 2.6, GRIS);
  S.elip(0, by, 7.5, 8, GRIS, { brillo: 1 }); S.elip(1, by + 1, 4.6, 5.6, CREMA);
  S.elip(-8, by - 1, 2.4, 4.4, GRIS); S.elip(8, by - 1 + (pose === 'cheer' ? -8 : 0), 2.4, 4.4, GRIS);
  const hy = by - 12;
  S.elip(-8, hy - 6, 5.2, 5.2, GRIS); S.elip(8, hy - 6, 5.2, 5.2, GRIS); S.elip(-8, hy - 6, 3.2, 3.2, ROSA); S.elip(8, hy - 6, 3.2, 3.2, ROSA);
  S.elip(0, hy, 10, 8.6, GRIS, { brillo: 1 }); S.elip(6, hy + 2, 5, 3.6, CREMA);
  S.det(10, hy + 1, 3, 3, '#f06888'); S.det(10, hy + 1, 1, 1, '#ffd0d8');
  const dorm = pose === 'sleep';
  for (const ex of [-3, 4]) { if (dorm || (t % 5.3) < .13) S.det(ex - 1, hy - 1, 4, 1, '#2a1a22'); else { S.det(ex, hy - 3, 2, 5, '#2a1a22'); S.det(ex, hy - 3, 1, 1, '#ffffff'); } }
  if (pose === 'shock') S.det(5, hy + 4, 3, 3, '#2a1a22'); else S.det(3, hy + 5, 5, 1, '#6a4048');
  for (const k of [-1, 1]) { S.det(8, hy + 3 + k * 2, 5, 1, '#f4eee8', .8); }
  S.det(-6, hy + 3, 2, 2, '#ff9aa8', .6);
  // casco de queso con agujeros
  S.elip(0, hy - 8, 9.6, 5, '#f0c838', { brillo: 1 }); S.det(-5, hy - 9, 2, 2, '#c89a10'); S.det(2, hy - 10, 3, 2, '#c89a10'); S.det(5, hy - 7, 2, 1, '#c89a10');
  S.dibujar(L, x, y, { flip, tinte: o.tinte, alfa: o.alfa });
}

function bruno(L, x, y, o = {}) {
  const { pose = 'idle', flip = 0, t = 0 } = o;
  const camina = pose === 'walk', salto = pose === 'cheer' ? -Math.abs(Math.sin(t * 6)) * 7 : camina ? -Math.abs(Math.sin(t * 7)) * 3 : 0;
  sombraSuelo(L, x, y, 21);
  const S = new Spr(128, 128, 64, 118), OSO = '#9a6a42', CLARO = '#d8aa78';
  const dorm = pose === 'sleep', resp = Math.sin(t * (dorm ? 1.4 : 2)) * (dorm ? 1.4 : .6), agacha = dorm ? 6 : 0;
  const by = -25 + salto + agacha, alza = camina ? Math.sin(t * 7) : 0;
  S.elip(-10, -4 - Math.max(0, alza) * 4, 7.5, 4, OSO); S.elip(10, -4 - Math.max(0, -alza) * 4, 7.5, 4, OSO);
  S.elip(0, by, 19, 17 + resp * .4, OSO, { brillo: 1 }); S.elip(0, by + 3, 12.4, 12 + resp * .3, CLARO);
  const alt = pose === 'cheer' ? -14 : pose === 'eat' ? -6 : 0;
  S.elip(-21, by + 1 + (pose === 'cheer' ? alt : 0), 5.4, 10, OSO); S.elip(21, by + 1 + alt, 5.4, 10, OSO);
  const hy = by - 22 + agacha * .3;
  S.elip(-12, hy - 9, 5.4, 5.4, OSO); S.elip(12, hy - 9, 5.4, 5.4, OSO); S.elip(-12, hy - 9, 3, 3, CLARO); S.elip(12, hy - 9, 3, 3, CLARO);
  S.elip(0, hy, 15, 12.4, OSO, { brillo: 1 }); S.elip(0, hy + 5, 8.4, 6, CLARO);
  S.det(-2, hy + 1, 5, 3, '#2a1810'); S.det(-1, hy + 1, 2, 1, '#8a6a58');
  for (const ex of [-8, 7]) { if (dorm || (t % 6.1) < .15) S.det(ex - 1, hy - 4, 4, 1, '#2a1810'); else { S.det(ex, hy - 5, 3, 4, '#2a1810'); S.det(ex, hy - 5, 1, 1, '#ffffff'); } }
  if (pose === 'eat') { const c = Math.floor(t * 6) % 2; S.det(-4, hy + 7, 8, 2 + c * 2, '#7a1e22'); S.det(-2, hy + 8 + c, 4, 1, '#e86a7a'); }
  else if (dorm) { S.det(-3, hy + 7, 6, 2, '#7a1e22'); }
  else { S.det(-4, hy + 7, 8, 1, '#4a2a20'); }
  // olla de casco con asa
  S.elip(0, hy - 12, 12.4, 6.6, '#9aa0b4', { brillo: 1 }); S.det(-10, hy - 8, 21, 2, '#6a7084'); S.det(12, hy - 13, 5, 3, '#6a7084'); S.det(-17, hy - 13, 5, 3, '#6a7084');
  if (pose === 'eat') { S.elip(26, by - 8 + Math.sin(t * 6), 7, 5, '#d89a4a', { brillo: 1 }); S.det(23, by - 12, 3, 2, '#fff0c0'); }
  S.dibujar(L, x, y, { flip, tinte: o.tinte, alfa: o.alfa });
}

function luna(L, x, y, o = {}) {
  const { pose = 'idle', flip = 0, t = 0 } = o;
  const camina = pose === 'walk', salto = pose === 'cheer' ? -Math.abs(Math.sin(t * 7)) * 8 : camina ? -Math.abs(Math.sin(t * 9 + 2)) * 3 : 0;
  sombraSuelo(L, x, y, 13);
  const S = mk(), NAR = '#ec7e34', BLANCO = '#fff3e4', OSC = '#3e2414';
  const by = -17 + salto + (pose === 'sleep' ? 5 : 0), cola = Math.sin(t * 3) * 2.4;
  S.elip(-15 - cola * .5, by + 1 + cola, 9, 6.4, NAR, { brillo: 1 }); S.elip(-21 - cola * .6, by + 3 + cola, 4.4, 3.4, BLANCO);
  const alza = camina ? Math.sin(t * 9 + 2) : 0;
  S.elip(-4, -3 - Math.max(0, alza) * 3, 3.2, 3.4, OSC); S.elip(4, -3 - Math.max(0, -alza) * 3, 3.2, 3.4, OSC);
  // arco a la espalda
  for (let k = 0; k < 26; k++) S.det(-9 + Math.round(Math.sin(k / 25 * Math.PI) * 5), by - 16 + k, 1, 1, '#a87a48');
  S.det(-9, by - 16, 1, 26, '#e8e8e0', .6);
  S.elip(0, by, 9, 10, NAR, { brillo: 1 }); S.elip(1, by + 2, 5, 7, BLANCO);
  S.elip(-9.5, by + 1, 2.6, 5.4, NAR); S.elip(9.5, by + 1 + (pose === 'cheer' ? -9 : 0), 2.6, 5.4, NAR);
  const hy = by - 15;
  S.tri(-10, hy - 2, -6, hy - 17, -1, hy - 6, NAR); S.tri(10, hy - 2, 6, hy - 17, 1, hy - 6, NAR); S.tri(-8, hy - 4, -6, hy - 13, -3, hy - 6, OSC); S.tri(8, hy - 4, 6, hy - 13, 3, hy - 6, OSC);
  S.elip(0, hy, 11.6, 9, NAR, { brillo: 1 }); S.elip(5, hy + 3, 7, 4.6, BLANCO); S.elip(-6, hy + 3, 4, 3.4, BLANCO);
  S.det(10, hy + 1, 3, 3, '#1a1010'); S.det(10, hy + 1, 1, 1, '#aaaaaa');
  const dorm = pose === 'sleep';
  for (const ex of [-4, 4]) { if (dorm || (t % 4.4) < .13) S.det(ex - 1, hy - 2, 4, 1, '#1a1010'); else { S.det(ex, hy - 4, 2, 5, '#1a1010'); S.det(ex, hy - 4, 1, 1, '#ffffff'); S.det(ex + 3, hy - 1, 1, 2, '#7cc0e0', .0); } }
  S.det(2, hy + 6, 5, 1, '#6a3a2a');
  // bufanda azul que ondea
  S.elip(0, hy + 9, 10.4, 3.2, '#3aa8b8', { brillo: 1 }); S.tri(-6, hy + 9, -14 - cola, hy + 17 + cola * .5, -3, hy + 15, '#2c8a9c'); S.det(-4, hy + 10, 2, 2, '#9ae0e8');
  S.dibujar(L, x, y, { flip, tinte: o.tinte, alfa: o.alfa });
}

// ── enemigos y secundarios ────────────────────────────────────────────────────────────────
function slime(L, x, y, o = {}) {
  const { t = 0, hit = 0, color = '#7a54c0', ojos = 1 } = o, b = Math.sin(t * 4), temblor = hit ? Math.sin(t * 40) * 2 : 0;
  sombraSuelo(L, x, y, 17);
  const S = mk(); S.elip(temblor, -9 + b * .7, 16 + b * .8, 10.4 - b * .8, color, { brillo: 1 }); S.elip(temblor - 6, -13 + b, 5, 3, '#e8d8ff', { plano: 1 });
  S.det(temblor - 7, -11 + b, 5, 5, '#ffffff'); S.det(temblor + 3, -11 + b, 5, 5, '#ffffff');
  S.det(temblor - 5, -10 + b, 2, 3, '#1a0830'); S.det(temblor + 4, -10 + b, 2, 3, '#1a0830');
  S.det(temblor - 8, -14 + b, 7, 2, '#2a1048'); S.det(temblor + 3, -14 + b, 7, 2, '#2a1048');
  S.det(temblor - 3, -5 + b, 7, 1, '#2a1048');
  S.dibujar(L, x, y, { flip: o.flip });
}
function murcielago(L, x, y, o = {}) {
  const { t = 0, hit = 0 } = o, ale = Math.sin(t * 12), temblor = hit ? Math.sin(t * 40) * 2 : 0, yy = y + Math.sin(t * 3) * 5;
  const S = mk();
  for (const sg of [-1, 1]) { S.tri(sg * 4, -22, sg * 26, -26 - ale * 8, sg * 14, -12, '#3a2a5a'); S.tri(sg * 4, -14, sg * 22, -14 - ale * 6, sg * 12, -6, '#2a1c48'); }
  S.elip(0, -17, 7.4, 8.4, '#4a3670', { brillo: 1 }); S.tri(-6, -22, -4, -32, -1, -23, '#4a3670'); S.tri(6, -22, 4, -32, 1, -23, '#4a3670');
  S.det(-4, -19, 3, 3, '#ff5a5a'); S.det(1, -19, 3, 3, '#ff5a5a'); S.det(-3, -12, 2, 2, '#ffffff'); S.det(1, -12, 2, 2, '#ffffff');
  S.dibujar(L, x + temblor, yy);
}
function jefe(L, x, y, o = {}) {
  const { t = 0, hit = 0, boca = 0, tam = 1 } = o, temblor = hit ? Math.sin(t * 40) * 3 : 0, b = Math.sin(t * 2) * 3;
  const S = new Spr(240, 190, 120, 175);
  S.elip(0, -50 + b, 60, 38, '#254a80', { brillo: 1 }); S.elip(0, -40 + b, 52, 22, '#3a6aa8'); S.elip(-12, -62 + b, 24, 10, '#5a8ad0', { plano: 1 });
  S.tri(52, -70 + b, 92, -96 + b, 80, -50 + b, '#254a80'); S.tri(52, -34 + b, 92, -4 + b, 80, -50 + b, '#1c3a68'); S.tri(-4, -86 + b, 14, -102 + b, 22, -78 + b, '#254a80');
  // caña del rape con farol
  S.lin(-38, -80 + b, -52, -110 + b, '#1c3a68', 3); S.lin(-52, -110 + b, -30, -126 + b, '#1c3a68', 2);
  const par = .6 + .4 * Math.sin(t * 5); S.elip(-30, -126 + b, 8, 8, '#fff2a0', { plano: 1 });
  // ojo, mandíbula y dientes
  S.elip(-34, -56 + b, 11, 11, '#f4f4ec', { plano: 1 }); S.elip(-33, -55 + b, 6, 6, '#c01820', { plano: 1 }); S.det(-34, -57 + b, 3, 6, '#140408'); S.det(-46, -68 + b, 22, 3, '#10264a');
  const ab = boca ? 12 : 3;
  S.det(-58, -34 + b, 70, ab, '#3a0612');
  for (let k = 0; k < 10; k++) { S.tri(-56 + k * 7, -35 + b, -53 + k * 7, -35 + b, -54.5 + k * 7, -26 + b, '#fafaf2'); S.tri(-54 + k * 7, -34 + b + ab, -51 + k * 7, -34 + b + ab, -52.5 + k * 7, -42 + b + ab, '#fafaf2'); }
  S.dibujar(L, x + temblor, y);
  L.brillo(x - 30 + temblor, y - 126 + b, 30, '#fff2a0', .4 * par);
}
function pato(L, x, y, o = {}) {
  const { flip = 0, t = 0, pose = 'idle' } = o, S = mk(), by = -12 - (pose === 'walk' ? Math.abs(Math.sin(t * 8)) * 2 : 0);
  sombraSuelo(L, x, y, 12);
  S.elip(0, by, 10, 9, '#fff4cc', { brillo: 1 }); S.elip(-8, by - 3, 4, 3, '#fff4cc'); S.elip(5, by - 14, 7, 7, '#fff4cc', { brillo: 1 });
  S.tri(10, by - 14, 17, by - 13, 11, by - 10, '#ff9a2a'); S.det(5, by - 17, 2, 3, '#1a1a1a'); S.det(5, by - 17, 1, 1, '#ffffff');
  S.elip(-3, by + 10, 2.6, 2, '#ff9a2a'); S.elip(4, by + 10, 2.6, 2, '#ff9a2a');
  if (pose === 'angry') { S.det(2, by - 20, 8, 2, '#c03a2a'); }
  if (o.sombrero) { S.elip(5, by - 22, 8, 2.4, o.sombrero); S.elip(5, by - 26, 4.6, 4, o.sombrero); }
  S.dibujar(L, x, y, { flip });
}
function gallo(L, x, y, o = {}) {
  const { t = 0, canta = 0 } = o, S = mk(), by = -12;
  S.elip(0, by, 9, 8, '#f0e6d4', { brillo: 1 }); S.elip(-9, by - 6, 4, 7, '#d85a2a'); S.elip(5, by - 11, 6, 6, '#f0e6d4'); S.elip(5, by - 18, 2.4, 3, '#e03a3a');
  S.tri(10, by - 12 - canta * 2, 16, by - 11 - canta * 4, 10, by - 9 + canta * 1, '#ffb030'); S.det(5, by - 13, 2, 2, '#1a1a1a'); S.det(1, by + 9, 1, 3, '#ffb030'); S.det(5, by + 9, 1, 3, '#ffb030');
  S.dibujar(L, x, y, { flip: 1 });
}
function caracol(L, x, y, o = {}) { const S = mk(); S.elip(0, -3, 8, 3, '#c8b8a0'); S.elip(-2, -9, 6, 6, '#e0a050', { brillo: 1 }); S.det(-3, -10, 3, 2, '#a05a20'); S.det(7, -9, 1, 5, '#c8b8a0'); S.det(9, -9, 1, 4, '#c8b8a0'); S.dibujar(L, x, y, {}); }
function mariposa(L, x, y, t, c = '#ff9ad0') { const a = Math.sin(t * 14), w = 3 + Math.abs(a) * 3; L.elipse(x - 3, y, w, 3, c); L.elipse(x + 3, y, w, 3, c); L.elipse(x - 3, y + 3, w * .7, 2, mezc(c)); L.P(x, y - 2, 1, 6, '#3a2a2a'); }
const mezc = c => c;

// ── objetos pequeños ───────────────────────────────────────────────────────────────────────
function botella(L, x, y, rot = 0) { const S = mk(); S.elip(0, -8, 4.4, 8, '#7ad0a8', { brillo: 1 }); S.rect(-1, -20, 3, 5, '#7ad0a8'); S.rect(-1, -22, 3, 2, '#c8a060'); S.det(-1, -11, 3, 5, '#f4ead8'); S.dibujar(L, x, y, {}); }
function pez(L, x, y, flip = 0, c = '#ff9a3a', esc = 1) { const S = mk(); S.elip(0, -7, 9 * esc, 5 * esc, c, { brillo: 1 }); S.tri(7 * esc, -7, 15 * esc, -12 * esc, 15 * esc, -2 * esc, c); S.det(-5 * esc, -9, 2, 2, '#1a1a1a'); S.det(-1, -9, 6, 1, '#ffffff', .4); S.dibujar(L, x, y, { flip }); }
function bota(L, x, y) { const S = mk(); S.elip(0, -7, 6, 8, '#7a5a38', { brillo: 1 }); S.elip(6, -3, 8, 4, '#6a4a28'); S.det(-3, -14, 6, 2, '#a88858'); S.dibujar(L, x, y, {}); }

// emociones sobre la cabeza
function emote(L, x, y, tipo, t) {
  const b = Math.round(Math.sin(t * 8)), P = (dx, dy, w, h, c, a = 1) => L.P(x + dx, y + dy + b, w, h, c, a);
  if (tipo === '!') { P(-1, -16, 4, 10, '#ff3a3a'); P(-1, -3, 4, 4, '#ff3a3a'); P(0, -15, 1, 8, '#ff9a9a'); }
  else if (tipo === '?') { P(-3, -16, 8, 2, '#fff6ea'); P(3, -14, 3, 4, '#fff6ea'); P(0, -10, 4, 3, '#fff6ea'); P(0, -5, 3, 3, '#fff6ea'); }
  else if (tipo === 'zzz') { const f = (t * .7) % 1; L.P(x + 6 + f * 8, y - 8 - f * 14, 7, 1, '#cfe6ff', 1 - f * .7); L.P(x + 12 + f * 8, y - 14 - f * 14, 1, 7, '#cfe6ff', 1 - f * .7); L.P(x + 6 + f * 8, y - 14 - f * 14, 7, 1, '#cfe6ff', 1 - f * .7); L.P(x + 2 + f * 3, y - 2 - f * 8, 4, 1, '#cfe6ff', 1 - f * .6); }
  else if (tipo === 'nota') { P(0, -12, 3, 8, '#ffd75e'); P(-3, -5, 5, 4, '#ffd75e'); P(3, -12, 4, 2, '#ffd75e'); }
  else if (tipo === 'corazon') { L.elipse(x - 2, y - 8 + b, 3, 3, '#ff5a8a'); L.elipse(x + 3, y - 8 + b, 3, 3, '#ff5a8a'); L.P(x - 5, y - 7 + b, 11, 3, '#ff5a8a'); L.P(x - 3, y - 4 + b, 7, 2, '#ff5a8a'); L.P(x - 1, y - 2 + b, 3, 1, '#ff5a8a'); }
  else if (tipo === 'sudor') { P(8, -8 + (Math.floor(t * 4) % 4) * 2, 2, 5, '#7fd0ff'); P(8, -9 + (Math.floor(t * 4) % 4) * 2, 1, 1, '#ffffff'); }
  else if (tipo === 'enfado') { P(8, -14, 7, 2, '#ff3a3a'); P(10, -16, 2, 7, '#ff3a3a'); }
  else if (tipo === 'brillo') { const k = Math.floor(t * 6) % 2; P(0, -14, 2, 12, '#fff6a0', k ? 1 : .55); P(-5, -9, 12, 2, '#fff6a0', k ? .55 : 1); P(-2, -12, 6, 1, '#ffffff'); }
}

module.exports = { ajustes, pip, mochi, bruno, luna, slime, murcielago, jefe, pato, gallo, caracol, mariposa, botella, pez, bota, emote, sombraSuelo, mk };
