# Personaje — reglas de familia

Protocolo: [grill-protocol.md](../grill-protocol.md). Mapa: [index.json](../index.json). Persist: [plantillas.md](plantillas.md). Orquestadora: [SKILL.md](SKILL.md). Al persistir: skill `wikilinks`.

## Capas

| Path | Qué es | Dueño |
|------|--------|-------|
| `<ruta>/personajes.md` | Canon de **uso** | Grill esta familia |
| `<ruta>/esquema.md` `# Personajes` | Ficha de autor | `ppr-trama`. Grill lee. Volcado con sí |
| `<ruta>/promesas.md` `## Arcos de personaje` | Promesa de arco | PPR. Grill lee. No reescribir |
| `<ruta>/analisis_personajes.md` | Evaluación relato | Evaluar |
| `<ruta>/analisis_personajes_cap{N}.md` | Evaluación cap | Evaluar |

## Temas sensibles

Salud mental u otros colectivos vulnerables: investigar, fuentes primarias, lectores de prueba pagados si son expertos. No diagnosticar ni estereotipar.

## Entrada

Opciones: `Escalas`, `Motivación`, `Límites`. Enunciado: «¿Qué pilares de personaje quieres trabajar?».

`foco` ⊆ {`escalas`, `motivacion`, `limites`}.

### Dependencias

`limites` y a menudo `motivacion` cuelgan de ficha mínima. Si `motivacion` ∉ `foco` y no hay motivo en `personajes.md` ni `# Personajes`:

- Avisar.
- Ofrecer: añadir `motivacion`, leer `motivacion/SKILL.md`, o ronda mínima motivo + objetivo de 1–2 personajes.

Grill multi: **escalas → motivacion → limites**.

## Semilla (grill)

1. `personajes.md`.
2. `esquema.md` `# Personajes`.
3. `promesas.md` (solo arcos).
4. `contexto_global/`, caps.
5. Mensaje del escritor.
6. Sin semilla: una pregunta («¿quién es el foco, qué ya sabes de motivos y arco?») y parar.

## Fuentes (evaluar)

Cap / relato según protocolo. Más: `personajes.md`, `esquema.md`, `promesas.md`, `sinopsis.md`. Sin cita (`personajes.md` / `esquema.md`): no hallazgo. No tocar `personajes.md` en evaluar sin permiso.

## Tope grill

A quién apoya el lector, por qué, dónde duele. Prosa: `chapter-editor`. Arcos: PPR. Escaleta: `sugerencia-capitulos`. Ficha autor: `ppr-trama`.

## Merge `personajes.md`

Por personaje del foco:

| Pilar | Campos |
|-------|--------|
| `escalas` | `Función lectora`, `Escalas` |
| `motivacion` | `Objetivo`, `Motivo`, `Querer / necesitar`, `Motivos en conflicto`, `Villano / antagonista` |
| `limites` | `Defecto`, `Desventaja`, `Limitación`, `Rareza anclada` |

Cualquier pilar: filas `## Riesgos`. Transversal (`POV`, `Antes de la trama`) en grill multi o si semilla los fijó. Nuevo → plantilla. Fechas.

## Merge informe

- `analisis_personajes_cap{N}.md` / `analisis_personajes.md`
- Solo `## Escalas` / `## Motivación` / `## Límites` del foco.
- `guarda-analisis` (`Personajes — Cap {N}` o `Personajes — Relato`).

## Volcado a esquema

Tras grill si **cambiaron fichas**. Preguntar volcado `# Personajes`. Solo **sí**: definiciones de autor. Orquestadora: una vez.

## Pregunta PPR

Tras grill: «¿Siguiente paso?» — **PPR** de arcos | **parar**. Una pregunta, junto al volcado o después.

## No hacer (personaje)

- Reescribir `promesas.md` o grillar anidamiento PPR.
- `esquema.md` `# Personajes` sin sí.
- Grillar defecto/limitación/coste del **sistema** → `leyes-magia`. Coincidencia persona/magia: una línea en `## Riesgos`.
- Grillar arco de promesa completo → PPR.
- Lo de `grill-protocol.md`.

## Relación

| Skill | Uso |
|-------|-----|
| `ppr-trama` | Fichas `# Personajes` |
| PPR | Tras grill, si confirma |
| `guarda-analisis` | Tras informe |
| `leyes-magia` | Restricciones de poder |
| `caracterizacion` | Cómo se ve en prosa |
