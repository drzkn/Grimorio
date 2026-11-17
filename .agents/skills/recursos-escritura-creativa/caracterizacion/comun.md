# Caracterización — reglas de familia

Protocolo: [grill-protocol.md](../grill-protocol.md). Mapa: [index.json](../index.json). Persist: [plantillas.md](plantillas.md). Orquestadora: [SKILL.md](SKILL.md). Al persistir: skill `wikilinks`.

## Capas

| Path | Qué es | Dueño |
|------|--------|-------|
| `<ruta>/caracterizacion.md` | Canon de **uso**: cuatro escrituras | Grill esta familia |
| `<ruta>/personajes.md` | Quién | `personaje`. Solo lectura |
| `<ruta>/promesas.md` | Arco prometido | PPR. Solo lectura |
| `<ruta>/analisis_caracterizacion.md` | Evaluación relato | Evaluar |
| `<ruta>/analisis_caracterizacion_cap{N}.md` | Evaluación cap | Evaluar |

Pirámide, sala blanca, curva atlas: `mundo-entrega`, no duplicar salvo anclajes POV en descripción.

## Entrada

Opciones: `Diálogo`, `Descripción`, `Acción`, `Introspección`. Enunciado: «¿Qué pilares de caracterización quieres trabajar?».

`foco` ⊆ {`dialogo`, `descripcion`, `accion`, `introspeccion`}.

### Dependencias

- `descripcion` y `accion`: `personajes.md` (motivo, defecto). Si falta: avisar; ofrecer familia `personaje` o ronda mínima (no reescribir `personajes.md` sin permiso).
- `introspeccion` evaluar de arco: si no hay arco en `promesas.md` ni notas en `personajes.md`, avisar; ofrecer PPR o ronda mínima («qué cambio debe notarse»).

Grill multi: **dialogo → descripcion → accion → introspeccion**.

## Semilla (grill)

1. `caracterizacion.md`.
2. `personajes.md`.
3. `promesas.md`.
4. `contexto_global/`, caps.
5. Mensaje del escritor.
6. Sin semilla: una pregunta («¿voz, diálogos o cap problemático?») y parar.

## Fuentes (evaluar)

Cap / relato según protocolo. Más: `caracterizacion.md`, `personajes.md`, `promesas.md`. Sin cita (`caracterizacion.md` / `personajes.md`): no hallazgo. No tocar `caracterizacion.md` en evaluar sin permiso.

## Tope grill

Si el lector reconoce a la persona por cómo habla, mira, actúa o piensa. Quién: `personaje`. Arco: PPR. Atlas: `mundo-entrega`. Prosa: `chapter-editor`. No volcar a `esquema.md`.

## Merge `caracterizacion.md`

| Pilar | Secciones |
|-------|-----------|
| `dialogo` | `## Convenciones`; filas `## Voces`; `## Riesgos` (diálogo) |
| `descripcion` | `## Voces` (qué nota); `## Curva` si remansos; `## Riesgos` |
| `accion` | `## Acción`; `## Riesgos` |
| `introspeccion` | `## Introspección`; `## Curva` (presupuesto emocional); `## Riesgos` |

`## Convenciones` / `## Curva` globales: el pilar que los toque o el primero en cerrarlos. Fechas.

## Merge informe

- `analisis_caracterizacion_cap{N}.md` / `analisis_caracterizacion.md`
- Solo `## Diálogo` / `## Descripción` / `## Acción` / `## Introspección` del foco.
- `guarda-analisis` (`Caracterización — Cap {N}` o `Caracterización — Relato`).

## Tras grill

Una pregunta: «¿Evaluar un capítulo con estos criterios?» | **parar**. No esquema. No PPR.

## No hacer (caracterización)

- Reescribir `personajes.md`, `promesas.md` o diseñar arco PPR.
- Volcar a `esquema.md`.
- Grillar pirámide/curva de mundo completa → `mundo-entrega`.
- Lo de `grill-protocol.md`.

## Relación

| Skill | Uso |
|-------|-----|
| `personaje` | `personajes.md` |
| PPR | Arco; no invocar desde aquí |
| `guarda-analisis` | Tras informe |
| `mundo-entrega` | Sala blanca / pirámide atlas |
