---
name: personaje-motivacion
description: Pilar motivación (motivo vs objetivo, villano). Slash; varios → personaje.
disable-model-invocation: true
---

# Personaje — Motivación

Reglas: [grill-protocol.md](../../grill-protocol.md), [comun.md](../comun.md). Teoría: [teoria.md](teoria.md).

## Flujo autónomo

1. Confirmar skills (`grill-protocol.md`). Parar si vacío.
2. `iniciar-relato` solo si falta **y** quedó marcada.
3. Entrada en `comun.md` (proponer **Motivación**). Si marcan más → leer [../SKILL.md](../SKILL.md); parar.
4. `foco` = {`motivacion`}. Dependencias: nombre y función del personaje en semilla.
5. **Grill:** semilla, rondas, tope, confirmación y merge según `comun.md`; árbol = solo rama abajo. Leer `teoria.md`.
6. **Evaluar:** fuentes y merge informe según `comun.md`; criterios abajo.

## Rama del grill

Decisiones abiertas (orden interno):

1. Personaje(s) del foco (protagonista, antagonista, villano).
2. **Objetivo** visible de la historia (puede cambiar).
3. **Motivo** que permanece y define quién es.
4. Querer vs necesitar (si aplica al arco).
5. Motivos en conflicto (familia/vocación, deber/deseo).
6. Tipo: villano | antagonista | aliado; emblemático quieto vs móvil.
7. Cómo se muestra el motivo sin POV interior (diálogo, acción, tercero fiable).

Riesgos: motivación única repetida sin progreso, villano solo «poder», diálogo forzado por motivo no sembrado, objetivo confundido con motivo.

Frontera: no cerrar defectos/limitaciones salvo lo ligado al motivo. Orden: objetivo → motivo → conflictos → antagonismo.

Tras confirmación: merge campos de motivación en `personajes.md` para cada personaje del foco.

## Evaluar

Leer `teoria.md` y checklist. Fuentes: `comun.md`.

### Cap N

- ¿Acción y diálogo coherentes con motivo sembrado? (cita)
- ¿El lector puede apoyar (o antipatía deliberada)?
- Motivo único gritado sin avance hacia el objetivo.
- Villano/antagonista: motivación creíble en escena.

### Relato

- Motivo vs objetivo en personajes principales.
- Querer/necesitar y giro de motivación (p. ej. «ahora es personal»).
- Motivos conflictivos vs cartón.
- Decisiones que chocan con motivación establecida sin conflicto interno.

Nota /10. Hallazgos y propuestas. Guardar sección `## Motivación` + `guarda-analisis`.

## Modo delegado

Solo rama del grill o criterios de evaluación de este documento. Sin entrada, sin ficheros, sin Notion.

## No hacer

Lo de `comun.md` más: no grillar anidamiento PPR ni promesa de arco completo.