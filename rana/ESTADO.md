# Ribbit Radio · estado del proyecto

**Léelo al empezar cada sesión nueva.** Resume lo hecho, lo decidido y lo que falta.
Rama de trabajo: `claude/rana-lofi` del repo `michi-fit`. Carpeta: `rana/`.

## Cómo trabajamos

- Hablamos en **español**. Todo lo que se ve en pantalla o va a YouTube, en **inglés**.
- Las melodías son **100 % originales**: nunca copiar ni imitar temas existentes.
- Gustos musicales aprendidos votando: **`musica/GUSTOS.md`** (tempo de 66 a 76 bpm, piano y guitarra de nailon,
  acordes de jazz, lluvia baja, poco eco en los instrumentos pulsados, nada de «shhh» al revés).
- Se hace commit y push sobre la marcha. No se abre PR salvo que se pida.
- Sin escuchar el audio, la calidad se comprueba con mediciones: LUFS, balance melodía/acompañamiento, choques
  de semitono e imágenes de los fotogramas.

## Hecho

- **Canal de YouTube creado:** «Ribbit Radio», handle **@RibbitRadioLofi**. Icono, banner y descripción puestos.
  - Imágenes: `node video/canal.js` → `salida/canal/`. Textos: `youtube/canal.md`.
  - Copia en Google Drive: carpeta «Ribbit Radio».
- **Vídeo 01 SUBIDO:** «lofi day & night 🐸 a frog fishing from sunrise to starlight», 1 h 34 min.
  - 28 pistas: 14 temas de día (amanece al empezar, atardece con *Long Way Home*) y sus 14 *Night Versions*.
  - Escenarios: estanque, sakura, lluvia y ruinas (día); farolillos, neón y luciérnagas (noche).
  - Lista: `video/listas/ribbit-01.js` → `.json`. Textos y capítulos: `youtube/ribbit-01.md`.
    Miniatura: `node video/miniatura.js`.
  - Enlace del vídeo: _(pendiente de apuntar)_
- **Temas** (`musica/canciones.js`):
  - primerPez, charcaNeon, libreria, estrellas, caminoCasa, aldea, fideos, rocio, festival, gato, cometa,
    recreativos, huerto, tren.
  - Cada uno tiene versión `<id>Noche`, generada por `versionNoche()`.
  - Ganchos de prueba sin usar todavía: `ganchos.js`, `ganchos2.js` y `ganchos3.js`. Las favoritas ya están
    convertidas en temas.
- **Página de escucha:** https://claude.ai/artifact/TaeNiYn3s2CmeQz519VjFC (artifact `d7402eb0-13c4-4cf8-be93-21f64e3cd07f`).
  Se reconstruye con `node escucha/ganchos/construir.js`.

## Cómo regenerar (las salidas no están en git)

```bash
cd rana
node musica/render.js pista todas                          # todos los temas → musica/salida/pistas/
node video/listas/ribbit-01.js                             # crea la lista con los tiempos del día y la noche
node video/generar.js video/listas/ribbit-01.json          # vídeo → salida/video/ (unos 18 min)
```

- Hace falta Node ≥ 18 y ffmpeg.
- Para pasar un vídeo de más de 500 MB por el chat: `split -n 2` y luego en Windows
  `copy /b parte0 + parte1 video.mp4`.

## En curso: «la gran aventura» (pieza única de 1 hora, 6 movimientos) · DECISIÓN DEL USUARIO

- **Cambio de rumbo:** ya no es lofi. El usuario quiere **música de JRPG de 16 y 32 bits** (estilo de aventura tipo Golden Sun
  / Motoi Sakuraba: viaje, encuentro, poblado, enemigos). Una sola pieza de 1 h con un tema principal que vuelve transformado.
  La inspiración es el ESTILO y la forma de suite; ninguna melodía ni progresión se copia de nadie.
