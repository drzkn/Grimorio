# Grill — protocolo (pack)

Rutas: [index.json](index.json). Español. `<ruta>` / `nombre` / `notion_query` = `.cursor/relato-activo.md` (`iniciar-relato` si falta).

Pilares = user-invoked. Orquestadora **lee** `SKILL.md` del pilar; no invoca la skill.

## Confirmar skills (antes de lanzar)

**Parar aquí** hasta `AskQuestion`. No leer `comun.md`, teoría, pilares, plantillas, `construir-trama.md`. No invocar `iniciar-relato`, `guarda-analisis`, `sinopsis`, `wikilinks`.

`AskQuestion` — **Skills a lanzar** (`allow_multiple: true`):

- Opciones = nombres `name:` **de este run**, no el pack entero. Incluir: orquestadora(s) tentada(s) + pilares/leyes que el mensaje nombra + `ppr-trama` si pide esquema. Varias familias tentadas → todas en la misma lista.
- Enunciado: «¿Cuáles lanzo ahora? Quita las que no. Sin ninguna = paro.»
- Slash de un pilar: esa skill en la lista; no asumirla.

Cero marcas → parar. Cero lectura más del pack.

Tras sí: cargar **solo** las marcadas (y `comun.md` de su familia). El resto no existe en este turno.

Skill encadenada que aparezca **después** (`guarda-analisis`, `sinopsis`, `iniciar-relato`, volcado): **otro** `AskQuestion` de una línea antes. Sin marca/sí → saltar ese paso. No encadenar en silencio.

Delegado (run ya confirmado): no repetir esta pregunta.

## Carga mínima

Este orden. Nada más del pack.

1. Este fichero + `index.json` (para armar la lista).
2. **Confirmar skills** (arriba). Parar si vacío.
3. `comun.md` de la familia confirmada. No `plantillas.md`.
4. Tras `foco`: `SKILL.md` + `teoria.md` de **cada** id en `foco` **y** marcado en confirmar.
5. `teoria.md` marco de familia **solo** si `|foco|>1`.
6. `plantillas.md` **solo al persistir** (grill confirmado o informe).
7. `construir-trama.md` **solo** si `ppr-trama` está marcada.

## Entrada

Siempre antes de grill/evaluar (salvo delegado). `AskQuestion` un formulario:

1. Pilares (`allow_multiple`): opciones + enunciado = `comun.md`.
2. Alcance si falta: `Relato entero` | `Capítulo` (+ N).
3. Camino si falta: `Grill` | `Evaluar`.

Vacío → repetir una vez. No asumir el set entero.

Sesión: `foco` (ids `comun.md`), `alcance` = `relato` | `cap {N}`, `camino` = `grill` | `evaluar`.

`|foco|=1` en orquestadora → leer flujo autónomo del pilar; parar.

Pilar con **varios** ids marcados → leer orquestadora de la familia; parar.

Fuera de foco: canon/texto. No preguntar ni puntuar.

## Cap

Como `chapter-editor`: `capitulo_N.md`, `capN.md`, sección en `contenido.md`. Cortar en `---` de `## Relacionado` si existe. `contexto_global/capitulos/<N>.md` si aplica.

## Ronda grill

```
❓ **Q1** — **<título>**: <hueco concreto>
➡️ <recomendación desde semilla / texto>

---

❓ **Q2** — ...
➡️ ...
```

Frontera = abiertas con previas cerradas. Una ronda = frontera entera; «sí» acepta. Vacía → resumen del foco → confirmación → persistir (merge `comun.md` + `plantillas.md`).

Hechos escritos: buscar, no preguntar. Sin cita de texto o plan: no hallazgo. Evaluar no toca canon sin permiso.

## Delegado

Orquestadora fija `foco`, `alcance`, `camino`. Pilar: su `teoria.md`; rama o criterios. Sin `AskQuestion`, sin ficheros, sin `guarda-analisis`, sin pregunta post-grill.

## No hacer (pack)

- Copiar literal del libro fuente privado.
- Lanzar skill del pack o encadenada sin `AskQuestion` de confirmación.
- Asumir pilares sin `AskQuestion` (salvo delegado).
- `sugerencia-capitulos` desde estas familias.
- Citas o hechos no presentes en texto/plan.
