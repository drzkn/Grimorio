# Leyes de la magia — reglas de familia

Protocolo: [grill-protocol.md](../grill-protocol.md). Mapa: [index.json](../index.json). Persist: [plantillas.md](plantillas.md). Orquestadora: [SKILL.md](SKILL.md).

Leyes = **herramientas**, no normas. Si matan la historia, se descartan.

## Capas

| Path | Qué es |
|------|--------|
| `<ruta>/sistema_magia.md` | Canon: imagen, poderes, defectos, espectro, profundidad |
| `<ruta>/analisis_magia.md` | Evaluación relato |
| `<ruta>/analisis_magia_cap{N}.md` | Evaluación cap N |
| `promesas.md` / `esquema.md` / `sinopsis.md` | Esta familia **no** los escribe |

Grill con alcance capítulo: canon = **del relato**; cap = evidencia.

## Entrada

Opciones: `Ley cero`, `Primera`, `Segunda`, `Tercera`. Enunciado: «¿Qué leyes quieres trabajar?». Pulir sistema genérico: **proponer las cuatro**, sin asumirlas si no marcan.

`foco` ⊆ {`cero`, `primera`, `segunda`, `tercera`}.

### Dependencias

Segunda, Primera y Tercera cuelgan de imagen o poder. Si `cero` ∉ `foco` y no hay imagen/poder en `sistema_magia.md` ni texto:

- Avisar.
- Ofrecer: añadir `cero`, leer `cero/SKILL.md`, o ronda mínima de imagen.

Grill multi: **cero → segunda → primera → tercera**.

## Semilla (grill)

1. `sistema_magia.md`.
2. `esquema.md`.
3. `sinopsis.md` (Roadmap vía `sinopsis` si hace falta; **solo traer**).
4. `contexto_global/`, caps.
5. Mensaje del escritor.
6. Sin semilla: una pregunta («pega el poder o la imagen») y parar.

## Fuentes (evaluar)

Cap / relato según protocolo. Más: `sistema_magia.md`, `sinopsis.md`, `esquema.md`. No tocar `sistema_magia.md` en evaluar sin permiso.

## Tope grill

Qué puede hacer la magia, a qué precio, qué entiende el lector, qué no se añade. Prosa, arcos, caps: fuera. Defecto magia = defecto personaje → una línea en `## Notas de riesgo`, no grill de arco.

## Merge `sistema_magia.md`

| Ley | Secciones |
|-----|-----------|
| `cero` | `## Impresionante`; semilla de `## Poderes` |
| `segunda` | `## Defectos`, `## Limitaciones`, `## Costes` |
| `primera` | `## Espectro`, `## Conflictos que la magia puede cerrar` |
| `tercera` | `## Profundidad` |
| cualquiera | sus riesgos en `## Notas de riesgo` |

Nuevo → plantilla. Fechas al actualizar / confirmar.

## Merge informe

- `analisis_magia_cap{N}.md` / `analisis_magia.md`
- Solo `## Ley cero` / `## Primera ley` / `## Segunda ley` / `## Tercera ley` del foco.
- `guarda-analisis` (`Magia — Cap {N}` o `Magia — Relato`).

## Tras grill

**Una** pregunta: «¿Seguir con PPR?». Solo **sí**: leer orquestadora PPR. No escribir `promesas.md`, `sinopsis.md`, `esquema.md` ni Roadmap. Orquestadora: una vez al final.

## No hacer (magia)

- Volcar anécdotas del capítulo a chat/ficheros/informes.
- Escribir PPR / esquema / Roadmap.
- Grillar arco de personaje (PPR) ni restricciones de persona (`personaje`).
- Lo de `grill-protocol.md`.

## Relación

| Skill | Uso |
|-------|-----|
| `iniciar-relato` | Si falta relato |
| `guarda-analisis` | Tras informe |
| PPR | Tras grill, solo con sí |
| `personaje` | Defecto de persona; no duplicar |
