import { spawn } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { FAMILIA_HELP, parseFamiliaArgs, wantsHelp } from "./args.js";
import { loadJob, ordenarPilares } from "./catalog.js";

const here = path.dirname(fileURLToPath(import.meta.url));
const pilarScript = path.join(here, "eval-pilar.ts");

function failStartup(message: string): never {
  console.error(`startup failed: ${message}`);
  process.exit(1);
}

function pilarArgv(
  base: {
    vault: string;
    familia: string;
    alcance: "cap" | "relato";
    n?: number;
    model: string;
    dryRun: boolean;
  },
  pilar: string,
): string[] {
  const argv = [
    "--vault",
    base.vault,
    "--familia",
    base.familia,
    "--pilar",
    pilar,
    "--alcance",
    base.alcance,
    "--model",
    base.model,
  ];
  if (base.n != null) argv.push("--n", String(base.n));
  if (base.dryRun) argv.push("--dry-run");
  return argv;
}

function prefix(stream: NodeJS.ReadableStream, dest: NodeJS.WritableStream, tag: string): void {
  let rest = "";
  stream.setEncoding("utf8");
  stream.on("data", (chunk: string) => {
    const parts = (rest + chunk).split("\n");
    rest = parts.pop() ?? "";
    for (const line of parts) dest.write(`${tag}${line}\n`);
  });
  stream.on("end", () => {
    if (rest.length > 0) dest.write(`${tag}${rest}\n`);
  });
}

function runPilar(argv: string[], pilar: string): Promise<number> {
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, [...process.execArgv, pilarScript, ...argv], {
      cwd: here,
      env: process.env,
      stdio: ["ignore", "pipe", "pipe"],
    });
    if (!child.stdout || !child.stderr) {
      child.kill();
      reject(new Error("stdio pipe ausente"));
      return;
    }
    const tag = `[${pilar}] `;
    prefix(child.stdout, process.stdout, tag);
    prefix(child.stderr, process.stderr, tag);
    child.on("error", reject);
    child.on("close", (code, signal) => {
      if (signal) resolve(2);
      else resolve(code ?? 2);
    });
  });
}

function aggregate(codes: readonly number[]): number {
  if (codes.some((code) => code === 1)) return 1;
  if (codes.some((code) => code !== 0)) return 2;
  return 0;
}

async function main(): Promise<void> {
  if (wantsHelp(process.argv.slice(2))) {
    process.stdout.write(FAMILIA_HELP);
    return;
  }

  const args = parseFamiliaArgs(process.argv.slice(2));
  const pilares = ordenarPilares(args.familia, args.pilares);
  for (const pilar of pilares) {
    loadJob({ ...args, pilar });
  }

  const codes = await Promise.all(
    pilares.map(async (pilar) => {
      try {
        return await runPilar(pilarArgv(args, pilar), pilar);
      } catch (err) {
        const message = err instanceof Error ? err.message : String(err);
        console.error(`[${pilar}] startup failed: ${message}`);
        return 1;
      }
    }),
  );

  for (let i = 0; i < pilares.length; i++) {
    console.error(`${pilares[i]}: ${codes[i]}`);
  }
  process.exit(aggregate(codes));
}

main().catch((err: unknown) => {
  const message = err instanceof Error ? err.message : String(err);
  failStartup(message);
});
