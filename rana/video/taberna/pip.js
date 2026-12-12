// Dibuja a Pip (el mismo sprite de la charca) sobre fondo magenta, en 4 variantes (respiración × parpadeo), y lo guarda como PNG.
const R = require('/home/user/michi-fit/rana/video/escena');
const fs = require('fs'), { execFileSync } = require('child_process');
const x = 20, y = 52, borde = '#1d3a1a', ver = '#5fb84a', osc = '#357a2e', claro = '#b8e07a';
for (const resp of [0, 1]) for (const parp of [0, 1]) {
  const L = new R.Lienzo(); L.P(0, 0, 192, 108, '#ff00ff');
  const cuerpo = [[x, y - 11, 18, 11], [x - 1, y - 17, 20, 8], [x + 1, y - 20, 6, 4], [x + 11, y - 20, 6, 4]];
  for (const [a, b, c, d] of cuerpo) L.P(a - 1, b - 1, c + 2, d + 2, borde);
  for (const [a, b, c, d] of cuerpo) L.P(a, b, c, d, ver);
  L.P(x + 4, y - 9 + resp, 10, 8 - resp, claro);
  L.P(x - 1, y - 2, 6, 2, ver); L.P(x + 13, y - 2, 6, 2, ver); L.P(x - 1, y - 1, 6, 1, osc); L.P(x + 13, y - 1, 6, 1, osc);
  for (const ox of [x + 2, x + 12]) { L.P(ox, y - 19, 4, 3, '#ffffff'); if (parp) L.P(ox, y - 17, 4, 1, borde); else L.P(ox + 2, y - 18, 2, 2, borde); }
  L.P(x + 5, y - 13, 8, 1, borde); L.P(x + 4, y - 14, 1, 1, borde); L.P(x + 13, y - 14, 1, 1, borde);
  L.P(x + 1, y - 14, 2, 1, '#ff8f9c'); L.P(x + 15, y - 14, 2, 1, '#ff8f9c');
  const hc = '#e6c27a', hs = '#b08a4a';
  for (let k = 0; k < 6; k++) L.P(x + 9 - (k * 2 + 1) - 2, y - 22 - (5 - k), (k * 2 + 1) * 2 + 4, 1, hc);
  L.P(x - 5, y - 22, 28, 2, hs); L.P(x - 5, y - 22, 28, 1, hc);
  L.P(x + 16, y - 9, 4, 3, ver); L.P(x + 16, y - 9, 4, 1, osc);
  fs.writeFileSync('/tmp/claude-0/s/770858390040/scratchpad/taberna/pip.rgba', Buffer.from(L.px.buffer));
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', '192x108', '-i', '/tmp/claude-0/s/770858390040/scratchpad/taberna/pip.rgba', `/tmp/claude-0/s/770858390040/scratchpad/taberna/pip_${resp}${parp}.png`]);
}
console.log('ok');
