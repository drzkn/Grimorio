# Publicación — reglas compartidas

Carpeta [.agents/skills/recursos-escritura-creativa/publicacion/](.). Origen: caps. «La publicación tradicional» y «La autopublicación» (Sanderson). Usar desde la orquestadora (`SKILL.md`), `via/`, `envio/`, `autoedicion/`, `promocion/`. Respuesta al usuario en **español**.

Al persistir `publicacion.md`, `carta_presentacion.md` o informes: skill `wikilinks`.

Aviso general: cifras, porcentajes y prácticas de plataformas son orientativos y de su época. Siempre marcarlos como «a fecha del curso» y recomendar verificar con fuentes actuales. No es asesoría legal ni contractual.

## Capas (no mezclar)

| Path | Qué es | Dueño |
|------|--------|-------|
| `<ruta>/publicacion.md` | Canon: vía elegida, plan de envío/autoedición, promoción, riesgos | Grill de cualquier pilar de la familia |
| `<ruta>/carta_presentacion.md` | Borrador de carta de presentación (query letter) | Grill `publicacion-envio`, opcional |
| `<ruta>/analisis_publicacion.md` | Evaluación de preparación del relato para la vía elegida | Evaluar |
| `<ruta>/revision.md` | Versión del manuscrito | Solo lectura |
| `<ruta>/sinopsis.md`, `<ruta>/promesas.md`, `<ruta>/esquema.md` | Plan y género | Solo lectura |
| `<ruta>/contexto_global/` | Contexto del relato | Solo lectura |

`<ruta>` / `nombre` / `notion_query` = `.cursor/relato-activo.md` (skill `iniciar-relato`).

**Backend `storyline`:** las rutas de la tabla anterior no aplican tal cual. Usar `storyline/mapa.md`: `publicacion.md` → `Research/Publicación.md`; `carta_presentacion.md` → `Research/Carta de presentación.md`; `analisis_publicacion.md` → `Revisiones/Análisis publicación.md`. `sinopsis.md` → `Research/Sinopsis.md`. Sin `type:` en el frontmatter de esos ficheros (ver `mapa.md`).

Alcance **siempre relato**. No hay alcance por capítulo.

## Entrada: confirmar pilares y camino

**Siempre** antes de grill o evaluar (salvo **modo delegado** desde la orquestadora).

`AskQuestion` en un solo formulario:

1. **Pilares** (`allow_multiple: true`): `Vía`, `Envío`, `Autoedición`, `Promoción`. Enunciado: «¿Qué parte de la publicación quieres trabajar?».
2. **Camino** (si no quedó claro): `Grill` | `Evaluar`.

Sin ningún pilar marcado: repetir **una vez**.

Sesión:

- `foco` ⊆ {`via`, `envio`, `autoedicion`, `promocion`}, no vacío.
- `camino` = `grill` | `evaluar`.

### Dependencias de la vía

- `envio` solo aplica si la vía incluye tradicional (tradicional o híbrida). Si la vía es solo autoedición, avisar y ofrecer `autoedicion`.
- `autoedicion` solo aplica si la vía incluye autoedición (autoedición o híbrida).
- `via` debe estar decidida antes de `envio` o `autoedicion` en grill. Si no existe `## Vía` en `publicacion.md`, el grill de `via` va primero.
- `promocion` aplica en ambas vías; pide ver la vía.

### Skill de pilar con varios pilares marcados

Si el usuario invocó un skill de pilar y marca **más de un** pilar: delegar a orquestadora `publicacion` con ese foco.

### Pilares fuera del foco

Leer de `publicacion.md` o texto. No preguntar ni puntuar.

## Semilla (grill)

Orden:

1. `<ruta>/publicacion.md` si existe.
2. `<ruta>/revision.md` (versión del borrador: ¿ya es 3.0 o beta?).
3. `<ruta>/sinopsis.md`, `<ruta>/promesas.md` (gancho, género, longitud, serie).
4. `<ruta>/esquema.md`, `contexto_global/`.
5. Mensaje del escritor.
6. Sin semilla: una pregunta («¿qué vía te planteas: tradicional, autoedición o híbrida?») y parar.

Hechos escritos: buscar, no preguntar al escritor.

## Fuentes (evaluar)

- Relato: `publicacion.md`, `revision.md`, `sinopsis.md`, `promesas.md` si existen, `carta_presentacion.md` si existe, `contexto_global/`.
- Texto de caps solo si el informe necesita comprobar el gancho o el género.

Sin cita de fuente, no hay hallazgo. No modificar canon en evaluar sin permiso.

## Formato ronda grill

