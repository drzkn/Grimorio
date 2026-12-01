---
name: storyline
description: >-
  Gestiona un relato escrito con el plugin StoryLine de Obsidian (escenas,
  SceneNotes, Codex, Research, series) y enseña a sacarle partido. Audita el
  proyecto, rellena metadatos de escena desde la prosa, vuelca el plan a
  escenas y responde «¿cómo hago X en StoryLine?». Úsalo cuando el usuario
  diga "storyline", "audita el proyecto", "rellena metadatos", "plotlines
  vacío", "Codex", "corkboard", o pregunte por una vista o función del plugin.
  Las demás skills adaptan rutas con mapa.md cuando backend = storyline.
---

# StoryLine

Respuesta en **español**. Relato = skill `iniciar-relato`. Si `backend` no es `storyline`, decirlo en una línea y parar.

Referencias:

- [`mapa.md`](mapa.md): rutas, lectura, escritura, Notion apagado. **Leer siempre primero.**
- [`plugin.md`](plugin.md): qué campo enciende qué vista, vistas, utilidades. Leer en modos Auditar, Metadatos y Cómo hago.

## Modos

| El usuario pide | Modo |
|---|---|
| Revisar el proyecto, «qué me falta», vista vacía | Auditar |
| Rellenar / actualizar metadatos de un cap o del libro | Metadatos |
| Pasar sinopsis o sugerencia de capítulos al Board | Planificar |
| Cómo se hace algo en el plugin | Cómo hago |

Sin modo claro: Auditar.

## Auditar

Solo lectura. Recorrer **todas** las escenas activas, todo el Codex (libro + serie) y todo `Research/`.

1. Por escena, campos vacíos de la tabla de `plugin.md`: `status`, `chapter`, `pov`, `characters`, `location`, `tags`, `synopsis`, `conflict`, `intensity`, `notesFile` (y si el fichero existe).
2. Higiene:
   - `tags` que son lugares o personajes (coinciden con un fichero de Codex).
   - Nombres en `pov` / `characters` / `location` sin ficha en Codex, y fichas sin escenas.
   - Entradas de Codex sin `type:` o con `type` que no casa con su carpeta.
   - `setup_scenes` sin `payoff_scenes` correspondiente.
   - Research `question` con `resolved: false`.
   - `chronologicalOrder` repetido o todo a 0 con `sequence` distinto (Timeline inútil).
3. Informe en chat: tabla escena × huecos, lista de higiene, y **3 acciones** con más retorno, cada una con la vista que se enciende («rellenar `tags` → Plotlines muestra los hilos»).
4. Ofrecer modo Metadatos para los huecos. No escribir sin confirmación.

Hecho = cada escena activa y cada entrada de Codex revisada; el informe dice cuántas.

## Metadatos

Rellenar frontmatter de escenas desde la prosa. Un cap o todo el libro.

1. Leer escenas (`mapa.md` → «Leer capítulos») y su nota de `SceneNotes/` si existe. Leer Codex para nombres exactos.
2. Proponer por escena: `synopsis` (2–4 frases, sin juicio), `pov`, `characters`, `location`, `tags` (hilos y temas, reutilizando los existentes antes de crear), `conflict` (una frase: quién quiere qué y qué lo impide), `emotion`, `intensity` (-10…+10, relativa a las demás escenas), `chronologicalOrder` si el texto marca saltos. `setup_scenes` / `payoff_scenes` solo con cita de ambos extremos.
3. Mostrar tabla escena × campo con valor actual → propuesto. Solo cambios.
4. Confirmación del escritor. Puede aceptar todo, por campo o por escena.
5. Escribir según `mapa.md` → «Escribir». Valores que el escritor ya puso: no pisarlos sin confirmar uno a uno.
6. Informar: escenas tocadas, campos, y qué vista mirar ahora.

## Planificar

Volcar plan a escenas para que Board, Plotlines y Timeline lo muestren.

1. Fuente: `Research/Sinopsis.md` y, si existe, `Research/Sugerencia de capítulos.md`. Sin plan → proponer skill `sinopsis` y parar.
2. Por cap planificado sin escena: proponer escena nueva `status: idea` (beat suelto) u `outlined` (cap con ruta clara), `title`, `act`, `chapter`, `sequence` tras la última, `synopsis` = el beat, `tags` = hilos. Cuerpo vacío.
3. Confirmación. Crear en `Scenes/<title>.md` con el frontmatter de escena del proyecto (`type: scene`, mismas claves que las existentes).
4. Nunca tocar escenas ya escritas (`draft` o más). Si el plan choca con una, listarla.

## Cómo hago

1. Buscar en `plugin.md`. Si no está o la duda es de detalle, leer la doc embebida (ruta en `plugin.md`).
2. Responder con pasos concretos (vista, botón, comando, ajuste) y, si aplica, qué campo hace falta rellenar.
3. Si la respuesta depende de su proyecto, mirar sus ficheros antes de contestar.

## Límites

- `System/*.json` y campos del plugin: solo lectura (`mapa.md`).
- Juicio literario, nota /10, lectura de lector: no es esta skill. Derivar a `chapter-editor`, `chapter-reader`, `fantasy-reader`.
