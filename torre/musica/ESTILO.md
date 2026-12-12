# Guía de estilo · Torre de Baldosas · Música para concentrarse

Música original de estética 16-bit / JRPG de los 90 para estudiar y trabajar:
**pegadiza, cálida, melancólica y aventurera**. El estilo se inspira en las bandas
sonoras de RPG de los 90 (modos dórico y mixolidio, 6/8, aire celta, arpa y flauta,
armonía nostálgica). **Todas las melodías son originales.** Nunca se copia ni se
parafrasea una canción existente. Si una frase recuerda a algo conocido, se cambia.

Este documento sirve para retomar el proyecto en cualquier conversación.

---

## 1. Archivos

| Archivo | Qué es |
|---|---|
| `canciones.js` | Las canciones en formato de grados, por secciones |
| `variantes.js` | Arreglos Día / Noche / Lofi / Lluvia y patrones de batería |
| `motor/sinte.js` | Sintetizador: osciladores, envolventes, instrumentos, percusión |
| `motor/efectos.js` | Reverb, eco, filtros, cinta, vinilo, lluvia, compresor y fundidos |
| `motor/secuencia.js` | Convierte canción + variante en eventos de nota |
| `render.js` | Renderiza WAV y MP3 normalizados a −14 LUFS |
| `PROPUESTA.md` | Lista de temas propuesta |
| `salida/` | Audio generado (los WAV no se suben a git) |

```bash
node render.js muestra amanecer,te dia,noche,lofi   # muestras de 40–70 s
node render.js pista   amanecer dia                  # pista completa
node render.js pista   todas todas
```

Necesita Node ≥ 18 y `ffmpeg` con `libmp3lame`.

---

## 2. Cómo se escribe una canción

```js
amanecer: {
  titulo: 'Amanecer en el ventanal',
  tonica: 62,          // MIDI de la tónica (62 = re)
  escala: 'MAY',       // MAY · MEN · DOR · MIX · LID
  compas: '4/4',       // '4/4' → 8 pasos (corcheas) por compás · '6/8' → 6 pasos
  bpm: 96,             // tempo de la variante Día (4/4: negra · 6/8: negra con puntillo)
  registro: 62,        // MIDI del grado 0 de la melodía (por defecto, tónica + 12)
  secciones: {
    intro: { acordes: [0, 4], bateria: 0 },            // sin melodía: solo acompañamiento
    A: { melodia: '2 - 4 - 7 - 6 4 | 5 - - - 4 - 3 - | …', acordes: [0, 3, 5, 4, …] },
    B: { … },
    fin: { melodia: '…', acordes: [3, 0], rit: .35, final: 1 },
  },
  forma:   ['intro', 'A', { s: 'A', terceras: 1 }, 'B', …, 'fin'],   // pista completa
  muestra: ['intro', 'A', 'B', 'fin'],                               // muestra corta
  variantes: { noche: { escala: 'MEN', secciones: { B: { acordes: […] } } } },
}
```

### Melodía (grados de escala)
- `0` = tónica, `1` = 2.º grado … `7` = tónica una octava arriba; negativos, por debajo.
- `-` mantiene la nota anterior · `_` silencio · `a.b` = adorno rápido de `a` a `b`.
- Un token por paso. `|` separa compases, solo para leer.
- Cada sección debe tener `compases × pasos por compás` tokens. El motor avisa si no cuadra.

### Acordes
- Un número por compás (o cada `chordLen` pasos): el **grado de la fundamental**.
  El acorde se construye por terceras **dentro del modo**, así que `3` en mayor es IV
  y en dórico también es IV (mayor, el color dórico).
- Al cambiar de modo en una variante, revisa los acordes **disminuidos**
  (vii° en mayor, ii° en menor, vi° en dórico, iii° en mixolidio) y sustitúyelos en
  `variantes.<v>.secciones.<S>.acordes`.

### Forma y capas
Cada entrada de `forma` es el nombre de una sección o un objeto que cambia capas solo ahí:

| Clave | Efecto |
|---|---|
| `terceras: 1` | voz paralela una 3ª diatónica por debajo de la melodía |
| `contra: 1` | contramelodía de notas guía (3ª/5ª/7ª, con la mínima distancia entre ellas) |
| `lead: 'flauta'` | cambia el instrumento de la melodía en esa sección |
| `oct: -1` | melodía una octava abajo |
| `bateria: 0`, `arp: 0`, `pad: 0`, `bajo: 0`, `teclas: 0` | apaga esa capa |
| `rit: .35` (en la sección) | ritardando hacia el final de la sección |
| `final: 1` (en la sección) | último compás: acorde arpegiado, bajo largo y cola |

---

## 3. Escalas y progresiones de la casa

| Modo | Grados | Color | Progresiones típicas |
|---|---|---|---|
| Mayor (`MAY`) | 0 2 4 5 7 9 11 | luminoso | I–IV–vi–V · IV–iii–ii–I (lofi) |
| Mixolidio (`MIX`) | 0 2 4 5 7 9 10 | aventura, celta | **I–bVII–IV–I** · I–bVII |
| Dórico (`DOR`) | 0 2 3 5 7 9 10 | melancolía con esperanza | **i–IV** · i–bVII–IV · bIII–IV–i |
| Eólico (`MEN`) | 0 2 3 5 7 8 10 | nostalgia | i–bVI–bVII · i–iv–bVI–v |
| Lidio (`LID`) | 0 2 4 6 7 9 11 | flotante, onírico | I–II |

