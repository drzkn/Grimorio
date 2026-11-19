---
name: ppr-recompensa
description: Pilar recompensa (pago directo/expansión/sustitución). Slash; varios → PPR.
disable-model-invocation: true
---

# PPR — Recompensa

Reglas: [grill-protocol.md](../grill-protocol.md), [comun.md](../comun.md). Teoría: [teoria.md](teoria.md).

## Flujo autónomo

1. Confirmar skills (`grill-protocol.md`). Parar si vacío.
2. `iniciar-relato` solo si falta **y** quedó marcada.
3. Entrada en `comun.md` (proponer **Recompensa**). Si marcan más → leer [../SKILL.md](../SKILL.md); parar.
4. `foco` = {`recompensa`}. Comprobar dependencias (`comun.md`).
5. **Grill:** semilla, rondas, tope, confirmación y merge según `comun.md`; árbol = solo rama abajo. Leer `teoria.md`.
6. **Evaluar:** fuentes y merge informe según `comun.md`; criterios abajo.

## Rama del grill

Por cada promesa / hilo fijado:

1. Qué se entrega al lector (concreto).
2. Tipo: directa | expansión | sustitución.
3. Si sustitución: cómo se prepara el nuevo deseo en el progreso previsto.
4. **Se paga en** (tramo / cap / final).
5. Estado del hilo al cerrar.

Riesgos: sustitución sin preparar, expansión que contradice promesa, huérfanas, pago que no deriva del progreso mostrado, **giro que invalida preparación** (tipo objetivo movido sin recombinar soluciones), **convergencia débil en clímax**.

Frontera: no redefinir tono ni hitos salvo lo necesario para el pago.

Tras confirmación: merge columnas recompensa y estado en `promesas.md`. Pregunta volcado sinopsis si cambió «se paga en».

## Evaluar

Leer `teoria.md` y checklist. Fuentes: `comun.md`.

### Cap N

- Pagos parciales en el cap (cita).
- ¿Acerca el cap al pago prometido?
- Coherencia con tipo previsto en plan.

### Relato

- Tipo de cada pago (directa / expansión / sustitución).
- ¿Deriva del progreso?
- Promesas rotas u huérfanas.
- Giros: propósito, ampliar/recrudecer; clímax converge tramas.

Nota /10. Guardar sección `## Recompensa` + `guarda-analisis`.

## Modo delegado

Solo rama del grill o criterios de evaluación. Sin entrada, sin ficheros, sin Notion.

## No hacer

Lo de `comun.md` más: no grillar solo tono/arcos en esta skill salvo delegado multpilar.
