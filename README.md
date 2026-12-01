# Grimorio

Pack de skills para escribir y revisar relatos de fantasía con agentes (Cursor, Claude Code, Copilot). Las skills son plantillas: no nombran ninguna obra. La obra activa se fija en cada workspace.

## Dónde vive cada cosa

- **Este repo**: skills (`.agents/skills/`), reglas de agente y documentación.
- **Vault de Obsidian** (ruta en [AGENTS.md](AGENTS.md)): las obras. Capítulos, notas, fichas, análisis, lecturas e ilustraciones. Nada de eso va al repo.
- **Relato activo** (`.cursor/relato-activo.md`, git-ignored): qué obra usan las skills ahora. Lo escribe `iniciar-relato`.

## Backends

Cada obra vive en uno de dos sitios. `iniciar-relato` lo detecta y lo guarda en `backend`.

```mermaid
flowchart TD
    Start["iniciar-relato"] --> Scan["Buscar en el vault"]
    Scan --> SL{"Fichero con type: storyline?"}
    Scan --> NO{"Carpeta relatos/slug?"}
    SL -- "Sí" --> StoryLine["backend: storyline"]
    NO -- "Sí" --> Notion["backend: notion"]
    StoryLine --> Rel[".cursor/relato-activo.md"]
    Notion --> Rel
```