En grados (acordes): I=0, ii=1, iii=2, IV=3, V=4, vi=5, VII=6.

## 4. Reglas de melodía (lo que la hace pegadiza)

1. **Motivo de 2 compases** con un ritmo reconocible que se repite al menos 3 veces en A.
2. Estructura **pregunta–respuesta**: compases 1-4 terminan abiertos (en V o en un grado
   que no es la tónica) y los compases 5-8 cierran en la tónica.
3. Notas del acorde en los tiempos fuertes. Las notas de paso van en los débiles.
4. Movimiento **por grados conjuntos** sobre todo. Un salto expresivo (6.ª, octava) como mucho
   por frase, seguido de un paso en sentido contrario.
5. **El clímax**, la nota más aguda, cae en el compás 6 de 8 (o en B), una sola vez.
6. Ámbito de una octava y media como mucho. Que se pueda **tararear**.
7. La sección **B contrasta**: empieza en otro acorde (vi, bIII, IV), es más aguda y tiene
   notas más largas.
8. Originalidad: antes de dar una melodía por buena, cántala y pregúntate si recuerda a algo.
   Si es así, cambia el ritmo del motivo o el intervalo inicial.

## 5. Instrumentos (motor/sinte.js)

| Nombre | Sonido | Uso |
|---|---|---|
| `pulso25` / `pulso50` / `pulso12` | onda de pulso (polyBLEP) con filtro paso bajo | melodía de Día, terceras |
| `suave` | pulso 50 % muy filtrado | melodía Lofi |
| `flauta` | triángulo + aliento + vibrato retardado | melodía de Noche, secciones tranquilas |
| `ocarina` | seno + 2.º armónico | terceras de Noche y Lofi |
| `chispa` | pulso corto | arpegio en semicorcheas (`'16'`) |
| `arpa` | triángulo pulsado; el filtro se cierra al decaer | arpa lenta (`'harp'`), acorde final |
| `teclas` | FM tipo piano eléctrico de 16 bits, con trémolo | acordes Lofi (7.ª y 9.ª) |
| `pad` / `padTri` | dos osciladores desafinados con ataque lento | colchón de Noche |
| `bajo` / `bajoLofi` | triángulo filtrado | bajo |

Bajo: `bounce` (octavas en corcheas), `drone` (fundamental + 5.ª largas), `arp6` (giga en 6/8),
`lofi` (fundamental, anticipación y 5.ª) o un patrón propio `[0,0,4,0,…]`.

Batería (`variantes.js → KITS`): `k` bombo · `s` caja · `h` charles · `t` tom · `z` shaker ·
`r` aro · `K`/`S` bombo y caja boom-bap. Un número delante es el volumen (`'6h'` = 60 %).

## 6. Variantes

| | Día ☀️ | Noche 🌙 | Lofi 🎧 | Lluvia 🌧️ |
|---|---|---|---|---|
| Tempo | `bpm` | × 0,8 | × 0,86 | = Noche |
| Modo | mayor / mixolidio | menor / dórico | el de la canción, con 7.ª y 9.ª | = Noche |
| Melodía | pulso 25 % | flauta con eco largo | pulso suave | = Noche |
| Armonía | arpegio `16` | arpa + pad | teclas FM | = Noche |
| Bajo | `bounce` | `drone` | `lofi` | = Noche |
| Batería | ligera | ninguna | boom-bap con swing 0,3 | ninguna |
| Mezcla | reverb 0,2 · LP 8,5 kHz | reverb 0,42 · eco 0,3 · LP 6 kHz | LP 3,6 kHz · cinta · vinilo | + lluvia a −10 dB |

## 7. Mezcla y máster (reglas para estudiar)

- **Tempo** de 55 a 105 bpm. Nada de sobresaltos.
- **Sin agudos chillones**: todos los pulsos pasan por un paso bajo de 2 polos. El paso bajo
  maestro va de 3,6 a 8,5 kHz según la variante. El charles se queda por debajo de −20 dB
  respecto a la melodía.
- **Ataques suaves**: 2–45 ms según el instrumento. Ninguna nota empieza en seco.
- **Dinámica estable**: compresor suave (umbral −16 dB, ratio 2:1, rodilla de 6 dB) y luego
  `loudnorm` en dos pasadas a **−14 LUFS integrados, −1,5 dBTP**, en modo lineal.
- **Fundido** de entrada de 0,8 s. El **final** es de verdad: ritardando, acorde arpegiado,
  cola de reverb y fundido de 3,5 s solo sobre la cola.
- Reverb: Freeverb con el envío filtrado a 5,5 kHz. Eco ping-pong a corchea con puntillo
  (4/4) o negra (6/8), con la realimentación filtrada.
- Lofi: wow (0,45 Hz) y flutter (6,3 Hz) de cinta, saturación `tanh` suave, crujido de vinilo
  unos 30 dB por debajo de la música.
- Lluvia: ruido rosa filtrado a 3,2 kHz que respira lentamente, con gotas sueltas, unos 10 dB
  por debajo de la música.

## 8. YouTube

- Títulos con «música 16-bit estilo JRPG para estudiar / trabajar».
- **Nunca** pongas el nombre de un compositor ni de un juego comercial como si la música
  fuera suya. Se puede decir «inspirada en los RPG de los 90».
- Antes de publicar, y sobre todo antes de monetizar, revisa las **normas de YouTube sobre
  contenido alterado o sintético** (la casilla de divulgación al subir) y las de monetización
  de contenido repetitivo o reutilizado.
