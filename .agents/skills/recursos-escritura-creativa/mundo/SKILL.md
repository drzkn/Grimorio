---
name: mundo
description: >-
  Mundo Sanderson: entrega (exposición, pirámide), construcción (presupuesto),
  consistencia (lógica, misterio). Grill o evaluar ambientación. Un pilar →
  carpeta. Enciclopedia de autor → ppr-trama. Magia sistema → leyes-magia.
---

# Mundo — Orquestadora

Carga: [index.json](../index.json) `mundo`, [grill-protocol.md](../grill-protocol.md), [comun.md](comun.md).

| Pilar | Ruta |
|-------|------|
| entrega | [entrega/SKILL.md](entrega/SKILL.md) |
| construccion | [construccion/SKILL.md](construccion/SKILL.md) |
| consistencia | [consistencia/SKILL.md](consistencia/SKILL.md) |

## Cuándo

Dos o tres pilares, o «worldbuilding» / «ambientación». `|foco|=1` → leer skill del pilar; parar.

## Flujo

1. `iniciar-relato` si falta.
2. Entrada protocolo + `comun.md`.
3. `|foco|=1` → pilar autónomo; fin.
4. Dependencias si `construccion` ∉ `foco`.
5. Carga mínima: teoría **solo** pilares en foco; marco si `|foco|>1`. Semilla: `mundo.md`, `esquema.md`, `contexto.md` (solo lectura).

Grill: **construccion → consistencia → entrega** → un `mundo.md` → pregunta esquema si aplica.

Evaluar: un informe → `guarda-analisis`.