- Movimientos previstos: 1 Partida · 2 El camino · 3 El encuentro · 4 El poblado · 5 Enemigos · 6 Horizonte/regreso.
- Los 8 candidatos de tema lofi (`ganchos4.js`, `escucha/leitmotiv/`) quedan aparcados.
- **Motor ampliado** (`motor/sinte.js`): onda de sierra (`sierra`), `cuerdas`, `cuerdasCortas`, `pizz`, `metales`, `corno`,
  `bajoRock`, `organo`; percusión `T` timbal, `c` platillo, `m` tom. Kits `jrpg` y `marcha`; arreglos `heroe`, `camino`,
  `combate` en `variantes.js` (mezcla limpia: sin vinilo ni cinta).
- **Paso 1 hecho:** 8 candidatos de tema principal en `musica/ganchos5.js` (jr1–jr8), página de votación en
  `escucha/aventura/`. Esperando la elección del usuario.
- Pasos siguientes: elegir tema → definir cada movimiento (modo, tempo, instrumentos, escena) → componer secciones largas
  (~10 min cada una) → unir → vídeo (escenas de aventura, Pip de viajero) → subir. Probablemente en un canal aparte del lofi.
- **Referencia del usuario:** *Set Sail!* (Golden Sun: The Lost Age, Motoi Sakuraba). Le inspira cómo va **in crescendo**:
  instrumentos que se suman por capas, el ritmo que entra tarde, contramelodías, subida de tono, «oda a la aventura».
  Se toma la TÉCNICA de construcción, no ninguna nota. Cada movimiento debe crecer por dentro, y la pieza entera también.
  (Claude no puede oír el vídeo: pedir al usuario que describa el momento que más le gusta.)
- **Análisis de *Set Sail!* hecho** (mp3 aportado por el usuario; herramienta: `musica/herramientas/analiza_forma.py`).
  Solo se usa la FORMA. Hallazgos (138 s, ~117 bpm):
  - El volumen es plano (−21/−22 dB): el crescendo NO es de volumen, es de **textura y brillo** (capas, graves, agudos).
  - Crece en **olas**: cada ola empieza delgada y vuelve a llenarse, y cada pico es más grande que el anterior.
    Ola 1: intro delgada 0–12 s → salto a las 12 s (+agudos y +graves a la vez) → pico a las 44–49 s.
    Ola 2: caída a 64 s (parte delgada hasta 76 s) → salto a las 76 s → ascenso a 93–97 s.
    Ola 3: 106–113 s, el mayor pico de graves (+71 %) → plena hasta 129 s.
    Final: caída brusca a las 129 s y desvanecimiento. La batería/pulso está presente desde el inicio.
  - Cambia de centro tonal entre secciones (sol → fa/re → … → sol): modulaciones por sección.
  - Plantilla para nuestros movimientos: 3 olas, cada una con capas nuevas, más graves y más brillo, con modulación
    por sección y un final que cae de golpe y se desvanece.
- **TEMA ELEGIDO:** «El hogar» (jr7, do mayor, 90 bpm, flauta y arpa). Es el hilo de toda la pieza; cada movimiento lo transforma.
- **Movimiento I (esbozo de 5:16)** en `musica/aventura.js` (`mov1`), página `escucha/aventura-mov1/`: 3 olas en do → re → mi mayor
  (`trans` en una entrada de la forma = modulación en semitonos; `oct: 1` sube el lead una octava), caída brusca y vuelta a casa.
  Pendiente: alargarlo a ~10 min con más variación entre repeticiones, y esperar el juicio del usuario (¿brillante/movido?).
  Medición: más oscuro y quieto que *Set Sail!* (brillo ~700–1000 Hz frente a ~2000); se subió el brillo de metales/cuerdas.
