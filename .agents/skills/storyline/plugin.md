# StoryLine: qué hace cada pieza

Referencia para aconsejar. Doc completa del plugin: embebida en `.obsidian/plugins/storyline/main.js` del vault (buscar `# StoryLine — Obsidian Plugin for Writers`). Versión: `manifest.json`. Si una pregunta no se resuelve aquí, leer esa doc antes de responder.

## Campo → vista que lo enciende

Una vista vacía casi siempre = campo vacío. Diagnosticar por aquí.

| Campo de escena | Lo usa | Sin él |
|---|---|---|
| `status` (`idea` → `outlined` → `draft` → `written` → `revised` → `final`) | Board por estado, progreso, color | Todo cuenta como idea |
| `act`, `chapter`, `sequence` | Board por acto/cap, Manuscript, Navigator | Orden roto |
| `chronologicalOrder` | Timeline (orden de historia vs lectura) | Timeline = orden de lectura |
| `pov`, `characters` | Swimlanes, heatmap personaje × cap, panel del personaje, huecos de aparición | Personaje «no aparece» |
| `location` | Swimlanes por lugar, cobertura de mundo | — |
| `tags` | **Plotlines** (cada tag = una línea del metro) | Plotlines vacío |
| `conflict` | Pacing Coach: escenas largas sin conflicto | Todas marcadas |
| `intensity` (-10…+10) | Curva de tensión, curva por personaje | Curva plana |
| `emotion` | Color por emoción | — |
| `setup_scenes`, `payoff_scenes` | Setup & Payoff Map, aviso de setups sin pagar | Sin avisos |
| `storyDate`, `storyTime` | Timeline con fechas | — |
| `timeline_mode` (`linear`, `flashback`, `flash_forward`, `parallel`, `frame`, `simultaneous`, `timeskip`, `dream`, `mythic`, `circular`), `timeline_strand` | Timeline no lineal | — |
| `codexLinks` | Codex en Inspector y Plotgrid | — |
| `beatsheet` | Beats de plantilla (Save the Cat, Hero's Journey…) | — |
| `synopsis` | Tarjetas, Info tab, export de outline | Tarjetas mudas |
| `notes` | Inspector: nota editorial corta | — |
| `target_wordcount` | Barra de progreso por escena | Usa el defecto de Settings |

Tags ≠ lugares ni personajes: meter `Orzas` en `tags` crea una plotline falsa. Lugar → `location`; personaje → `characters`; tag → hilo o tema.

## Vistas (Ctrl+Shift+1–7)

- **Board**: kanban por acto, cap, estado o campo custom. Multi-select para editar en bloque. Modo **Corkboard**: notas adhesivas en `Notes/`, imágenes, «Convert to scene».
- **Plotgrid**: escenas × hilos en tabla. Auto-Note crea nota del corkboard al escribir en celda vacía.
- **Timeline**: cronología, swimlanes por POV/personaje/lugar/plotline.
- **Plotlines**: mapa de metro de tags a lo largo de las escenas.
- **Manuscript**: todo el libro en un scroll editable. Plain Text, Lock Links, Focus Mode.
- **Codex**: Characters, Locations y categorías custom. Relationship map, story graph, «Referenced By», aliases, exclude terms, change detection.
- **Stats**: metas, sprint, historial, progreso, heatmap personaje × cap, setup/payoff, ritmo y tensión, prosa (legibilidad, frecuencia), **Echo Finder** (frases repetidas), **Plot hole detection** (avisos).
- **Navigator** (sidebar): buscar, filtrar por plotline, fijar escenas, progreso.
- **Scene Details** (sidebar): Inspector de la escena abierta.
- **Research** (sidebar): `note`, `webclip`, `image`, `question` (badge rojo con abiertas, botón Resolve). Auto-suggest por personajes/lugar/tags de la escena activa.

## Utilidades que conviene conocer

- **Series**: Codex compartido en la serie; entidades «book-only» con clic derecho → Demote / Restrict. Requiere Settings → Files & Links → «Automatically update internal links» ON.
- **Snapshots** de vista (`System/Snapshots/`) antes de reordenar a lo grande.
- **Archive**: clic derecho en escena → archivar; restaurar desde Board.
- **Custom Scene Fields** (Settings): campos propios del método (función Story Grid, beat, promesa PPR…). Agrupables y filtrables en Board.
- **Beat Sheet Templates**: andamiar actos con beats nombrados.
- **Filter presets**: guardar filtros de uso frecuente.
- **Export**: Markdown, JSON, CSV, HTML, PDF, DOCX; outline o manuscrito.
- **Synchronize scene filenames from metadata**: normaliza nombres de `Scenes/` con preview.
- **Scrivener import**.
- Atajos: `Ctrl+Shift+N` escena nueva, `Ctrl+Shift+E` exportar.
