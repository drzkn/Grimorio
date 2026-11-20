---
name: leyes-magia
description: >-
  Leyes de magia Sanderson: ley cero (impresionante), primera (dura/blanda),
  segunda (costes), tercera (iceberg). Grill o evaluar sistema. Un pilar →
  carpeta de la ley. No PPR ni defecto de personaje.
---

# Leyes de la magia — Orquestadora

Carga: [index.json](../index.json) `leyes-magia`, [grill-protocol.md](../grill-protocol.md). **Confirmar skills** antes de `comun.md`.

| Ley | Ruta |
|-----|------|
| cero | [cero/SKILL.md](cero/SKILL.md) |
| primera | [primera/SKILL.md](primera/SKILL.md) |
| segunda | [segunda/SKILL.md](segunda/SKILL.md) |
| tercera | [tercera/SKILL.md](tercera/SKILL.md) |

## Cuándo

Dos o más leyes, o «pulir la magia» / «sistema de magia». `|foco|=1` → leer skill de la ley; parar.

## Flujo

1. Confirmar skills (`grill-protocol.md`). Parar si vacío.
2. `iniciar-relato` solo si falta **y** quedó marcada.
3. Entrada protocolo + `comun.md`. Genérico: proponer las cuatro, no asumirlas.
4. `|foco|=1` → pilar autónomo; fin.
5. Dependencias si `cero` ∉ `foco`.
6. Carga mínima: teoría **solo** leyes en foco; marco si `|foco|>1` **y** no evaluar 2–N.

Grill: orden **cero → segunda → primera → tercera** → un `sistema_magia.md` → pregunta PPR si aplica.

Evaluar 2–N: [grill-protocol.md](../grill-protocol.md) § Evaluar (`|foco|≥2`) — `eval_cli` en [index.json](../index.json).
Evaluar 1: un informe en chat → `guarda-analisis`.
