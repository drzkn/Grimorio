import { existsSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));

export const GRIMORIO_ROOT = path.resolve(here, "../..");
export const PACK_ROOT = path.join(
  GRIMORIO_ROOT,
  ".agents/skills/recursos-escritura-creativa",
);

export const DEFAULT_MODEL = "composer-2.5";

/** Headings in each family's plantillas.md. The parent merges on these strings. */
const SECCION: Record<string, Record<string, string>> = {
  ppr: {
    promesa: "Promesa",
    progreso: "Progreso",
    recompensa: "Recompensa",
  },
  "leyes-magia": {
    cero: "Ley cero",
    primera: "Primera ley",
    segunda: "Segunda ley",
    tercera: "Tercera ley",
  },
  mundo: {
    entrega: "Entrega",
    construccion: "Construcción",
    consistencia: "Consistencia",
  },
  personaje: {
    escalas: "Escalas",
    motivacion: "Motivación",
    limites: "Límites",
  },
  caracterizacion: {
    dialogo: "Diálogo",
    descripcion: "Descripción",
    accion: "Acción",
    introspeccion: "Introspección",
  },
  "humor-finales": {
    humor: "Humor",
    finales: "Finales",
    revisiones: "Diagnóstico del proceso",
  },
};

/** Read-only plan/canon named in each comun.md «Fuentes (evaluar)». */
const FUENTES: Record<string, readonly string[]> = {
  ppr: ["promesas.md", "sinopsis.md", "esquema.md"],
  "leyes-magia": ["sistema_magia.md", "sinopsis.md", "esquema.md"],
  mundo: ["mundo.md", "esquema.md", "contexto.md", "sinopsis.md"],
  personaje: ["personajes.md", "esquema.md", "promesas.md", "sinopsis.md"],
  caracterizacion: ["caracterizacion.md", "personajes.md", "promesas.md"],
  "humor-finales": ["humor-finales.md", "revision.md", "promesas.md"],
};

interface FamiliaEntry {
  informe?: string[];
  orden?: string[];
  canon?: string[];
  pilares?: Record<string, string[]>;
}

interface IndexFile {
  familias: Record<string, FamiliaEntry>;
}

export type Alcance =
  | { kind: "relato" }
  | { kind: "cap"; n: number };

export interface EvalJob {
  vault: string;
  familia: string;
  pilar: string;
  seccion: string;
  alcance: Alcance;
  skillPath: string;
  teoriaPath: string;
  sidecarPath: string;
  informePath: string;
  fuentes: string[];
  canon: string[];
  fecha: string;
  model: string;
}

let indexCache: IndexFile | undefined;

export function readIndex(): IndexFile {
  if (!indexCache) {
    const raw = readFileSync(path.join(PACK_ROOT, "index.json"), "utf8");
    indexCache = JSON.parse(raw) as IndexFile;
  }
  return indexCache;
}

export function familiasConPilares(): string[] {
  return Object.entries(readIndex().familias)
    .filter(([, entry]) => entry.pilares && Object.keys(entry.pilares).length > 0)
    .map(([id]) => id);
}

