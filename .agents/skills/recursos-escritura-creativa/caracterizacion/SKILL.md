---
name: caracterizacion
description: >-
  Caracterización Sanderson: diálogo, descripción, acción, introspección.
  Grill o evaluar voz en prosa. Un pilar → carpeta. Quién es → personaje.
  Atlas → mundo. Arco → PPR.
---

# Caracterización — Orquestadora

Carga: [index.json](../index.json) `caracterizacion`, [grill-protocol.md](../grill-protocol.md). **Confirmar skills** antes de `comun.md`.

| Pilar | Ruta |
|-------|------|
| dialogo | [dialogo/SKILL.md](dialogo/SKILL.md) |
| descripcion | [descripcion/SKILL.md](descripcion/SKILL.md) |
| accion | [accion/SKILL.md](accion/SKILL.md) |
| introspeccion | [introspeccion/SKILL.md](introspeccion/SKILL.md) |

## Cuándo

Dos a cuatro pilares, o «caracterización» / «voz». `|foco|=1` → leer skill del pilar; parar.

## Flujo

1. Confirmar skills (`grill-protocol.md`). Parar si vacío.
2. `iniciar-relato` solo si falta **y** quedó marcada.
3. Entrada protocolo + `comun.md`.
4. `|foco|=1` → pilar autónomo; fin.
5. Dependencias `comun.md`.
6. Carga mínima: teoría **solo** pilares en foco; marco si `|foco|>1` **y** no evaluar 2–N. Semilla: `caracterizacion.md`, `personajes.md`, `promesas.md`.

Grill: **dialogo → descripcion → accion → introspeccion** → un `caracterizacion.md`.

Evaluar 2–N: [grill-protocol.md](../grill-protocol.md) § Evaluar (`|foco|≥2`) — `eval_cli` en [index.json](../index.json).
Evaluar 1: un informe en chat → `guarda-analisis`.
