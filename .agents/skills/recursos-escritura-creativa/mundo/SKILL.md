---
name: mundo
description: >-
  Mundo Sanderson: entrega (exposición, pirámide), construcción (presupuesto),
  consistencia (lógica, misterio). Grill o evaluar ambientación. Un pilar →
  carpeta. Enciclopedia de autor → ppr-trama. Magia sistema → leyes-magia.
---

# Mundo — Orquestadora

Carga: [index.json](../index.json) `mundo`, [grill-protocol.md](../grill-protocol.md). **Confirmar skills** antes de `comun.md`.

| Pilar | Ruta |
|-------|------|
| entrega | [entrega/SKILL.md](entrega/SKILL.md) |
| construccion | [construccion/SKILL.md](construccion/SKILL.md) |
| consistencia | [consistencia/SKILL.md](consistencia/SKILL.md) |

## Cuándo

Dos o tres pilares, o «worldbuilding» / «ambientación». `|foco|=1` → leer skill del pilar; parar.

## Flujo

1. Confirmar skills (`grill-protocol.md`). Parar si vacío.
2. `iniciar-relato` solo si falta **y** quedó marcada.
3. Entrada protocolo + `comun.md`.
4. `|foco|=1` → pilar autónomo; fin.
5. Dependencias si `construccion` ∉ `foco`.
6. Carga mínima: teoría **solo** pilares en foco; marco si `|foco|>1` **y** no evaluar 2–N. Semilla: `mundo.md`, `esquema.md`, `contexto.md` (solo lectura).

Grill: **construccion → consistencia → entrega** → un `mundo.md` → pregunta esquema si aplica.

Evaluar 2–N: [grill-protocol.md](../grill-protocol.md) § Evaluar (`|foco|≥2`) — `eval_cli` en [index.json](../index.json).
Evaluar 1: un informe en chat → `guarda-analisis`.