export function localIsoDate(now = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function ordenarPilares(familia: string, pilares: readonly string[]): string[] {
  const orden = readIndex().familias[familia]?.orden ?? [];
  const wanted = new Set(pilares);
  const sorted = orden.filter((id) => wanted.has(id));
  for (const id of pilares) {
    if (!sorted.includes(id)) sorted.push(id);
  }
  return sorted;
}

function informeStem(entry: FamiliaEntry, pilar: string, alcance: Alcance): string {
  const informes = entry.informe ?? [];
  if (pilar === "revisiones") {
    const revision = informes.find((file) => file.includes("revision") && !file.includes("{N}"));
    if (!revision) throw new Error("la familia no tiene informe de revisiones");
    return revision.replace(/\.md$/, "");
  }
  if (alcance.kind === "cap") {
    const cap = informes.find((file) => file.includes("{N}"));
    if (!cap) throw new Error("la familia no tiene informe de capítulo");
    return cap.replaceAll("{N}", String(alcance.n)).replace(/\.md$/, "");
  }
  const relato = informes.find((file) => !file.includes("{N}") && !file.includes("revision"));
  if (!relato) throw new Error("la familia no tiene informe de relato");
  return relato.replace(/\.md$/, "");
}

export interface JobInput {
  vault: string;
  familia: string;
  pilar: string;
  alcance: "cap" | "relato";
  n?: number;
  model?: string;
  fecha?: string;
}

export function loadJob(input: JobInput): EvalJob {
  if (!/^[a-z0-9-]+$/.test(input.familia)) {
    throw new Error(`familia inválida: ${input.familia}`);
  }
  if (!/^[a-z0-9-]+$/.test(input.pilar)) {
    throw new Error(`pilar inválido: ${input.pilar}`);
  }

  const entry = readIndex().familias[input.familia];
  if (!entry?.pilares) {
    throw new Error(
      `familia desconocida o sin pilares: ${input.familia}. Familias: ${familiasConPilares().join(", ")}`,
    );
  }
  const pair = entry.pilares[input.pilar];
  if (!pair || pair.length < 2) {
    const ids = Object.keys(entry.pilares).join(", ");
    throw new Error(`pilar desconocido «${input.pilar}». Pilares de ${input.familia}: ${ids}`);
  }

  const seccion = SECCION[input.familia]?.[input.pilar];
  if (!seccion) {
    throw new Error(`sin encabezado de plantilla para ${input.familia}/${input.pilar}`);
  }

  const vault = path.resolve(input.vault);
  if (!existsSync(vault) || !statSync(vault).isDirectory()) {
    throw new Error(`no existe la carpeta del relato: ${vault}`);
  }

  let alcance: Alcance;
  if (input.alcance === "cap") {
    if (input.n == null || !Number.isInteger(input.n) || input.n < 1) {
      throw new Error("--alcance cap exige --n entero ≥ 1");
    }
    alcance = { kind: "cap", n: input.n };
  } else if (input.alcance === "relato") {
    if (input.n != null) throw new Error("--n solo vale con --alcance cap");
    alcance = { kind: "relato" };
  } else {
    throw new Error("--alcance debe ser cap o relato");
  }

  const skillPath = path.resolve(PACK_ROOT, pair[0]);
  const teoriaPath = path.resolve(PACK_ROOT, pair[1]);
  for (const file of [skillPath, teoriaPath]) {
    if (!file.startsWith(PACK_ROOT + path.sep) || !existsSync(file)) {
      throw new Error(`no está en el pack: ${file}`);
    }
  }

  const stem = informeStem(entry, input.pilar, alcance);
  const sidecarPath = path.join(vault, `${stem}_partial`, `${input.pilar}.md`);
  const informePath = path.join(vault, `${stem}.md`);
  const fuentes = [...(FUENTES[input.familia] ?? [])];
  const canon = [...(entry.canon ?? [])];

  return {
    vault,
    familia: input.familia,
    pilar: input.pilar,
    seccion,
    alcance,
    skillPath,
    teoriaPath,
    sidecarPath,
    informePath,
    fuentes,
    canon,
    fecha: input.fecha ?? localIsoDate(),
    model: input.model?.trim() || DEFAULT_MODEL,
  };
}

export function sidecarError(text: string, job: Pick<EvalJob, "pilar" | "seccion" | "fecha">): string | null {
  const body = text.replace(/^\uFEFF/, "").trim();
  if (!body) return "sidecar vacío";
  const lines = body.split(/\r?\n/);
  const first = lines[0]?.trim();
  if (first !== `## ${job.seccion}`) {
    return `la primera línea debe ser «## ${job.seccion}»`;
  }
  for (const line of lines) {
    if (line.trimStart().startsWith(">") && line.includes("[[")) {
      return "cita con wikilink; el blockquote va sin [[ ]]";
    }
  }
  if (job.pilar === "revisiones") {
    for (const heading of ["## Hallazgos", "## Propuesta de siguiente pasada"]) {
      if (!lines.some((line) => line.trim() === heading)) return `falta ${heading}`;
    }
    return null;
  }
  for (const heading of ["### Hallazgos", "### Propuestas"]) {
    if (!lines.some((line) => line.trim() === heading)) return `falta ${heading}`;
  }
  if (!body.includes(`**Evaluado:** ${job.fecha}`)) {
    return `falta **Evaluado:** ${job.fecha}`;
  }
  if (!/\*\*Nota:\*\*\s*\d+(?:\.\d+)?\/10/.test(body)) {
    return "falta **Nota:** N/10";
  }
  return null;
}