- **ESTRUCTURA DEFINITIVA (el usuario lo aclaró):** la pieza son unas **23 mini canciones** de 2–4 min dentro de 6 movimientos,
  cada una con sus instrumentos y carácter, unidas por el tema de «El hogar». Cada mini canción puede tener 1–3 olas (como
  *Set Sail!*, que dura 2 min). «Registros» = que haya mini canciones con otros instrumentos, no solo amplitud de notas.
  Mapa: I Hogar (Home, Morning in the Village, Packing the Bag) · II Camino (The Road, Meadow Breeze, Mountain Pass, Starry Camp)
  · III Encuentro (A Stranger Appears, Companions, Sharing a Meal) · IV Poblado (Village Square, Market Day, Inn at Night,
  Festival) · V Enemigos (Shadows Gather, Battle!, Dungeon Depths, Boss, Victory) · VI Zarpar (The March, Open Sea, Horizon,
  Home from Afar: cierra la pieza). El final es la parte MÁS MOVIDA: marcha casi militar para subir al barco y zarpar.
- **Hechas:** mov1 Home, mov2 The Road, mov6a The March, mov6b Open Sea (`aventura.js`; página `escucha/aventura-minis/`).
- **PIEZA COMPLETA MONTADA (las 23 mini canciones):** `aventura.js` (mov1, mov2, mov6a, mov6b) + `aventura2.js` (las otras 19; constructor
  `forma(pal, plan)`: tokens `i p A B f`, dígito = intensidad 0–4, `@N` = subir N semitonos, `^` = octava arriba).
  Montaje: `node musica/herramientas/montar.js` → `musica/salida/aventura/la-gran-aventura.mp3` (+ capítulos) y el
  **mapa de tiempos** `aventura/mapa-tiempos.md/.json` (minutos de cada canción, escena y nota de animación de Pip).
  Enlace entre canciones: solape de 4,5 s (el final suena bajo la intro siguiente) y camino de tonalidades pensado para
  que no choquen: do · sol · mi m · do · fa · re dórico · si♭ · sol m · mi♭ · si♭ · fa · do · sol · re · si m · mi m · la frigio · la m · do · fa · la→do · do · do.
  Orden y notas por canción: lista `ORDEN` en `montar.js`.
- **REGISTRO (ojo):** el grado 0 de la melodía suena en la nota `registro`. Para que la melodía esté en la tonalidad de los acordes,
  `registro` debe ser la tónica (en cualquier octava) o tónica+12. En `jr1`–`jr8` y `mov1` se puso tónica+7 por error y la melodía
  quedó en la tonalidad de la quinta (en mov1 suena a «do lidio»); el usuario aprobó ese sonido, así que se mantiene en mov1.
  El comprobador de choques (`scratchpad/choques.js`) ASUME registro = tónica; no sirve para mov1/jr*. Los demás movimientos sí
  se han comprobado.
- Instrumentos nuevos de registro extremo: `tuba`, `picolo`, `violines`, `corno`, `arpaBrillante`; caja militar `M`; kit `desfile`;
  por capa, `paso` (intervalo, 0 = unísono) y `oct` (octavas) para doblar el tema.
- Plan de los 6 movimientos con el tema: I Hogar (calma y vuelta a casa) · II Partida/camino (mismo tema, más rápido y brillante)
  · III Encuentro (tierno, compañeros) · IV Poblado (6/8, danza) · V Enemigos (menor, 132 bpm, timbales) · VI Regreso (todo el grupo,
  acaba como empezó).
- Calibración: la melodía debe quedar 4–6,5 dB por debajo del acompañamiento (`balance.js`); la flauta/ocarina con sierra
  de fondo necesita vel ≈ .15–.19, los metales ≈ .42.

