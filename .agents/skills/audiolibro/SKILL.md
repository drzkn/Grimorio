---
name: audiolibro
description: >-
  Convierte un capítulo del relato activo en un episodio de podcast narrado con
  música de fondo. Anota el capítulo en escenas (guion JSON), espera aprobación
  y llama a la CLI `audiolibro` (repo ~/Proyectos/audiolibro) para renderizar y,
  si se pide, publicar. Úsalo cuando el usuario diga "audiolibro", "narra el
  capítulo", "genera el audio", "episodio del capítulo" o "publica el capítulo".
---

# Audiolibro

Skill de orquestación. El audio lo genera la CLI `audiolibro`, que vive en su propio repo y no conoce Grimorio. Esta skill solo anota y llama.

Respuesta al usuario en **español**.

## Prerrequisitos

1. `.cursor/relato-activo.md` existe. Si no, usar `iniciar-relato` primero. `ruta` es la carpeta del relato en el vault (ver `AGENTS.md`), no una ruta del repo.
2. CLI instalada: `command -v audiolibro`. Si falta, decirle al usuario que ejecute `cd ~/Proyectos/audiolibro && uv tool install -e .` y parar.
3. Para render: `ffmpeg` disponible y `<ruta>/audiolibro/voz_referencia.wav`. Si falta el WAV, la CLI avisa; no inventarlo.

Todas las llamadas usan `--relato "<ruta absoluta>"`. No asumir un relato concreto.

## Carpeta de trabajo

`<ruta>/audiolibro/` (dentro del vault):

| Fichero | Quién lo escribe | Qué es |
|---------|------------------|--------|
| `podcast.yaml` | usuario, una vez | Metadatos del feed (slug, titulo, autor, email, base_url) |
| `pronunciacion.md` | usuario o skill | Líneas `- palabra => pronunciación` |
| `voz_referencia.wav` | usuario | 10-20 s de su voz |
| `N.limpio.md` | CLI `limpiar` | Capítulo sin markdown y con pronunciación |
| `N.guion.json` | esta skill | Guion aprobado (esquema abajo) |
| `N.mp3` | CLI `render` | Episodio final |

Catálogo de música compartido: `<ruta>/../_musica/catalogo.yaml` (ejemplo en `~/Proyectos/audiolibro/schema/catalogo.ejemplo.yaml`). Leerlo antes de elegir pistas.

## Flujo

1. **Limpiar.** `audiolibro limpiar --relato "<ruta>" N`. Si el capítulo no está en `capítulos/`, pasar `--fuente`.
2. **Leer** `N.limpio.md`, `catalogo.yaml` y `pronunciacion.md`.
3. **Anotar** `N.guion.json` siguiendo `~/Proyectos/audiolibro/schema/guion.schema.json` (ejemplo: `schema/guion.ejemplo.json`):
   - Una escena por cambio de ambiente (calma, tensión, acción, melancolía, revelación). Si no hay cambio, una sola escena.
   - `ambiente`: palabra corta. `pista`: id del catálogo que encaje con ese ambiente, o `null` si no hay ninguna. Nunca inventar ids.
   - `volumen_musica`: 0.15-0.25 en diálogo denso, hasta 0.3 en escenas sin voz. Por defecto 0.2.
   - `exageracion`: 0.3-0.4 para calma, 0.5 neutro, 0.6-0.7 tensión o emoción, 0.8 solo en clímax puntual.
   - `pausa_ms`: 400 entre frases normales, 800-1200 tras un golpe de efecto, 0 si el texto sigue en la misma frase.
   - `texto`: prosa limpia y sin marcas de markdown. Aplicar `pronunciacion.md`. Los diálogos con raya (—) se dejan tal cual. Quitar acotaciones entre corchetes o paréntesis.
   - Mantener el texto original. No reescribir, resumir ni añadir frases.
4. **Validar.** `audiolibro validar --relato "<ruta>" N`. Si falla, corregir el JSON y repetir.
5. **Revisar con el usuario.** Mostrar en una tabla: escena, ambiente, pista, número de segmentos y primera frase. Preguntar si lo aprueba o si quiere cambiar algo. **No renderizar sin aprobación explícita.**
6. **Renderizar** (solo tras aprobación): `audiolibro render --relato "<ruta>" N`. Puede tardar mucho en local; informar antes. Al terminar, dar la ruta del MP3.
7. **Publicar** (solo si el usuario lo pide explícitamente): `audiolibro publish --relato "<ruta>" N`. Sube MP3, portada y `feed.xml` a R2 y devuelve la URL del feed. Si falla por credenciales, pedir revisar `~/Proyectos/audiolibro/.env`.

## Qué no hacer

- No llamar a `render` ni a `publish` sin aprobación del guion.
- No editar el texto del capítulo original en el vault.
- No meter credenciales ni claves en el guion, en el chat ni en el repo de Grimorio.
- No hardcodear título, personajes ni pistas de una obra concreta.
- Multivoz no está soportado: un solo narrador por episodio.
