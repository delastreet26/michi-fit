# La rana pescadora · canal de lofi

> **Estado del proyecto y próximos pasos: [ESTADO.md](ESTADO.md)** (léelo al empezar una sesión nueva).

Lofi japonés (con toques cyberpunk) para estudiar y trabajar. Una rana con sombrero de paja
pesca en distintas charcas mientras suenan temas originales compuestos y sintetizados por código.

| Carpeta | Qué hay |
|---|---|
| `musica/canciones.js` | los temas (formato de grados por secciones, ver `torre/musica/ESTILO.md`) |
| `musica/variantes.js` | arreglos: Estanque (koto y shakuhachi), Neón (cyberpunk), versiones con lluvia |
| `musica/motor/` | sintetizador, efectos y secuenciador (copiados de la torre y ampliados) |
| `musica/render.js` | renderiza cada tema a WAV + MP3 a −14 LUFS |
| `video/escena.js` | las charcas y la rana en pixel art 192×108 (estanque, lluvia, neón, sakura, farolillos) |
| `video/generar.js` | monta el vídeo 1920×1080: fundidos cruzados, cambio de charca, título, contador de peces, montaña de basura, sucesos (barco, mosca, sueño, globo, ovni) y amanecer/atardecer. Se pueden fijar a mano en la lista con `capturas`, `eventos` y `tono` |
| `video/listas/` | listas de canciones para cada vídeo |
| `escucha/` | página de prueba |

```bash
node musica/render.js pista todas                 # renderiza todos los temas
node video/generar.js video/listas/demo.json      # vídeo de prueba → salida/video/
```

Necesita Node ≥ 18 y ffmpeg (libx264, libmp3lame). El vídeo sale a 15 fps: unos 20–25 min de
proceso por cada 2 h de vídeo. También genera un `.capitulos.txt` con las marcas de tiempo
para la descripción de YouTube.

Antes de publicar: revisa las normas de YouTube sobre contenido alterado o sintético y la de
contenido repetitivo («inauthentic content»). Cada vídeo debe tener temas y escenas nuevas.