- **Versión 3 de la pieza (1:02:22, 24 canciones)** aprobada por el usuario ("esta muy bien"): cada canción tiene 3 melodías (A, B, C), se añadió
  «Gone Fishing» (pesca), las batallas van a 168/176 bpm con orquesta, y se rotan los instrumentos melódicos (órgano, guitarra, violines).
  Los primeros 20 min de la v1/v2 le gustaban mucho (versión anterior en git: commit 2bceca4).
  El usuario siente que ya es **un OST de JRPG más que «La Ley Innata»**: se acepta; ahora es un álbum-suite continuo con capítulos.
  Momentos de Pip: inicio del juego, primer compañero, pesca, pueblo, barco, batalla (ver `aventura/mapa-tiempos.md`).

## Siguiente (por orden de preferencia del usuario, a decidir)

1. **Shorts** verticales (1080×1920) con fragmentos del vídeo 01, uno por tema.
2. **Vídeo 02** con temas NUEVOS y otra estación, para no caer en «contenido repetitivo»: otoño con hojas rojas,
   o invierno con nieve y pesca en el hielo. Antes, nueva ronda de ganchos para votar.
3. **Herramienta para su PC:** empaquetar el motor (música + vídeo) para usarlo en local.
   Más adelante, «lofi-ificar» cualquier canción:
   - A: filtro lofi + detección de pulso;
   - B: separar pistas con Demucs;
   - C: transcribir con Basic Pitch y rearreglar.
   Aviso dado: las versiones de canciones con copyright no se pueden monetizar.

## Normas de YouTube que hay que recordar siempre

- Marcar **«contenido alterado o sintético: Sí»** al subir.
- **Contenido repetitivo / poco auténtico:** cada vídeo largo con temas, escenas, título y miniatura nuevos.
- No está «hecho para niños».

## Vídeo de «Pip's Great Adventure» (código en `video/aventura/`)
- Pixel art a 384×216 (×5 = 1080p), sprites con sombreado automático (`arte.js`, `personajes.js`, `decorados.js`).
- Enfoque decidido con el usuario: láminas casi quietas tipo fondo de pantalla (no gameplay), fondos cuidados, personajes casi estáticos, bocadillos discretos en inglés, mapa solo al inicio de cada capítulo. Pip debe ser siempre el de la charca (kasa cónico, verde, mofletes rosas).
- Guion en `guion.js` (24 canciones), render con `node video/aventura/generar.js` (→ `salida/video/aventura.mp4`; `frames t1 t2…` y `clip desde hasta` para pruebas).

## Pausa (2026-12-12): dónde se queda "Pip's Great Adventure"
- **Vídeo de la OST: terminado.** Motor de la charca (`video/escena.js`) + escenas en `video/aventura/` (aguas, campo, posada, escenas2, companeros). `cd video/aventura && node generar.js` → `salida/video/aventura.mp4`; partido en 2 con `-f segment -segment_times 1828.709 -c copy` (partes 1 y 2 ya enviadas).
- **Canciones nuevas de balada** (`musica/balada.js`, `balada2.js`, `balada3.js`; render con `node musica/render-balada.js [luz|sombra]`): Strings of Gold (6:00), Ember Light (~6:50), Edge of Shadow (6:28). Se enlazan por el acorde final y se solapan 4,5 s. Timbre aprobado: violín suave (onda triangular).
- **Pendiente:** título, miniatura y textos de YouTube (canal aparte recomendado; marcar "contenido alterado: Sí"), historia opcional (narrador y pez dorado), Shorts del vídeo 01 de Ribbit, vídeo 02 de Ribbit.

## Taberna cyberpunk-steampunk (video nuevo)
- Scripts en `rana/video/taberna/`: `anima2.py` (efectos en codigo sobre la imagen original; `python3 anima2.py out.mp4 <seg>`), `pip.js` (sprite de Pip, easter egg pescando).
- Humo de Gemini recortado: `humo_gemini.npy` (no en repo, se regenera desde el GIF del primer plano). v4 aprobado por el usuario ("muchisimo mejor").
- Pendiente: humo del clip del brazo levantando el cigarro, plano de corte, mas planos de Gemini, musica lofi cyberpunk/steampunk con jazz.
