# Thingestruz! — notas del proyecto

Responde SIEMPRE en español. Quien juega y prueba lo hace desde el móvil.

## Qué es
Puzzle pixel-art en un único archivo: `torre/index.html` (antes "Torre de Baldosas").
Regla: pisa todas las baldosas y entra en la trampilla. Hay 199 plantas (sótanos -1…-199)
agrupadas en zonas, cada una con una mecánica nueva (hielo, llaves, rayos, viento, portales,
ascensores, vagonetas, espejos…). Objetivo: lanzamiento público en enero de 2027.
El alojamiento público (GitHub Pages + backend de ranking en Cloudflare Worker) se deja para el final.

## Principios de diseño (innegociables)
- Calidad antes que cantidad. Una idea por nivel; cada pieza es imprescindible; solución única;
  nada decorativo ni "rituales".
- Todo nivel se comprueba JUGÁNDOLO (scripts de `tools/`), no solo leyéndolo.
- Preferir niveles diseñados a mano frente a generados.
- Informar con honestidad de las ideas que no funcionan.
- No recrear juegos existentes (nombre, personajes, arte, niveles).

## Reglas de trabajo
- No crear PRs salvo que se pida. Push solo a la rama de trabajo acordada.
- Nada de datos personales (nombre, email) en el juego público ni en commits.
- No poner identificadores de modelo en commits, código ni comentarios.
- Probar siempre antes de dar algo por hecho; si falla, decirlo con la salida real.

## Estructura de `torre/index.html`
- `const LEVELS = [` … `];` — un JSON por línea, sangría de 2 espacios (a veces `"name":"x"` sin espacio).
- Motor entre `// LOGIC CORE` y `// LOGIC END` (los scripts lo cargan con `eval`).
- Partidas guardadas en localStorage `torre-baldosas-v2`, **por NOMBRE de nivel → los nombres deben ser únicos**.
- Skins guardadas por ÍNDICE: las nuevas se añaden SIEMPRE al final de cada array (`SKIN.top/mid/bot`).
- Tienda: piezas con `shop:N` se compran con gemas (`save.bought`, `save.spent`, `gemWallet()`).
- Gemas: `$` escondida en hueco; `h` sobre hielo, `R` sobre vía (flotantes: se cogen al pasar por encima).
  Son opcionales y dan la 3ª estrella. 37 gemas en total (plantas -5…-90).
- Balsa (`b`, tipo `T.RAFT`): flota sobre agua. Se sube andando hacia ella desde la orilla; con ella debajo, andar hacia agua la
  mueve contigo, andar hacia tierra te baja y ella se queda. No cuenta como baldosa. Desde la balsa también se toca una palanca
  vecina y se empuja un bloque de hielo (empujar «desde el agua»). Dos balsas no se pueden subir una sobre otra.
  Orden de -178…-199 pensado para que cada zona acabe en su nivel más duro (-180 Archipiélago, -190 Faro y barca). Plantas -178…-187 balsa (-188…-190: ventiladores giratorios; -191…-193: zona «LA LINTERNA», espejo→rayo→ventilador con rayo→fuego, hechas a mano sobre plantilla + `genr.js`; -199: rayo a pedido (palanca+rayo+ventilador con rayo); -198: viento tapado (interruptor+compuerta+ventilador); -194…-197: dos soplos, aduana (balsa+portal), salto helado y cruce con atajo; mismo método; El Faro acaba con tres; desde la -181 es la zona nueva «EL MUELLE»: paleta, fondo y música propios).
- Pistas (💡): `const SOLS` = solución más corta sin gemas por nivel. Regenerar con
  `ANY=1 node tools/gensol2.js` y pegar el JSON si cambia algún nivel.
- Editor ("Taller", modo creador: tocar 5 veces el logo): categorías, deshacer/rehacer, informe de análisis,
  banco de niveles, botón ✨ Nuevo.
- PWA: `manifest.webmanifest`, `sw.js`, `icons/` (se regeneran con `tools/icons.js`).

## Herramientas (`tools/`, Node; algunas usan Playwright)
- `core.js` — carga el motor (`parseLevel`, `tryMove`). Lo usan casi todos.
- `fullplay.js` (`FROM=N`) — juega todos los niveles con su solución; debe acabar en `errors []`.
- `gensol2.js` — BFS: soluciones cortas (`ANY=1` = sin gemas, sin ANY = con todas las gemas).
- `gemgen.js A B` — busca huecos donde una gema obligue a un rodeo.
- `zapstart.js`, `edrt.js`, `hinttest.js`, `shoptest.js`, `ednew.js`, `edgem.js` — comprobaciones de rayos, editor, pistas, tienda.
- `stats.js archivo.json` — analiza niveles candidatos: nº de caminos mínimos (debe ser 1), solución, pasos, % de aciertos al azar
  y qué piezas NO son imprescindibles (quitarlas no cambia nada → decorativas).
