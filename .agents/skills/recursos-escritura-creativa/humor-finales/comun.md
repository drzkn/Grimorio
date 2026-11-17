# Humor y finales — reglas de familia

Protocolo: [grill-protocol.md](../grill-protocol.md). Mapa: [index.json](../index.json). Persist: [plantillas.md](plantillas.md). Orquestadora: [SKILL.md](SKILL.md). Al persistir: skill `wikilinks`.

## Capas

| Path | Qué es | Dueño |
|------|--------|-------|
| `<ruta>/humor-finales.md` | Canon humor + mapa de cierre | Grill `humor` y/o `finales` |
| `<ruta>/revision.md` | Guía jerárquica, versión, alfa/beta | Grill `revisiones` |
| `<ruta>/promesas.md` | Tono, arcos, pagos | PPR. Solo lectura |
| `sinopsis.md`, `esquema.md` | Plan | Solo lectura |
| `analisis_humor_finales.md` / `_cap{N}.md` | Evaluación humor/finales | Evaluar |
| `analisis_revision.md` | Evaluación proceso | Evaluar `revisiones` |

## Entrada

Opciones: `Humor`, `Finales`, `Revisiones`. Enunciado: «¿Qué pilares quieres trabajar?». **Revisiones evaluar:** relato por defecto; cap solo si piden limitar retoques.

`foco` ⊆ {`humor`, `finales`, `revisiones`}.

### Dependencias

`finales` grill: avisar si no hay `promesas.md`, `sinopsis.md` ni arcos en texto. Ofrecer PPR o ronda mínima de tramas.

Grill multi: **humor → finales → revisiones** (revisiones no reabre humor/finales ya confirmados).

## Semilla (grill)

1. `humor-finales.md`.
2. `revision.md` si `revisiones` en foco.
3. `promesas.md`, `sinopsis.md`, `esquema.md`.
4. `contexto_global/`, caps.
5. Mensaje del escritor.
6. Sin semilla: una pregunta según pilar («¿función del humor?» / «¿cierre?» / «¿versión del borrador?») y parar.

## Fuentes (evaluar)

Cap / relato según protocolo. Más: `humor-finales.md`, `revision.md`, `promesas.md`. No tocar canon en evaluar sin permiso.

## Tope grill

Tono cómico global, mapa de clímax, muertes con peso, fases de revisión. Prosa de cap: `chapter-editor`. Promesas: PPR.

## Merge `humor-finales.md`

| Pilar | Secciones |
|-------|-----------|
| `humor` | `## Humor` |
| `finales` | `## Finales` |

Nuevo → plantilla. Fechas.

## Merge `revision.md`

Solo `revisiones`: `## Versión objetivo`, `## Guía de revisión`, `## Siguiente fase`, `## Riesgos de proceso`.

## Merge informe humor/finales

- `analisis_humor_finales_cap{N}.md` / `analisis_humor_finales.md`
- Solo `## Humor` y/o `## Finales` del foco.
- `guarda-analisis` (`Humor y finales — Cap {N}` o `Humor y finales — Relato`).

## Merge informe revisiones

Solo `analisis_revision.md`. Clave Notion: `Revisión — Relato`. Luego `guarda-analisis`.

## Pregunta PPR

Tras grill de `finales` que alteró cierre o pagos: «¿Siguiente paso?» — **PPR** | **parar**. Una vez al final.

## No hacer (humor-finales)

- Reescribir `promesas.md` desde grill de finales.
- Grillar tipos de pago PPR solos → leer `recompensa/SKILL.md`.
- Sustituir `chapter-editor` o diálogo salvo una línea de enlace.
- Evaluar revisiones con nota de cap como clímax (proceso = relato).
- Lo de `grill-protocol.md`.

## Relación

| Skill | Uso |
|-------|-----|
| PPR / recompensa | Promesas y pagos |
| `caracterizacion-dialogo` | Forma del diálogo (`dialogo/SKILL.md`) |
| `personaje` | Escalas, muerte, partir POV |
| `guarda-analisis` | Tras informe |
| `chapter-editor` | Prosa de capítulo |
