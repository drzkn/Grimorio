# Mapa StoryLine

Adaptador del pack cuando `.cursor/relato-activo.md` trae `backend: storyline`. **Manda sobre** rutas, pasos Notion y pie de wikilinks de cualquier skill. Lo que no aparece aquí, igual que en backend `notion`.

Raíz de paths = vault (`AGENTS.md`). `<ruta>` = carpeta del libro. `<serie>` = carpeta con `series.json` (vacío si el libro no está en serie).

## Layout

```
<serie>/
  series.json            ← bookOrder
  Codex/                 ← Codex compartido de la serie
  <libro>/               ← <ruta>
    <libro>.md           ← proyecto (type: storyline). A veces vive al lado de <ruta>, no dentro
    Scenes/              ← capítulos / escenas (type: scene)
    SceneNotes/          ← nota de cada escena (frontmatter notesFile)
    Notes/               ← sticky notes del corkboard
    Research/            ← type: research
    Codex/               ← Codex propio del libro: Characters/, Locations/, <Categoría>/
    Images/              ← imágenes del libro
    Archive/             ← escenas cortadas. Fuera de toda lectura
    System/              ← JSON del plugin
    Exports/
```

## Concepto → fichero

| Concepto Grimorio | Backend `notion` | Backend `storyline` |
|---|---|---|
| Capítulo fuente | `capítulos/N.md` | `Scenes/*.md` con `chapter: N` (ver «Leer capítulos») |
| Nota de cap (`contexto-capitulo`) | `contexto_global/capitulos/N.md` | Fichero de `notesFile` de esa escena. Si falta: `SceneNotes/<title> - Notes.md` y escribir `notesFile` |
| Fichas de personaje | `contexto_global/personajes/` | `Codex/Characters/` del libro **y** de `<serie>` |
| Lugares, magia, culturas… | `contexto.md` / merge | `Codex/Locations/`, `Codex/<Categoría>/` (libro y serie) |
| `resumen.md` | `contexto_global/` | `Research/Resumen.md` |
| `contexto_historia.md` | `contexto_global/` | `Research/Contexto de la historia.md` |
| `tono_narrador.md` | `contexto_global/` | `Research/Tono y voz.md` |
| `contexto.md` (página de la obra) | `<ruta>/contexto.md` | Cuerpo del proyecto `<libro>.md` = premisa del autor. Leer, no reescribir |
| Sinopsis (canon del plan) | Notion `Roadmap` + `sinopsis.md` | `Research/Sinopsis.md`. Única copia, canon |
| `sugerencia_capitulos.md` | `<ruta>/` | `Research/Sugerencia de capítulos.md` |
| Análisis editor | `analisis_capN.md` | `Revisiones/Análisis cap N.md` |
| Lecturas | `lectura/*.md` | `Revisiones/Lectura <modo> cap N.md`, `Revisiones/Lectura <modo> relato.md` |
| Redline (`capitulo-revisado`) | Notion toggle | `Revisiones/Capítulo revisado cap N.md` |
| Ilustraciones | `ilustraciones/N.png` | `Images/cap<N>.png` (incrementar `-2`, `-3`) |
| Plan de publicación (`publicacion`) | `<ruta>/publicacion.md` | `Research/Publicación.md` |
| Carta de presentación (`publicacion-envio`) | `<ruta>/carta_presentacion.md` | `Research/Carta de presentación.md` |
| Informe de publicación | `<ruta>/analisis_publicacion.md` | `Revisiones/Análisis publicación.md` |
| Versión del manuscrito (`revision.md`) | `<ruta>/revision.md` | `Research/Revisión.md` (el texto son las escenas; este fichero es la guía de fase) |
| PPR por hilo (`promesas.md`) | `<ruta>/promesas.md` | `Research/Promesas.md` |
| Esquema y arquetipos (`esquema.md`) | `<ruta>/esquema.md` | `Research/Esquema.md` |

`Revisiones/` lleva ficheros sin `type:` en el frontmatter: el plugin los ignora y no ensucian vistas. Crear la carpeta si falta.

Los documentos de publicación van en `Research/` sin `type: research`: el plugin no los muestra en la barra lateral Research, así que no se mezclan con las notas de trabajo. Para verlos en el plugin, añadir `type: research` y `researchType: note`.

## Notion: apagado

Backend `storyline` = vault única fuente. Saltar todo paso Notion: búsqueda, fetch, espejo `guarda-analisis`, corrección en página Notion, volcado de `Roadmap`. Donde una skill diga «canon = Notion», canon = el fichero de la tabla.