- `genr.js plantilla.json N` — busca rellenos aleatorios de una plantilla (`?` = comodín) con solución mínima única y muchas
  decisiones; así salieron las plantas -178…-187. Luego se revisa a mano con `stats.js`. OJO: `analyze` cuenta mal si hay ciclos
  (la balsa los crea): fíate del nº de caminos mínimos, no de «sols».
- `playlv.js` (`N=195 node playlv.js`) — juega la solución de una planta con el teclado en el navegador. `evcheck.js` — qué eventos usa una solución. `genr.js` admite `need:[...]` (eventos que debe usar la solución) y `essential:true`.
- `audit.js A B` — mide la dificultad de las plantas (pasos, % de azar, trampas). `harden.js N` — busca una variante más difícil con las mismas piezas (MAXC, MINLEN y RESTRICT=1 ajustan la búsqueda). Se usó en -77, -84, -88 y -141.
- `leverscan.js` — lista niveles con la palanca a ≤3 casillas del inicio (demasiado fácil).
- `diff.js N` — proxies de dificultad (estados, % de aciertos al azar).
- Casi todos escriben salidas en el directorio actual; ejecútalos desde `tools/`.
- Hay scripts antiguos de un solo uso (`patch_*.py`, `z*.js`…) que quedan como referencia; pueden tener rutas obsoletas.

## Comprobación antes de subir cambios
1. `cd tools && FROM=1 node fullplay.js` → todo GANA, `errors []`.
2. `node zapstart.js`, `node edrt.js`, `node hinttest.js` si se tocó motor, rayos, editor o pistas.
3. Si se toca un nivel o el motor: comparar huellas con `fp.js` antes/después (solo deben cambiar los niveles tocados).

## Lanzamiento (preparado)
- El texto de «Compartir» lleva el enlace del juego (`gameUrl()`: la dirección donde esté alojado; si no, `PUBLIC_URL` en index.html).
- Botón «📸 Imagen para tu historia» en el modal de victoria: `storyCard()` dibuja un PNG 1080×1920 (planta, estrellas, pasos, tablero sin resolver, enlace) y lo comparte con la hoja nativa del móvil (si no, lo descarga). Prueba: `N=5 node tools/storytest.js`.
- Vista previa en redes (Open Graph + `torre/og.png`, se regenera con `node tools/ogimage.js`). Las etiquetas og:image/og:url llevan la dirección absoluta `https://delastreet26.github.io/michi-fit/torre/`: CAMBIARLA si el sitio acaba en otra dirección o dominio.
- Hosting: el repositorio es público y GitHub Pages ya está activado, pero sirve `main`; el juego solo está en la rama de trabajo. Falta decidir: fusionar la rama en main (PR) o repositorio nuevo solo para el juego.
- `NO_DAY_LIMIT=true` (modo pruebas): todas las plantas abiertas. Decidir el ritmo de desbloqueo antes del lanzamiento.

## Pendiente / ideas
- Celebración al desbloquear skin en el modal de victoria y ~8 skins de reto (zona con 3 estrellas, rachas de 14/30 días, etc.).
- Palanca pegada al inicio: arreglados -105 y -143 (con `tools/fixlever.js N`). Siguen así a propósito o sin arreglo posible: -142, -154, -166, -168 (mover inicio o palanca rompe la solución única); -159 y -161 ya la pulsan tarde.
- Gemas en zonas de viento y vagonetas, diseñadas a mano (p. ej. ramal opcional).
- Botón de vía que mande dos vagonetas a la vez (hoy solo manda la primera estación adyacente) y aviso en el editor.
- Poner la 🕹️ Palanca también en la pestaña Vías del editor.
- Jefes de zona: -90 (37 pasos) y -110 (30 pasos) ya reforzados con `tools/harden.js` (GROW=1 amplía el tablero). -70 ya es jefe (33 pasos, dos pisos, bloques mensajeros). Siguen flojos: -10 y los demás finales de zona de ~20 pasos. Falta un jefe para La Linterna (-200): los intentos con plantilla + genr.js (espejo+rayo+ventilador, 30+ pasos) no dieron nivel con solución única.
- Probar con gente real, decidir ritmo de desbloqueo (todo abierto vs. diario), y al final alojamiento público + ranking.
