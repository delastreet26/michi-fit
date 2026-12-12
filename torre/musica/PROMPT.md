# Prompt: lista de reproducción «Torre de Baldosas · Música para concentrarse»

> Copia todo lo que hay debajo de la línea y pégalo como primer mensaje en una conversación nueva de Claude Code abierta sobre el repositorio `delastreet26/michi-fit`.

---

Hola. Quiero crear una **lista de reproducción para YouTube** con música original de estética **16-bit / JRPG de los 90**, en la línea de lo que compusiste para mi juego *Torre de Baldosas*. La música es para **estudiar, trabajar y concentrarse**, pero tiene que ser **pegadiza y preciosa**: melodías que se te queden, con un aire cálido, melancólico y aventurero. La referencia de *estilo* es la de compositores como Yasunori Mitsuda (modos dórico y mixolidio, compases de 6/8, aire celta, arpas y flautas, armonías nostálgicas). **Todas las melodías tienen que ser originales**: inspiradas en ese estilo, nunca copias ni paráfrasis de canciones existentes.

## 1. Punto de partida: lee esto primero

- El motor musical ya existe en `torre/index.html`. Busca `const MUS=` y lee el módulo entero (secuenciador WebAudio, canciones en `SONGS`). Son la referencia de sonido y de estilo.
- Canciones que ya existen y me gustan:
  - **Tema principal** (`MAIN`, 4 arreglos: `mainOfi`, `mainFri`, `mainAlm`, `mainNuc`): mayor, alegre y pegadizo.
  - **Ventanal**: re mixolidio, lírico, I–bVII–IV, 104 bpm.
  - **Aliento helado**: mi dórico en 6/8, flauta sobre arpa, i–IV, con eco.
  - **Engranajes**: sol mixolidio, giga en 6/8.
  - **Pulso**: re menor, bajo ostinato, i–bVI–bVII.
- Cómo está construido el sonido (respétalo como base):
  - Melodías escritas como **grados de escala** (`0` = tónica, negativos debajo), `-` = mantener, `_` = silencio, `a.b` = nota de adorno.
  - Instrumentos: **onda de pulso** con ciclo de trabajo variable (0.125 / 0.25 / 0.5) y **triángulo** (flauta suave), **vibrato** retardado (LFO ~5.5 Hz), **eco** de la melodía.
  - Bajo de triángulo en modos `bounce` (octavas), `drone`, `arp6` o patrón ostinato.
  - Armonía en arpegio rápido (`16`) o arpa lenta (`harp`).
  - Percusión con ruido: bombo, caja, charles, toms.
- Guarda todo el trabajo nuevo en **`torre/musica/`**. No toques el juego salvo que te lo pida.

## 2. Qué tiene que cumplir la música (por su cometido)

Para estudiar y trabajar:
- **Tempo tranquilo**: 70–105 bpm, o 6/8 lento. Nada de sobresaltos.
- **Sin agudos chillones**: pulso estrecho solo con volumen bajo, filtra los agudos y suaviza los ataques.
- **Dinámica estable**: sin subidas bruscas de volumen ni cortes. Normaliza a un volumen percibido parecido entre pistas (≈ −14 LUFS).
- **Repetición que no cansa**: un motivo principal muy cantable (4–8 compases) que vuelve, con variaciones de instrumentación, contramelodías y secciones B/C entre medias.
- **Bucles sin costuras** para las versiones largas.
- La melodía tiene que poder **tararearse** después de oírla dos veces. Eso es lo que la hace pegadiza.

## 3. Variantes que quiero

Cada tema principal debería existir en estas versiones:

| Variante | Carácter | Ideas de producción |
|---|---|---|
| **Día** ☀️ | luminosa, optimista | modos mayor y mixolidio, arpegios brillantes, percusión ligera, 90–105 bpm |
| **Noche** 🌙 | íntima, nostálgica | dórico o menor, más lenta (70–85 bpm), arpa y flauta con eco largo, reverb, poca o ninguna percusión, pads suaves |
| **Lofi** 🎧 | relajada, «para estudiar» | swing marcado, bombo y caja suaves de boom-bap, acordes con séptimas y novenas, filtro paso bajo, ligera desafinación tipo cinta (wow/flutter), crujido de vinilo muy bajo |

Opcional, si sale bien: **Lluvia** (Noche con lluvia de fondo) y **Concentración profunda** (versión de 1 hora casi ambiental).

## 4. Propuesta de contenido

Primero propónme una **lista de temas** (≈ 10–12 melodías originales nuevas, con título en español evocador y su tonalidad, modo, compás y tempo) que encaje con el mundo de la torre: un ventanal al amanecer, cámaras heladas, un almacén con engranajes, conductos de viento, el núcleo, el tejado de noche… Incluye también las canciones que ya existen, reorquestadas.

Antes de componerlas todas, **escribe 2 o 3 temas** y déjame escucharlos para que te diga si vamos bien.

## 5. Qué necesito que construyas

1. **Guía de estilo** en `torre/musica/ESTILO.md`: escalas, progresiones, instrumentos, reglas de mezcla y cómo se escribe una canción en el formato de grados. Que sirva para retomarlo en cualquier conversación futura.
2. **Formato de canción ampliado** en un archivo propio (p. ej. `torre/musica/canciones.js`): secciones (intro, A, B, puente, final), repeticiones, cambios de instrumento por sección, y variante Día, Noche o Lofi como parámetro.
3. **Renderizador a audio**: un script que genere cada pista como **WAV** y **MP3** sin tener que abrir el juego. Puede ser un sintetizador en Node que escriba WAV directamente, o `OfflineAudioContext` con el Chromium de Playwright que ya hay instalado. Mira si `ffmpeg` está disponible para el MP3. Si no lo está, búscalo o pregúntame.
   - Reverb (convolución o retardos), filtro, compresión suave y fundido de entrada y salida.
   - Pistas de **3 a 5 minutos** con final de verdad, y **compilaciones de 1 hora** encadenando temas con fundidos cruzados.
4. **Página para escuchar** (un artifact) con todas las pistas y un reproductor, para que yo las oiga desde el móvil y opine antes de subirlas.
5. **Portada y vídeo**:
   - Una ilustración pixel art original de la torre o del personaje coral del juego, en versión Día, Noche y Lofi (por ejemplo, el personaje estudiando junto a una ventana).
   - Un **MP4** con la imagen y una animación sutil en bucle: lluvia, parpadeo de luces, partículas.
   - Tamaño 1920×1080.
6. **Textos para YouTube**: título, descripción con **marcas de tiempo** de cada tema, etiquetas y nombre de la lista. En los títulos usa expresiones como «música 16-bit estilo JRPG para estudiar / trabajar». **No** pongas el nombre de Mitsuda ni de ningún juego como si la música fuera suya.

## 6. Reglas

- Melodías 100 % originales. Si una frase se parece demasiado a algo conocido, cámbiala.
- Recuérdame revisar las normas de YouTube sobre contenido generado o modificado con IA, sobre todo si monetizo.
- Trabaja por pasos y enséñame muestras cortas (30–60 s) antes de renderizar versiones largas.
- Ve guardando todo en `torre/musica/`, haz commit y push a medida que avances.
- Háblame en español.
