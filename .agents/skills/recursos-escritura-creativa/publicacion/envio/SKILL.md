---
name: publicacion-envio
description: >-
  Pilar envío a editoriales (Sanderson, cap. 10): agente o envío directo, carta
  de presentación, embudo de muestras, señales de alarma, proceso editorial.
  Grill o evaluar el plan de envío del relato. Triggers "agente literario",
  "carta de presentación", "enviar a editoriales", "query letter", "subasta".
  Varios pilares → orquestadora publicacion.
---

# Publicación — Envío

Reglas: [comun.md](../comun.md). Teoría: [teoria.md](teoria.md). Marco: [../teoria.md](../teoria.md).

Aplica solo si la vía es tradicional o híbrida. Si la vía es solo autoedición, avisar y ofrecer `publicacion-autoedicion`.

## Flujo autónomo

1. `iniciar-relato` si falta relato activo.
2. Entrada en `comun.md` (proponer **Envío**). Más pilares → orquestadora `publicacion` y parar.
3. `foco` = {`envio`}.
4. Si no hay `## Vía` en `publicacion.md`, avisar y ofrecer `publicacion-via` primero.
5. **Grill** = plan de envío y, si procede, carta. **Evaluar** = preparación para enviar y señales de alarma.

## Rama del grill

1. Vía y objetivo: tradicional o híbrida; libro único o serie.
2. Agente: sí, no o por decidir. Si sí, qué busca en agente (contratos, derechos, ayuda con el texto) y qué señales de alarma descartan agentes.
3. Manuscrito: versión a enviar (`revision.md`). Regla del tercer borrador tras descanso y lectores de prueba (ver `teoria.md`).
4. Embudo: carta → capítulos → manuscrito; o intento directo en ferias y eventos.
5. Lista de destinos: sellos, editores que aceptan originales, libros recientes del catálogo. Plantilla de cuaderno en `teoria.md`.
6. Carta de presentación: premisa con gancho, comparables concretos, perfil breve, cierre. Sin preguntas retóricas. Si el escritor quiere redactarla, escribir `carta_presentacion.md`.
7. Lectura de rechazos: qué respuestas cuentan como señal positiva.
8. Trampa: enviar a todos a la vez sin revisar; o aceptar un anticipo sin entender los tramos.

Riesgos: pagar a agentes o a editoriales de vanidad; enviar borrador sin lectores; cartas genéricas.

Tras confirmación: merge en `publicacion.md`, sección `## Envío`. Si hubo carta, escribir `carta_presentacion.md`.

## Evaluar

Alcance **relato**. Lee `publicacion.md` (sección Envío), `carta_presentacion.md` si existe, `revision.md`, `sinopsis.md`. Checklist en `teoria.md`. Informe en `analisis_publicacion.md`, sección `### Envío`. Sin nota /10.

## Modo delegado

Rama grill o criterios evaluar solo. Sin ficheros.

## No hacer

Lo de `comun.md`. No inventar nombres de agentes, editores o editoriales reales. No redactar contratos ni negociar por el escritor. No evaluar la prosa de la carta como si fuera un capítulo (eso es `chapter-editor` sobre cap).
