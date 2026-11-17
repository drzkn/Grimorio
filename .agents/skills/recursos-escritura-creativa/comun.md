# PPR — reglas de familia

Protocolo: [grill-protocol.md](grill-protocol.md). Mapa: [index.json](index.json). Persist: [plantillas.md](plantillas.md). Orquestadora: [SKILL.md](SKILL.md).

## Capas

| Path | Qué es |
|------|--------|
| `<ruta>/promesas.md` | Canon: promesas, progreso, recompensas por hilo |
| `<ruta>/esquema.md` | Esquema Sanderson (`ppr-trama`) |
| `<ruta>/analisis_trama.md` | Evaluación estructura / arquetipos |
| Notion `Roadmap` + `<ruta>/sinopsis.md` | Plan. `## Promesas` solo con sí explícito |
| `<ruta>/analisis_ppr.md` | Evaluación PPR relato |
| `<ruta>/analisis_ppr_cap{N}.md` | Evaluación PPR cap N |

## Entrada

Opciones pilares: `Promesa`, `Progreso`, `Recompensa`. Enunciado: «¿Qué pilares quieres trabajar?». Mención previa: «Has mencionado […]; confirma o marca otros».

`foco` ⊆ {`promesa`, `progreso`, `recompensa`}.

### Dependencias

Progreso y recompensa cuelgan de promesas. Si `promesa` ∉ `foco` y no hay promesas en `promesas.md` ni deducibles:

- Avisar.
- Ofrecer: añadir `promesa`, leer `promesa/SKILL.md` primero, o ronda mínima.

Grill multi: orden **promesa → progreso → recompensa**.

## Semilla (grill)

1. `promesas.md` si existe.
2. `esquema.md` si existe.
3. `sinopsis.md` tras volcar `Roadmap` (skill `sinopsis`; solo traer).
4. `contexto_global/`, caps.
5. Mensaje del escritor.
6. Sin semilla: una pregunta («pega premisa o qué prometes») y parar.

## Fuentes (evaluar)

Cap / relato según protocolo. Más: `promesas.md`, `sinopsis.md`, `esquema.md`.

No tocar `promesas.md` en evaluar sin permiso. Desvío tipo Shadesmar: **preferir cambiar promesa** antes que reescribir todo el progreso.

## Tope grill

Huecos que cambian compromisos con el lector. Reparto de caps: `sugerencia-capitulos`.

## Merge `promesas.md`

| Pilar | Puede reescribir |
|-------|------------------|
| `promesa` | `## Tono`, `## Arcos de personaje`, `## Trama`, `## Anidamiento`; columnas Arquetipo, Tipo promesa, Se abre en; filas nuevas |
| `progreso` | Columnas Progreso (hitos), Pasos atrás; `## Notas de riesgo` (progreso) |
| `recompensa` | Columnas Recompensa (tipo), Se paga en, Estado; `## Notas de riesgo` (pago) |

Fichero nuevo → plantilla completa. Fechas: `Última actualización`; `Última confirmación` tras sí del escritor.

## Merge informe

- Cap: `analisis_ppr_cap{N}.md` · Relato: `analisis_ppr.md`
- Solo `## Promesa` / `## Progreso` / `## Recompensa` del foco; filas en `## Resumen de notas`. Resto intacto. Nuevo: plantilla; no evaluados = `—` + «No evaluado en esta pasada».
- Tras evaluar: `guarda-analisis` (`PPR — Cap {N}` o `PPR — Relato`).

## Volcado a sinopsis

Tras **grill**, si `promesa` o `recompensa` en foco **y** cambió «se abre en» / «se paga en». Preguntar volcado `## Promesas`. Solo **sí**: skill `sinopsis`, `- **[Hilo]:** se abre en … / se paga en … / estado`. Solo `progreso` → no preguntar. Orquestadora: una vez al final.

## No hacer (PPR)

- `Roadmap` / `sinopsis.md` sin sí explícito.
- Lo de `grill-protocol.md`.

## Relación

| Skill | Uso |
|-------|-----|
| `iniciar-relato` | Si falta relato activo |
| `sinopsis` | Roadmap; `## Promesas` con sí |
| `guarda-analisis` | Tras informe |
| `ppr-trama` | `esquema.md` |
| `leyes-magia` | Magia; fuera de foco PPR |
