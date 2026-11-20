---
name: recursor-escritura-creativa
description: >-
  PPR Sanderson: promesa (tono, arco), progreso (hitos, page turner),
  recompensa (pago). Grill o evaluar cap/relato. Un pilar → leer carpeta del
  pilar. Esquema/arquetipos → ppr-trama. No mundo, magia ni personaje.
---

# PPR — Orquestadora

Carga: [index.json](index.json) `ppr`, [grill-protocol.md](grill-protocol.md). **Confirmar skills** antes de `comun.md`.

| Pilar | Ruta |
|-------|------|
| promesa | [promesa/SKILL.md](promesa/SKILL.md) |
| progreso | [progreso/SKILL.md](progreso/SKILL.md) |
| recompensa | [recompensa/SKILL.md](recompensa/SKILL.md) |

## Cuándo

Dos o tres pilares, o «trabaja PPR». `|foco|=1` → leer skill del pilar; parar. Esquema → `ppr-trama`. Mundo → `mundo`.

## Flujo

1. Confirmar skills (`grill-protocol.md`). Parar si vacío.
2. `iniciar-relato` solo si falta **y** quedó marcada.
3. Entrada protocolo + `comun.md`.
4. `|foco|=1` → pilar autónomo; fin.
5. Dependencias `comun.md` si `promesa` ∉ `foco`.
6. Carga mínima: teoría **solo** pilares en foco; marco `teoria.md` si `|foco|>1` **y** no evaluar 2–N. `esquema.md` si existe (arquetipos). No `construir-trama.md` si hay `esquema.md`.

Grill 2–3: semilla → árbol promesa → progreso → recompensa → un `promesas.md` → pregunta sinopsis si aplica.

Evaluar 2–N: [grill-protocol.md](grill-protocol.md) § Evaluar (`|foco|≥2`) — `eval_cli` en [index.json](index.json); merge sidecars → informe → `guarda-analisis` si confirmas.
Evaluar 1: criterios del pilar en chat → informe → `guarda-analisis`.

Delegado: Rama / Evaluar del `SKILL.md` leído + su `teoria.md`.
