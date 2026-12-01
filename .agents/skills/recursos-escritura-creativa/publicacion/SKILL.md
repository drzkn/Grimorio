---
name: publicacion
description: >-
  Orquestadora publicación (Sanderson, caps. La publicación tradicional y La
  autopublicación): vía, envío, autoedición, promoción. Delega a via/, envio/,
  autoedicion/, promocion/. Un foco → skill de pilar. Triggers "publicación",
  "publicacion", "agente literario", "carta de presentación", "autopublicar",
  "promoción del libro", grill/evaluar varios pilares de publicación.
---

# Publicación — Orquestadora

Coordina vía, envío, autoedición y promoción. Reglas: [comun.md](comun.md). Marco: [teoria.md](teoria.md).

| Pilar | Skill | Ruta |
|-------|-------|------|
| vía | `publicacion-via` | [via/SKILL.md](via/SKILL.md) |
| envío | `publicacion-envio` | [envio/SKILL.md](envio/SKILL.md) |
| autoedición | `publicacion-autoedicion` | [autoedicion/SKILL.md](autoedicion/SKILL.md) |
| promoción | `publicacion-promocion` | [promocion/SKILL.md](promocion/SKILL.md) |

## Cuándo usar

- Usuario pide **dos o más** pilares (tras `AskQuestion` en `comun.md`).
- Petición genérica («cómo publico este libro») sin skill de pilar concreta.
- Usuario invocó un pilar y marcó **más de un** pilar en la entrada.

**No** para ritmo de revisión del manuscrito → `humor-finales/revisiones`. **No** para premisa o sinopsis → `sinopsis`. **No** para prosa de capítulo → `chapter-editor`.

## Cuándo NO (delegar a pilar)

Tras `AskQuestion`, si `foco` tiene **un solo** pilar: ejecutar la skill de pilar **en modo autónomo** y **parar**.

## Flujo orquestador

1. `iniciar-relato` si falta relato activo.
2. Entrada: `comun.md` (pilares + camino grill/evaluar).
3. Si `|foco| = 1` → delegar a skill de pilar autónoma; fin.
4. Comprobar dependencias de vía (`comun.md`): si `envio` o `autoedicion` están en foco y no hay `## Vía` decidida, incluir `via` primero.
5. Leer `teoria.md` (marco) y, por cada pilar en `foco`, el `SKILL.md` del pilar en **modo delegado** + su `teoria.md`.

### Grill (2+ pilares)

1. Semilla (`comun.md`).
2. Marcar cerrado/abierto por pilar del foco.
3. **Árbol unificado:** `via` → `envio` | `autoedicion` → `promocion`. Envío y autoedición solo si la vía los incluye (híbrida = ambos).
4. Rondas, riesgos, tope, confirmación (`comun.md`).
5. **Una** escritura de `publicacion.md` (merge de pilares del foco).
6. Si el grill de `envio` redacta carta: **una** escritura de `carta_presentacion.md`.

### Evaluar (2+ pilares)

1. Fuentes (`comun.md`).
2. Criterios de cada pilar en `foco` (modo delegado).
3. **Un** informe con merge (`comun.md`).
4. **Un** `guarda-analisis` (`Publicación — Relato`).

## Modo delegado (referencia)

Al leer `via/SKILL.md`, `envio/SKILL.md`, `autoedicion/SKILL.md` o `promocion/SKILL.md` desde aquí: solo «Rama del grill» y «Evaluar» + `teoria.md` del pilar. Sin `AskQuestion`, sin persistencia, sin Notion.

## No hacer

- Orquestar cuando solo hay un pilar (usar skill de pilar).
- Duplicar plantillas o merge (están en `comun.md`).
- Lo listado en `comun.md` § No hacer.

## Relación

| Skill | Rol |
|-------|-----|
| `publicacion-via` / `publicacion-envio` / `publicacion-autoedicion` / `publicacion-promocion` | Pilares; autónomas o delegadas |
| `humor-finales/revisiones` | Manuscrito listo antes de enviar o publicar |
| `recursor-escritura-creativa` | Promesas y género; lee, no reescribe desde aquí |
| `sinopsis` | Premisa y gancho para la carta |
| `guarda-analisis` | Tras informe `Publicación — Relato` |
