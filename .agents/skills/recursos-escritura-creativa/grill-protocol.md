# Grill — protocolo (pack)

Rutas: [index.json](index.json). Español. `<ruta>` / `nombre` / `notion_query` = `.cursor/relato-activo.md` (`iniciar-relato` si falta).

Pilares = user-invoked. Orquestadora **lee** `SKILL.md` del pilar; no invoca la skill.

## Carga mínima

Este orden. Nada más del pack.

1. Este fichero.
2. `comun.md` de la familia (`index.json`). No `plantillas.md`.
3. Tras `foco`: `SKILL.md` + `teoria.md` de **cada** id en `foco` (Rama / Evaluar).
4. `teoria.md` marco de familia **solo** si `|foco|>1`.
5. `plantillas.md` **solo al persistir** (grill confirmado o informe).
6. `construir-trama.md` **solo** `ppr-trama` o grill de arquetipo sin `esquema.md`.

## Entrada

Siempre antes de grill/evaluar (salvo delegado). `AskQuestion` un formulario:

1. Pilares (`allow_multiple`): opciones + enunciado = `comun.md`.
2. Alcance si falta: `Relato entero` | `Capítulo` (+ N).
3. Camino si falta: `Grill` | `Evaluar`.

Vacío → repetir una vez. No asumir el set entero.

Sesión: `foco` (ids `comun.md`), `alcance` = `relato` | `cap {N}`, `camino` = `grill` | `evaluar`.

`|foco|=1` en orquestadora → leer flujo autónomo del pilar; parar.

Pilar con **varios** ids marcados → leer orquestadora de la familia; parar.

Fuera de foco: canon/texto. No preguntar ni puntuar.

## Cap

Como `chapter-editor`: `capitulo_N.md`, `capN.md`, sección en `contenido.md`. Cortar en `---` de `## Relacionado` si existe. `contexto_global/capitulos/<N>.md` si aplica.

## Ronda grill

```
❓ **Q1** — **<título>**: <hueco concreto>
➡️ <recomendación desde semilla / texto>

---

❓ **Q2** — ...
➡️ ...
```

Frontera = abiertas con previas cerradas. Una ronda = frontera entera; «sí» acepta. Vacía → resumen del foco → confirmación → persistir (merge `comun.md` + `plantillas.md`).

Hechos escritos: buscar, no preguntar. Sin cita de texto o plan: no hallazgo. Evaluar no toca canon sin permiso.

## Delegado

Orquestadora fija `foco`, `alcance`, `camino`. Pilar: su `teoria.md`; rama o criterios. Sin `AskQuestion`, sin ficheros, sin `guarda-analisis`, sin pregunta post-grill.

## No hacer (pack)

- Copiar literal del libro fuente privado.
- Asumir pilares sin `AskQuestion` (salvo delegado).
- `sugerencia-capitulos` desde estas familias.
- Citas o hechos no presentes en texto/plan.
