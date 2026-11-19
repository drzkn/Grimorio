import { DEFAULT_MODEL } from "./catalog.js";

export class CliError extends Error {}

export interface PilarArgs {
  vault: string;
  familia: string;
  pilar: string;
  alcance: "cap" | "relato";
  n?: number;
  model: string;
  dryRun: boolean;
}

export interface FamiliaArgs {
  vault: string;
  familia: string;
  pilares: string[];
  alcance: "cap" | "relato";
  n?: number;
  model: string;
  dryRun: boolean;
}

type FlagMap = Map<string, string | true>;

function parseFlags(argv: readonly string[]): FlagMap {
  const flags: FlagMap = new Map();
  for (let i = 0; i < argv.length; i++) {
    const token = argv[i];
    if (token === undefined) continue;
    if (!token.startsWith("--")) throw new CliError(`argumento inesperado: ${token}`);
    const key = token.slice(2);
    if (!key) throw new CliError("flag vacía");
    const next = argv[i + 1];
    if (next === undefined || next.startsWith("--")) {
      flags.set(key, true);
      continue;
    }
    flags.set(key, next);
    i++;
  }
  return flags;
}

function requireString(flags: FlagMap, name: string): string {
  const value = flags.get(name);
  if (typeof value !== "string" || value.trim() === "") {
    throw new CliError(`falta --${name}`);
  }
  return value.trim();
}

function alcanceDe(flags: FlagMap): { alcance: "cap" | "relato"; n?: number } {
  const alcance = requireString(flags, "alcance");
  if (alcance !== "cap" && alcance !== "relato") {
    throw new CliError("--alcance debe ser cap o relato");
  }
  const rawN = flags.get("n");
  if (alcance === "relato") {
    if (rawN !== undefined) throw new CliError("--n solo vale con --alcance cap");
    return { alcance };
  }
  if (typeof rawN !== "string") throw new CliError("--alcance cap exige --n");
  if (!/^[1-9]\d*$/.test(rawN)) throw new CliError("--n debe ser un entero ≥ 1");
  return { alcance, n: Number(rawN) };
}

function modelDe(flags: FlagMap): string {
  const model = flags.get("model");
  if (model === undefined) return DEFAULT_MODEL;
  if (typeof model !== "string" || model.trim() === "") throw new CliError("--model vacío");
  return model.trim();
}

function dryRunDe(flags: FlagMap): boolean {
  const value = flags.get("dry-run");
  if (value === undefined) return false;
  if (value === true) return true;
  throw new CliError("--dry-run no lleva valor");
}

const PILAR_FLAGS = new Set(["help", "vault", "familia", "pilar", "alcance", "n", "model", "dry-run"]);
const FAMILIA_FLAGS = new Set(["help", "vault", "familia", "pilares", "alcance", "n", "model", "dry-run"]);

function rejectUnknown(flags: FlagMap, allowed: Set<string>): void {
  for (const key of flags.keys()) {
    if (!allowed.has(key)) throw new CliError(`flag desconocida: --${key}`);
  }
}

export function wantsHelp(argv: readonly string[]): boolean {
  return argv.includes("--help") || argv.includes("-h");
}

export function parsePilarArgs(argv: readonly string[]): PilarArgs {
  const flags = parseFlags(argv);
  rejectUnknown(flags, PILAR_FLAGS);
  const { alcance, n } = alcanceDe(flags);
  return {
    vault: requireString(flags, "vault"),
    familia: requireString(flags, "familia"),
    pilar: requireString(flags, "pilar"),
    alcance,
    n,
    model: modelDe(flags),
    dryRun: dryRunDe(flags),
  };
}

export function parseFamiliaArgs(argv: readonly string[]): FamiliaArgs {
  const flags = parseFlags(argv);
  rejectUnknown(flags, FAMILIA_FLAGS);
  const { alcance, n } = alcanceDe(flags);
  const raw = requireString(flags, "pilares");
  const pilares = raw
    .split(",")
    .map((id) => id.trim())
    .filter((id) => id.length > 0);
  if (pilares.length < 2) {
    throw new CliError("eval-familia exige 2 o más pilares; un pilar se evalúa en el chat");
  }
  const seen = new Set<string>();
  for (const id of pilares) {
    if (seen.has(id)) throw new CliError(`pilar repetido: ${id}`);
    seen.add(id);
  }
  return {
    vault: requireString(flags, "vault"),
    familia: requireString(flags, "familia"),
    pilares,
    alcance,
    n,
    model: modelDe(flags),
    dryRun: dryRunDe(flags),
  };
}

export const PILAR_HELP = `eval-pilar — un pilar, un proceso, un sidecar

npx tsx eval-pilar.ts \\
  --vault "<ruta del relato>" \\
  --familia ppr \\
  --pilar promesa \\
  --alcance cap --n 3

--alcance relato omite --n. --model (defecto ${DEFAULT_MODEL}). --dry-run no llama al SDK.
Exit 0 finished, 1 startup failed, 2 run failed.
`;

export const FAMILIA_HELP = `eval-familia — Promise.all de un proceso por pilar

npx tsx eval-familia.ts \\
  --vault "<ruta del relato>" \\
  --familia ppr \\
  --pilares promesa,progreso \\
  --alcance cap --n 3

Exige 2 o más pilares. Exit 1 si algún hijo no arranca; si no, 2 si algún run falla; si no, 0.
`;
