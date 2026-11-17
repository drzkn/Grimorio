---
name: caracterizacion
description: >-
  Caracterización Sanderson: diálogo, descripción, acción, introspección.
  Grill o evaluar voz en prosa. Un pilar → carpeta. Quién es → personaje.
  Atlas → mundo. Arco → PPR.
---

# Caracterización — Orquestadora

Carga: [index.json](../index.json) `caracterizacion`, [grill-protocol.md](../grill-protocol.md), [comun.md](comun.md).

| Pilar | Ruta |
|-------|------|
| dialogo | [dialogo/SKILL.md](dialogo/SKILL.md) |
| descripcion | [descripcion/SKILL.md](descripcion/SKILL.md) |
| accion | [accion/SKILL.md](accion/SKILL.md) |
| introspeccion | [introspeccion/SKILL.md](introspeccion/SKILL.md) |

## Cuándo

Dos a cuatro pilares, o «caracterización» / «voz». `|foco|=1` → leer skill del pilar; parar.

## Flujo

1. `iniciar-relato` si falta.
2. Entrada protocolo + `comun.md`.
3. `|foco|=1` → pilar autónomo; fin.
4. Dependencias `comun.md`.
5. Carga mínima: teoría **solo** pilares en foco; marco si `|foco|>1`. Semilla: `caracterizacion.md`, `personajes.md`, `promesas.md`.

Grill: **dialogo → descripcion → accion → introspeccion** → un `caracterizacion.md`.

Evaluar: un informe → `guarda-analisis`.