- `guarda-analisis`: no aplica. En su lugar, «Feedback al plugin» (abajo).
- `copia-capitulos` / `copia-pagina`: solo como migración Notion → StoryLine, si el usuario la pide. Destino según la tabla, frontmatter según «Escribir».
- `sinopsis`: invariante de dos copias → una copia (`Research/Sinopsis.md`).

## Leer capítulos

1. Glob `<ruta>/Scenes/*.md`. Descartar `inactive: true`. `Archive/` nunca.
2. Orden de lectura: `act` → `chapter` → `sequence`. Orden interno de la historia: `chronologicalOrder` (puede diferir; flashbacks).
3. «Capítulo N» = escenas con `chapter: N`, en orden de `sequence`. Varias escenas = un capítulo; leerlas juntas. Si ninguna escena tiene `chapter`, usar `sequence` y avisar.
4. Prosa = cuerpo tras el frontmatter. Quitar `%%comentarios%%` y líneas de imagen `![[…]]` antes de analizar o contar.
5. `synopsis`, `conflict`, `pov`… son metadatos de autor, no prosa. Lector (`chapter-reader`, `fantasy-reader`) no los lee: spoilean igual que una sinopsis.

## Escribir

- Editar ficheros directamente; Obsidian recarga solo. Preservar orden y claves del frontmatter que no se tocan.
- **Del plugin, intocables:** `wordcount`, `charcount`, `created`, `bookId`, `seriesUuid`, todo `System/*.json`, `series.json`, `board.json`. Al editar, actualizar `modified` (fecha `YYYY-MM-DD`).
- Nunca renombrar ni mover ficheros de `Scenes/` (rompe `notesFile`, setup/payoff, corkboard). Para normalizar: comando del plugin «Synchronize scene filenames from metadata».
- Referencias en frontmatter (`pov`, `location`, `characters`, `setup_scenes`, `payoff_scenes`): copiar el formato que ya usa el proyecto (texto plano `Gydu` o `"[[Gydu]]"`). Nombre = nombre exacto del fichero de Codex o `title` de la escena.
- Research nuevo:

```yaml
---
type: research
researchType: note        # note | question | webclip | image
title: <título>
tags: []
created: YYYY-MM-DD
modified: YYYY-MM-DD
---
```

  `question` lleva además `resolved: false`.

- Codex nuevo: `type: character` / `type: location` / `type: <categoría en minúscula>` + `name:`. Personaje solo de este libro → `<ruta>/Codex/`. Compartido o ya existente en serie → `<serie>/Codex/`. Entrada existente: editar donde esté.

## Merge en el Codex (`build-context`)

Fichas de personaje = `Codex/Characters/<Nombre>.md`. Campos nativos cortos en frontmatter: `role`, `occupation`, `appearance`, `personality`, `goal`, `belief`, `misbelief`, `fears`, `flaws`, `strengths`, `relations`. Resto de la plantilla de ficha → cuerpo, en secciones. Lugares: `description`, `atmosphere`, `significance`, `world`, `parent`.

- Sección «Aparece en» sobra: el panel del plugin la saca del campo `characters` de cada escena. Mantener ese campo exacto.
- Cabecera «Capítulos incluidos» de los ficheros de merge: en el cuerpo, como hoy.
- Tras editar una entrada de Codex, el plugin marca escenas que la citan («change detection»). Avisar al escritor: revisar y pulsar **Mark as reviewed**.

## Feedback al plugin

Lo que en Notion era espejo, aquí es metadato visible en las vistas:

| Origen | Destino |
|---|---|
| Veredicto de `chapter-editor` | Campo `notes` de cada escena del cap: una línea («7/10 · falta tensión en el tramo medio · ver [[Revisiones/Análisis cap N]]») |
| Agujero / contradicción / pregunta abierta | `Research/<pregunta corta>.md`, `researchType: question`, `resolved: false`, tags = hilo |
| Hilo plantado / pagado (nota de cap) | `setup_scenes` / `payoff_scenes` en las escenas implicadas, si el escritor confirma |

`notes` pisa el valor previo solo si lo escribió el pack (empieza por `N/10 ·`). Si no, añadir al final tras ` · `.

## Wikilinks

`wikilinks.md` vale salvo:

- **Sin pie `## Relacionado` en `Scenes/`**: el plugin lo cuenta como palabras y lo exporta al manuscrito. Relaciones = frontmatter (`characters`, `location`, `notesFile`). El pie sí va en la nota de `SceneNotes/`.
- Formato de enlace = el del proyecto: `[[Codex/Characters/Gydu|Gydu]]`, `[[SceneNotes/Capítulo 1|Capítulo 1]]`. Si el nombre existe en dos libros, ruta más larga hasta que sea única.
- Primera mención en prosa: el Link Scanner ya detecta nombres en texto plano. Enlazar solo si el capítulo ya trae enlaces inline; si no, dejar el texto limpio.