- **`notion`**: Notion es el canon. Los capítulos se copian a `relatos/<slug>/capítulos/`. Los análisis se espejan a Notion (`guarda-analisis`). Requiere el MCP de Notion.
- **`storyline`**: plugin [StoryLine](https://community.obsidian.md/plugins/storyline) de Obsidian. El vault es la única fuente y Notion queda apagado. Las escenas viven en `Scenes/`, las fichas en `Codex/`, las ideas en `Research/`. Si la obra está en una serie, `serie` apunta a la carpeta con `series.json`.

Con `backend: storyline`, [`storyline/mapa.md`](.agents/skills/storyline/mapa.md) manda sobre rutas y pasos de Notion en cada skill. Es la fuente de verdad. Esta tabla es el resumen:

| Concepto | `notion` | `storyline` |
|---|---|---|
| Capítulo fuente | `capítulos/N.md` | `Scenes/*.md` (por `chapter`) |
| Nota de capítulo | `contexto_global/capitulos/N.md` | fichero de `notesFile` en `SceneNotes/` |
| Fichas de personaje | `contexto_global/personajes/` | `Codex/Characters/` (libro y serie) |
| Sinopsis | Notion `Roadmap` + `sinopsis.md` | `Research/Sinopsis.md` |
| Análisis | `analisis_capN.md` | `Revisiones/Análisis cap N.md` |
| Ilustraciones | `ilustraciones/N.png` | `Images/cap<N>.png` |

## Primeros pasos

1. Abre el workspace en Cursor y di «iniciar relato». Si hay una sola obra, la propone; si hay varias, te pregunta.
2. La skill escribe `.cursor/relato-activo.md` con `backend`, `slug`, `nombre`, `ruta`, `serie` (solo StoryLine) y `notion_query` (solo Notion).
3. A partir de ahí, el resto de skills leen ese fichero. No preguntan la obra otra vez.

Para cambiar de obra, di «cambia de relato».

## Skills

### Arranque

- **`iniciar-relato`**: fija o cambia el relato activo. Frase: «iniciar relato», «cambia de relato».

### StoryLine

- **`storyline`**: gestiona un libro del plugin StoryLine. Cuatro modos:
  - *Auditar*: revisa escenas, Codex y Research. Frase: «audita el proyecto», «qué me falta».
  - *Metadatos*: rellena `synopsis`, `pov`, `characters`, `tags`, `conflict`, `intensity`… desde la prosa. Frase: «rellena metadatos».
  - *Planificar*: pasa el plan de capítulos a escenas. Frase: «planifica las escenas».
  - *Cómo hago*: resuelve dudas del plugin. Frase: «cómo hago X en StoryLine», «corkboard», «Codex».

### Contexto

- **`contexto-capitulo`**: crea o actualiza la nota de un capítulo. Frase: «guarda el contexto del capítulo».
- **`build-context`**: fusiona las notas de capítulo en `contexto_global/`. Frase: «actualiza el contexto».

### Análisis y lectura

- **`chapter-editor`**: análisis editorial de un capítulo, con nota /10. Frase: «analiza este capítulo», «feedback del capítulo».
- **`chapter-reader`**: lectura de un capítulo como lector (modos beta y aficionado). Frase: «lee el capítulo como lector».
- **`fantasy-reader`**: lectura de relato completo como lector. Frase: «lee el relato como lector».
- **`capitulo-revisado`**: reescribe un capítulo hacia 8/10 con redline. Frase: «capítulo revisado», «redline».

### Plan de obra

- **`sinopsis`**: afila el storyboard de la obra con preguntas en rondas. Frase: «sinopsis», «storyboard».
- **`sugerencia-capitulos`**: reparte el plan en capítulos y marca el ritmo. Frase: «sugerencia de capítulos», «ritmo de capítulos».

### Notion (solo `backend: notion` o migración)

- **`copia-capitulos`**: exporta los capítulos de una página Notion a `.md`. Frase: «copia capítulos».
- **`copia-pagina`**: exporta una página Notion a `.md`. Frase: «copia página».
- **`guarda-analisis`**: sube los análisis locales a Notion como toggles. Frase: «sube el análisis».

### Ilustración

- **`riso-illustration`**: ilustración con estética risografía a partir de un capítulo. Frase: «ilustra el capítulo».

### Craft (`.agents/skills/recursos-escritura-creativa/`)

Material de escritura basado en Sanderson. Entrada: `recursos-escritura-creativa`, que carga el pilar pedido.

- **PPR**: `ppr-promesa` (tono, arco), `ppr-progreso` (hitos, page turner), `ppr-recompensa` (pago), `ppr-trama` (esquema y arquetipos).
- **`personaje`**: escalas, motivación, límites.
- **`caracterizacion`**: diálogo, descripción, acción, introspección.
- **`mundo`**: entrega, construcción, consistencia.
- **`leyes-magia`**: leyes de magia (cero, primera, segunda, tercera).
- **`humor-finales`**: humor, finales y guía de revisión.

Frase de disparo: «grill» o «evalúa» más el pilar (por ejemplo, «grill de la magia» o «evalúa el personaje»). Cada pilar lleva su propio `SKILL.md`.

### Publicación (`.agents/skills/recursos-escritura-creativa/publicacion/`)

Del manuscrito terminado al lector, según Sanderson (publicación tradicional y autopublicación). Grill o evaluación a nivel de relato. Con un solo pilar se usa su skill; con varios, la orquestadora `publicacion`.

- **`publicacion-via`**: tradicional, autoedición, híbrido o editorial pequeña; anticipo, regalías, contrato. Frase: «vía de publicación», «tradicional o autoedición».
- **`publicacion-envio`**: agente o envío directo, carta de presentación, muestras, señales de alarma. Frase: «agente literario», «carta de presentación».
- **`publicacion-autoedicion`**: calidad externa, plataformas, precio, anuncios, estafas. Frase: «autopublicar», «Kindle Unlimited».
- **`publicacion-promocion`**: siguiente libro, libreros y firmas, web, lista de correo, redes. Frase: «promoción del libro», «lista de correo».

Envío y autoedición dependen de tener la vía decidida: si falta, la orquestadora empieza por `via`. Escribe `publicacion.md` (plan), `carta_presentacion.md` (si el grill de envío la redacta) y `analisis_publicacion.md` (informe). `revisiones` (en `humor-finales`) apunta aquí cuando el manuscrito está listo.

### Referencias compartidas

No son skills: las leen otras skills.

- [`wikilinks.md`](.agents/skills/wikilinks.md): sintaxis de enlaces Obsidian.
- `reader-lens.md`: qué puede y qué no puede leer un lector.

## Flujo típico

1. «Iniciar relato» y elige la obra.
2. Escribe en el vault (StoryLine) o en Notion.
3. «Audita el proyecto» (`storyline`) o «rellena metadatos» para tener escenas bien etiquetadas.
4. Tras cada capítulo: «guarda el contexto del capítulo» (`contexto-capitulo`).
5. «Analiza este capítulo» (`chapter-editor`) y, si quieres, «lee el capítulo como lector» (`chapter-reader`).
6. Cada cierto tiempo: «actualiza el contexto» (`build-context`).
7. Manuscrito terminado: revisión de relato (`revisiones`) y después «publicación» (`publicacion`) para decidir vía, envío o autoedición y promoción.

## Estructura del repo

```
.agents/skills/           skills del pack (una carpeta por skill)
  storyline/              backend StoryLine: mapa.md, plugin.md
  recursos-escritura-creativa/   craft Sanderson y publicación (publicacion/)
.cursor/
  rules/                  reglas (git-ignored): relato activo, AI Hub
  mcp.json                MCP de Notion
.github/
  copilot-instructions.md instrucciones para Copilot
  mcp.json                MCP de Notion
evals/                    evaluación de skills: casos, overlay y ejecuciones (sin uso documentado todavía)
fuentes_privadas/         material privado, ignorado por git
AGENTS.md                 ruta del vault y reglas de rutas
```

## Configuración

- **MCP de Notion**: en `.cursor/mcp.json` y `.github/mcp.json`. Solo hace falta para el backend `notion`.
- **Plugin StoryLine**: probado con la versión 1.11.8. Requiere Obsidian 1.12.7 o superior.
- **Notion en StoryLine**: no se usa. No hace falta conectar el MCP para ese backend.
