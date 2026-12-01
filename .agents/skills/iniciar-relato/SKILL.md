---
name: iniciar-relato
description: >-
  Fija el relato activo del workspace en .cursor/relato-activo.md (backend
  notion o storyline, slug, nombre, ruta). Detecta si la obra vive en Notion o
  en el plugin StoryLine de Obsidian. El resto de skills leen ese fichero; no
  nombran obras. Úsalo al empezar, al cambiar de relato, si falta
  relato-activo.md, o cuando el usuario diga "iniciar relato", "cambia de
  relato", "relato activo" o "iniciar-relato".
---

# Iniciar Relato

Punto de entrada del pack. **Una obra activa por workspace.** Skills de análisis, contexto, copia, lectura e ilustración leen `.cursor/relato-activo.md` y no preguntan el relato si ya hay uno.

Respuesta al usuario en **español**.

## Fichero canónico

```
.cursor/relato-activo.md
```

Plantilla (YAML + una línea de ayuda):

```markdown
---
backend: <notion | storyline>
slug: <snake_case>
nombre: <título para chat y Notion>
ruta: <carpeta del relato, relativa al vault>
notion_query: <solo notion: título de la página Notion>
serie: <solo storyline: carpeta con series.json, o vacío>
---

Relato activo. Cambiar con la skill iniciar-relato.
```

- `backend`: dónde vive la obra. `notion` = caps copiados de Notion a `relatos/<slug>/`, Notion canon. `storyline` = proyecto del plugin StoryLine en Obsidian, vault única fuente.
- `slug`: minúsculas, `_`, sin tildes.
- `nombre`: título humano. En `storyline` = `title` del fichero de proyecto.
- `ruta`: relativa a la raíz del vault (`AGENTS.md`). `notion`: default `relatos/<slug>`. `storyline`: carpeta del libro (la que contiene `Scenes/`).
- `notion_query`: string para `notion-search`. Default = `nombre`.
- `serie`: carpeta padre con `series.json` (Codex compartido). Vacío si no hay serie.

Git-ignored. No commitear. No hardcodear un relato dentro de otras skills.

## Cuándo correr

| Situación | Acción |
|-----------|--------|
| Falta `.cursor/relato-activo.md` | Crear (flujo abajo) |
| Fichero sin `backend` | Detectar (paso 2) y añadirlo |
| Usuario nombra un relato distinto al activo | Sobreescribir el fichero |
| Usuario dice cambiar / iniciar / relato activo | Flujo abajo |
| Fichero existe y el mensaje no nombra otra obra | **No preguntar.** Devolver los campos y seguir |

Otras skills: primer paso = esta tabla. Si hay que crear o cambiar, hacerlo **antes** de localizar capítulos.

## Flujo

1. **Leer** `.cursor/relato-activo.md` si existe.
2. **Candidatos** en el vault:
   - `storyline`: `rg -l '^type: storyline' -g '*.md'` en el vault (excluir `.obsidian/`, `.trash/`). Cada fichero = un libro. Carpeta del libro = la que contiene `Scenes/`: la carpeta padre si se llama como el fichero, si no la hermana `<stem>/`. `serie` = primer ancestro de la carpeta del libro con `series.json`.
   - `notion`: carpetas `relatos/*/`.
   - Pista de libro abierto: `activeProjectFile` en `.obsidian/plugins/storyline/data.json` (puede estar desfasado; confirmar que existe).
3. **Resolver el relato:**
   - El usuario dio un nombre → casarlo contra `nombre` de candidatos de ambos backends. Si casa en los dos, preguntar cuál.
   - Si no, y hay fichero válido → usar esos campos. Usuario invocó solo esta skill → informar en una línea y parar. Otra skill pidió el relato → seguir con esa skill.
   - Si no: un candidato → proponerlo. Varios → listar `nombre (backend)` y preguntar. Ninguno → preguntar título y backend.
4. **Normalizar** campos según la plantilla.
5. **Carpeta** `ruta/`:
   - `notion` y no existe: `mkdir -p <ruta>/capítulos`. El resto lo crean otras skills.
   - `storyline`: nunca crear estructura a mano. Si no existe, el escritor crea el proyecto desde el plugin.
   - Si existe: no tocar contenido.
6. **Escribir** `.cursor/relato-activo.md` con la plantilla. Sobreescribir. Omitir campos que no aplican al backend.
7. **Informar:** nombre, backend, ruta, serie si hay. 2–4 líneas. No volcar el YAML al chat salvo que el usuario lo pida.

## Contrato para otras skills

Campos a usar (no re-derivar a ojo si el fichero los trae):

| Campo | Uso |
|-------|-----|
| `backend` | `storyline` → leer `.agents/skills/storyline/mapa.md` antes de tocar rutas o Notion. Manda sobre rutas y pasos Notion de la skill |
| `ruta` | Carpeta del relato |
| `nombre` | Informes, cabeceras, chat |
| `slug` | Nombres de fichero si hace falta |
| `notion_query` | `notion-search` |
| `serie` | Codex compartido (`<serie>/Codex/`) |

Raíz de paths = **raíz del vault** (`AGENTS.md`). Nunca un path absoluto de otra máquina.

Si el usuario nombra un capítulo y no un relato, y hay activo: usar el activo.

## No hacer

- Meter título, personajes o lore de una obra concreta en esta skill ni en las demás.
- Preguntar el relato en cada skill si el fichero ya existe.
- Crear `contexto_global/` vacío de dummy. Eso lo hace `build-context` / `contexto-capitulo`.