```
❓ **Q1** — **<título>**: <hueco concreto>
➡️ <recomendación desde semilla / fuente>

---

❓ **Q2** — ...
➡️ ...
```

Frontera vacía → resumen → confirmación → persistir.

**Tope grill:** no redactar cláusulas de contrato; no decidir por el escritor la vía sin dejar la comparación; no prometer ventas. Prosa de cap: `chapter-editor`. Promesas narrativas: PPR. Revisión del manuscrito: `humor-finales/revisiones`.

## Merge `publicacion.md`

| Pilar en foco | Sección |
|---------------|---------|
| `via` | `## Vía` (vía elegida, motivos, control vs distribución, anticipo esperado, contrato a revisar) |
| `envio` | `## Envío` (agente sí/no, lista de objetivos, embudo, rechazos, proceso editorial) |
| `autoedicion` | `## Autoedición` (plataformas, precio, calidad externa, ritmo de saga) |
| `promocion` | `## Promoción` (siguiente libro, web, lista de correo, firmas, redes) |
| Siempre que haya cambios | `## Riesgos` |

Si no existía: plantilla abajo. Actualizar `Última actualización` y `Última confirmación` tras confirmación.

## Merge informe

Solo `analisis_publicacion.md`. Reescribir solo las secciones de los pilares del foco. Cabecera `**Fuente:**` según `wikilinks`. Tras evaluar: `guarda-analisis` (`Publicación — Relato`).

## Plantilla `publicacion.md`

```markdown
# Publicación: [nombre del relato]

**Estado:** borrador | vigente
**Última actualización:** YYYY-MM-DD
**Última confirmación del escritor:** YYYY-MM-DD

## Vía
- **Elegida:** tradicional | autoedición | híbrida | editorial pequeña | aún sin decidir
- **Motivos:** …
- **Género y público:** …
- **Longitud y serie:** …

## Envío
- **Agente:** sí | no | por decidir
- **Objetivo de envío:** …
- **Embudo:** carta | capítulos | directo | …
- **Estado de rechazos:** …

## Autoedición
- **Plataformas:** exclusiva Amazon | amplia | …
- **Precio y primer libro:** …
- **Inversión externa:** portada | edición | estilo | ortotipografía | maquetación
- **Ritmo de saga:** …

## Promoción
- **Siguiente libro:** …
- **Web y lista:** …
- **Redes:** …
- **Firmas y colaboraciones:** …

## Riesgos
- …
```

## Plantilla `carta_presentacion.md`

```markdown
# Carta de presentación: [título del libro]

**Estado:** borrador | enviada | descartada
**Última actualización:** YYYY-MM-DD

## Premisa
(una o dos frases con gancho)

## Comparables
- (concreto, nunca «cruce entre X y Y» genérico)

## Perfil del autor
…

## Resumen
…

## Cierre
…
```

## Plantilla informe publicación

```markdown
# Publicación — Relato

**Fuente:** `publicacion.md`, `revision.md`, `sinopsis.md`, `promesas.md` si existen
**Última evaluación:** YYYY-MM-DD

## Diagnóstico de preparación
…

## Hallazgos
### Vía
…
### Envío
…
### Autoedición
…
### Promoción
…

## Propuesta de siguiente paso
…
```

Sin nota /10. Solo diagnóstico y siguiente paso.

## Modo delegado

La orquestadora fija `foco` y `camino`. La skill de pilar invocada:

- Lee su `teoria.md`.
- Aporta rama del grill o criterios de evaluación.
- No hace `AskQuestion`, no escribe ficheros, no llama `guarda-analisis`.

## No hacer (todas las skills publicacion)

- Copiar texto literal del libro fuente privado.
- Presentar cifras de regalías, anticipos o ventas como vigentes sin aviso.
- Dar consejo legal o redactar cláusulas de contrato.
- Inventar agentes, editoriales o datos de mercado reales.
- Reescribir `promesas.md` o `sinopsis.md` desde grill de publicación.
- Tocar capítulos del relato.
- Recomendar pagar a agentes, editoriales de vanidad o servicios que cobren por leer o publicar.

## Relación con otras skills

| Skill | Uso |
|-------|-----|
| `iniciar-relato` | Primero si falta relato activo |
| `publicacion` | Orquestadora si foco tiene 2 o más pilares |
| `humor-finales/revisiones` | Versión del manuscrito antes de enviar |
| `recursor-escritura-creativa` | Promesas del relato |
| `sinopsis` | Premisa y gancho de la carta |
| `guarda-analisis` | Tras informe local |
| `chapter-editor` | Prosa de capítulo |
