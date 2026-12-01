---
name: publicacion-autoedicion
description: >-
  Pilar autoedición (Sanderson, cap. 11): calidad externa para no parecer
  autoeditado, plataformas, precio, ritmo de saga, anuncios pagados, estafas.
  Grill o evaluar el plan de autoedición del relato. Triggers "autoedición",
  "autopublicar", "Kindle Unlimited", "portada", "bombardeo de libros". Varios
  pilares → orquestadora publicacion.
---

# Publicación — Autoedición

Reglas: [comun.md](../comun.md). Teoría: [teoria.md](teoria.md). Marco: [../teoria.md](../teoria.md).

Aplica solo si la vía incluye autoedición (autoedición o híbrida). Si la vía es solo tradicional, avisar y ofrecer `publicacion-envio`.

## Flujo autónomo

1. `iniciar-relato` si falta relato activo.
2. Entrada en `comun.md` (proponer **Autoedición**). Más pilares → orquestadora `publicacion` y parar.
3. `foco` = {`autoedicion`}.
4. Si no hay `## Vía` en `publicacion.md`, avisar y ofrecer `publicacion-via` primero.
5. **Grill** = plan de publicación independiente. **Evaluar** = preparación del libro para publicar por cuenta propia.

## Rama del grill

1. Género y público: ¿es nicho? ¿Hay lectores conocidos a los que llegar?
2. Calidad externa: portada, edición de contenido, revisión de estilo, ortotipografía, maquetación (digital o físico). Presupuesto y orden.
3. Plataformas: exclusiva en una plataforma (y su programa de suscripción) o publicación amplia con distribuidor, subiendo a mano a la principal.
4. Precio: precio del primer libro, cambio de precio, rango de precio que mantiene el porcentaje.
5. Ritmo: cuántos libros al año, si hay serie completa antes de publicar o si se publica por entregas.
6. Anuncios pagados: si se planean, presupuesto y criterio de corte.
7. Protección: señales de estafa (servicios que prometen «hacerlo todo» por una suma).
8. Trampa: publicar sin revisión externa; o confiar solo en anuncios sin base de lectores.

Riesgos: portada barata que delata autoedición; precio que educa al lector a no pagar; dependencia de un canal que cambia sus condiciones.

Tras confirmación: merge en `publicacion.md`, sección `## Autoedición`.

## Evaluar

Alcance **relato**. Lee `publicacion.md` (sección Autoedición), `revision.md`, `sinopsis.md`. Checklist en `teoria.md`. Informe en `analisis_publicacion.md`, sección `### Autoedición`. Sin nota /10.

## Modo delegado

Rama grill o criterios evaluar solo. Sin ficheros.

## No hacer

Lo de `comun.md`. No recomendar cifras de gasto publicitario concretas como garantía. No recomendar plataformas o programas sin aviso de que cambian sus condiciones. No evaluar la prosa del libro (eso es `chapter-editor` sobre cap).
