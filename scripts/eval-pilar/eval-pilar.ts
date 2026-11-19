import { existsSync } from "node:fs";
import { mkdir, readFile, rename, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parsePilarArgs, PILAR_HELP, wantsHelp } from "./args.js";
import { loadJob, sidecarError, type EvalJob } from "./catalog.js";
import { buildDelegadoPrompt } from "./prompt.js";

function failStartup(message: string): never {
  console.error(`startup failed: ${message}`);
  process.exit(1);
}

function assertNodeForSdk(): void {
  const [major = 0, minor = 0] = process.versions.node.split(".").map(Number);
  if (major < 22 || (major === 22 && minor < 13)) {
    failStartup(`Node ${process.versions.node}; @cursor/sdk exige >=22.13`);
  }
}

function backupPath(job: EvalJob): string {
  return path.join(tmpdir(), `eval-pilar-${process.pid}-${job.familia}-${job.pilar}.md`);
}

/** Move any previous sidecar aside so a finished run cannot pass on stale text. */
async function parkSidecar(job: EvalJob): Promise<string | undefined> {
  if (!existsSync(job.sidecarPath)) return undefined;
  const bak = backupPath(job);
  await rm(bak, { force: true });
  await rename(job.sidecarPath, bak);
  return bak;
}

async function restoreSidecar(job: EvalJob, bak: string | undefined): Promise<void> {
  if (!bak || !existsSync(bak)) return;
  if (!existsSync(job.sidecarPath)) await rename(bak, job.sidecarPath);
  else await rm(bak, { force: true });
}

async function runAgent(job: EvalJob, prompt: string): Promise<void> {
  assertNodeForSdk();
  const apiKey = process.env.CURSOR_API_KEY?.trim();
  if (!apiKey) failStartup("falta CURSOR_API_KEY (Dashboard → Integrations)");

  const { Agent, CursorAgentError } = await import("@cursor/sdk");
  await mkdir(path.dirname(job.sidecarPath), { recursive: true });
  const parked = await parkSidecar(job);

  let result;
  try {
    result = await Agent.prompt(prompt, {
      apiKey,
      model: { id: job.model },
      name: `eval-${job.familia}-${job.pilar}`,
      tools: ["read", "edit", "grep", "glob", "ls"],
      local: {
        cwd: job.vault,
        settingSources: [],
        // Pack lives outside the vault cwd. Sandbox on would block those reads.
        sandboxOptions: { enabled: false },
      },
    });
  } catch (err) {
    await restoreSidecar(job, parked);
    if (err instanceof CursorAgentError) {
      failStartup(`${err.message}, retryable=${err.isRetryable}`);
    }
    throw err;
  }
  const wrote = existsSync(job.sidecarPath);
  if (!wrote) {
    await restoreSidecar(job, parked);
    const detail = result.status === "error" ? (result.error?.message ?? "error") : result.status;
    console.error(`run failed: ${result.id} sidecar ausente (${detail}): ${job.sidecarPath}`);
    process.exit(2);
  }
  if (parked) await rm(parked, { force: true });

  if (result.status === "error") {
    const detail = result.error?.message ?? "error";
    console.error(`run failed: ${result.id} ${detail}`);
    process.exit(2);
  }
  if (result.status === "cancelled") {
    console.error(`run failed: ${result.id} cancelled`);
    process.exit(2);
  }

  const text = await readFile(job.sidecarPath, "utf8");
  const problem = sidecarError(text, job);
  if (problem) {
    console.error(`run failed: ${result.id} sidecar inválido: ${problem}`);
    process.exit(2);
  }

  console.log(`status: ${result.status}`);
  console.log(`run: ${result.id}`);
  console.log(`sidecar: ${job.sidecarPath}`);
}

async function main(): Promise<void> {
  if (wantsHelp(process.argv.slice(2))) {
    process.stdout.write(PILAR_HELP);
    return;
  }
  let job: EvalJob;
  let dryRun = false;
  try {
    const args = parsePilarArgs(process.argv.slice(2));
    dryRun = args.dryRun;
    job = loadJob(args);
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    failStartup(message);
  }

  const prompt = buildDelegadoPrompt(job);
  if (dryRun) {
    console.log(`sidecar: ${job.sidecarPath}`);
    console.log(`section: ${job.seccion}`);
    console.log("--- prompt ---");
    console.log(prompt);
    return;
  }
  await runAgent(job, prompt);
}

const isDirect = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isDirect) {
  main().catch((err: unknown) => {
    const message = err instanceof Error ? err.message : String(err);
    failStartup(message);
  });
}
