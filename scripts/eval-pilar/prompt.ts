import type { EvalJob } from "./catalog.js";

function alcanceLine(job: EvalJob): string {
  if (job.alcance.kind === "cap") return `capítulo ${job.alcance.n}`;
  return "relato entero";
}

function capInstructions(n: number): string {
  return [
    `Capítulo ${n}. Localiza el texto en este orden y quédate con el primero que exista:`,
    `- capítulos/${n}.md`,
    `- capitulo_${n}.md`,
    `- cap${n}.md`,
    "- si no hay fichero dedicado, la sección de ese capítulo en contenido.md o contenido.txt (encabezado Capítulo " +
      String(n) +
      ").",
    "En cada capítulo, corta en la línea --- que abre ## Relacionado. Ese pie no es prosa: no lo cites, no lo puntúes, no lo cuentes.",
    `Si existe contexto_global/capitulos/${n}.md, léela como nota del cap, no como sustituto del texto.`,
  ].join("\n");
}

function formato(job: EvalJob): string {
  if (job.pilar === "revisiones") {
    const limite =
      job.alcance.kind === "cap"
        ? `El escritor limitó los retoques al capítulo ${job.alcance.n}. El informe sigue siendo de proceso.`
        : "Alcance de proceso: el relato, no una nota de capítulo.";
    return [
      limite,
      "Sin nota /10. El fichero contiene solo estas tres secciones, en este orden:",
      "",
      "## Diagnóstico del proceso",
      "…",
      "",
      "## Hallazgos",
      "…",
      "",
      "## Propuesta de siguiente pasada",
      "…",
    ].join("\n");
  }
  return [
    "El fichero contiene solo esta sección:",
    "",
    `## ${job.seccion}`,
    "",
    `**Evaluado:** ${job.fecha} | **Nota:** N/10`,
    "",
    "### Hallazgos",
    "- …",
    "",
    "### Propuestas",
    "- …",
    "",
    "La nota es un número de 0 a 10, entero o un decimal. Cada hallazgo cita texto o plan. Sin cita no hay hallazgo.",
  ].join("\n");
}

export function buildDelegadoPrompt(job: EvalJob): string {
  const fuentes =
    job.fuentes.length > 0 ? job.fuentes.map((name) => `- ${name}`).join("\n") : "- (ninguna fija; solo el texto del alcance)";
  const prohibidos = [...new Set([...job.canon, ...job.fuentes, job.informePath])];
  const prohibidosLista = prohibidos.map((name) => `- ${name}`).join("\n");
  const texto =
    job.alcance.kind === "cap"
      ? capInstructions(job.alcance.n)
      : [
          "Relato entero. Localiza los capítulos (capítulos/*.md, capitulo_*.md, cap*.md, o contenido.md / contenido.txt) y léelos.",
          "En cada capítulo, corta en la línea --- que abre ## Relacionado. Ese pie no es prosa.",
          "contexto_global/ solo donde el checklist de este pilar lo necesite.",
        ].join("\n");

  return [
    "Modo delegado. Camino fijo: evaluar. Un solo pilar, ya confirmado.",
    "No uses AskQuestion. No abras grill ni rondas con ❓. No llames iniciar-relato. No llames guarda-analisis. No escribas en Notion. No fusiones el informe. No pongas wikilinks de cabecera: el proceso padre fusiona y enlaza.",
    "",
    `Familia: ${job.familia}`,
    `Pilar: ${job.pilar}`,
    `Sección: ## ${job.seccion}`,
    `Alcance: ${alcanceLine(job)}`,
    `Carpeta del relato (cwd): ${job.vault}`,
    `Fecha de evaluación, úsala tal cual: ${job.fecha}`,
    "",
    "Lee solo estos dos ficheros del pack. Rutas absolutas. No abras ningún otro fichero del pack (ni grill-protocol, ni comun, ni plantillas, ni la teoría de otro pilar, ni la orquestadora):",
    `1. ${job.skillPath}`,
    `2. ${job.teoriaPath}`,
    "",
    "De esos dos ficheros usa solo el modo delegado de evaluar: la sección Evaluar (criterios) del SKILL.md y el checklist de teoria.md. Ignora el flujo autónomo, la rama de grill y cualquier paso que pida preguntas, canon o Notion.",
    "",
    "Texto y plan, solo lectura, dentro de la carpeta del relato.",
    "Fuentes de la familia, si existen:",
    fuentes,
    "",
    texto,
    "",
    "No leas cursos, fuentes privadas ni nada fuera de la carpeta del relato y de los dos ficheros del pack.",
    "",
    "Escribe un único fichero. Es la fuente de verdad: lo que respondas en el chat puede truncarse y no cuenta.",
    job.sidecarPath,
    "Si ya existe, sustitúyelo entero.",
    "La primera línea del fichero es el encabezado de la sección, sin valla de código y sin preámbulo.",
    "",
    formato(job),
    "",
    "Citas en blockquote, sin wikilinks: [[nombre|Etiqueta]] se cita como Etiqueta.",
    "",
    "Prohibido crear, editar o borrar cualquier otro fichero. En concreto no toques canon, capítulos, contenido.md ni el informe fusionado:",
    prohibidosLista,
    "- capítulos, capitulo_*.md, cap*.md, contenido.md, contenido.txt",
    "",
    "Cuando el sidecar esté escrito, termina.",
  ].join("\n");
}
