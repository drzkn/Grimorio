# Mundo — reglas de familia

Protocolo: [grill-protocol.md](../grill-protocol.md). Mapa: [index.json](../index.json). Persist: [plantillas.md](plantillas.md). Orquestadora: [SKILL.md](SKILL.md). Al persistir: skill `wikilinks`.

## Capas

| Path | Qué es | Dueño |
|------|--------|-------|
| `<ruta>/mundo.md` | Canon de **uso** | Grill esta familia |
| `<ruta>/esquema.md` `# Ambientación` | Enciclopedia de autor | `ppr-trama`. Grill lee. Volcado con sí |
| `<ruta>/contexto.md` | Canon del autor | Semilla **solo lectura**. No `build-context` |
| `<ruta>/analisis_mundo.md` | Evaluación relato | Evaluar |
| `<ruta>/analisis_mundo_cap{N}.md` | Evaluación cap | Evaluar |

## Entrada

Opciones: `Entrega`, `Construcción`, `Consistencia`. Enunciado: «¿Qué pilares de mundo quieres trabajar?».

`foco` ⊆ {`entrega`, `construccion`, `consistencia`}.

### Dependencias

Entrega y consistencia cuelgan de mundo mínimo. Si `construccion` ∉ `foco` y no hay presupuesto/elementos en `mundo.md` ni `# Ambientación` ni `contexto.md`:

- Avisar.
- Ofrecer: añadir `construccion`, leer `construccion/SKILL.md`, o ronda mínima 1–3 elementos.

Grill multi: **construccion → consistencia → entrega**.

## Semilla (grill)

1. `mundo.md`.
2. `esquema.md` `# Ambientación`.
3. `contexto.md` (solo lectura).
4. `sinopsis.md` (skill `sinopsis`; solo traer).
5. `contexto_global/`, caps.
6. Mensaje del escritor.
7. Sin semilla: una pregunta («pega premisa, subgénero y qué del mundo ya está decidido») y parar.

## Fuentes (evaluar)

Cap / relato según protocolo. Más: `mundo.md`, `esquema.md`, `contexto.md`, `sinopsis.md`. Sin cita de texto o plan (`mundo.md` / `esquema.md`): no hallazgo. No tocar `mundo.md` en evaluar sin permiso.

## Tope grill

Cómo el lector vive el mundo (presupuesto, curva, reglas, misterio). Enciclopedia: `ppr-trama`. Caps: `sugerencia-capitulos`.

## Merge `mundo.md`

| Pilar | Secciones |
|-------|-----------|
| `construccion` | `## Presupuesto`, `## Física`, `## Cultural`, `## Ramificaciones`; `## Riesgos` (construcción) |
| `consistencia` | `## Consistencia`, `## Misterio`; `## Riesgos` (consistencia) |
| `entrega` | `## Entrega`; `## Riesgos` (entrega). `## Misterio` solo epígrafes / dosificación |

Nuevo → plantilla. Fechas al actualizar / confirmar.

## Merge informe

- `analisis_mundo_cap{N}.md` / `analisis_mundo.md`
- Solo `## Entrega` / `## Construcción` / `## Consistencia` del foco.
- `**Fuente:**` según `wikilinks`. `guarda-analisis` (`Mundo — Cap {N}` o `Mundo — Relato`).

## Volcado a esquema

Tras **grill**, si `construccion` en foco **y** cambió Presupuesto / Física / Cultural / Ramificaciones. Preguntar volcado `# Ambientación`. Solo **sí**: definiciones de autor, no narración. Solo `entrega` o `consistencia` → no preguntar. Orquestadora: una vez al final.

## No hacer (mundo)

- Reescribir `contexto.md` o fusionar `build-context`.
- `esquema.md` `# Ambientación` sin sí.
- Grillar magia como leyes → `leyes-magia`. Aquí solo ambientación ligada.
- Lo de `grill-protocol.md`.

## Relación

| Skill | Uso |
|-------|-----|
| `ppr-trama` | Enciclopedia `# Ambientación` |
| `guarda-analisis` | Tras informe |
| `build-context` | No invocar |
| `leyes-magia` | Sistemas; no duplicar |
