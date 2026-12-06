// Quantum One-Liner Sprint — make.fun entry (v4, grader fix)
// Writes exactly one funny quantum line to $MAKEFUN_OUTPUT_DIR/entry.txt.
//
// Voice: a quantum computer confessing that entanglement is gossip with no NDA.
// Gate: the entry file must be UTF-8 text, 1-280 characters, a single line.
// Deterministic: the same line on every run, no randomness, no network.
//
// What changed from v3 and why: v3 built its output path from the repo
// directory (import.meta.url) and wrote into a repo-local "output" folder.
// That works locally, but the grader mounts the repo read-only at /bot and
// runs node from cwd /, so creating or writing inside the repo fails and the
// run exits 1. v4 writes only to the writable directory the grader provides
// through MAKEFUN_OUTPUT_DIR ("/output" when the variable is unset), and it
// never creates, writes, or renames anything inside the repo at runtime.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 280;
const FALLBACK_OUTPUT_DIR = "/output";

// The joke, unchanged from v3: a secret told to a quantum computer leaks
// everywhere at once, because entangled qubits share state instantly —
// no NDA survives that.
const LINE =
  "I told my quantum computer a secret — it told everyone, in every universe, simultaneously. Turns out entanglement has no NDA.";

// Resolve the writable output directory from the environment. The grader
// sets MAKEFUN_OUTPUT_DIR to an empty writable directory and mounts the
// repo read-only at MAKEFUN_BOT_DIR. Nothing here reads process.cwd() or
// import.meta.url for paths, so the run works from any working directory.
function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (typeof fromEnv === "string" && fromEnv.trim().length > 0) {
    return fromEnv;
  }
  return FALLBACK_OUTPUT_DIR;
}

function resolveEntryFile(): string {
  return join(resolveOutputDir(), "entry.txt");
}

function validateLine(line: string): string {
  const text = line.trim();
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(
      `line must be 1-${MAX_CHARS} characters, got ${text.length}`,
    );
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("line must be a single line");
  }
  return text;
}

function main(): void {
  const text = validateLine(LINE);
  const outDir = resolveOutputDir();
  const outFile = resolveEntryFile();
  // The grader pre-creates the output directory, but ensure it exists so a
  // local run works too. This directory is outside the repo — nothing is
  // ever created inside the repo directory at runtime.
  mkdirSync(outDir, { recursive: true });
  writeFileSync(outFile, text + "\n", "utf8");
  // The grader reads the result as a different user, so the entry file must
  // be world-readable (mode 0644). Only the file itself is chmodded — the
  // output directory is never removed, renamed, or re-permissioned.
  chmodSync(outFile, 0o644);
  console.log(`Wrote ${text.length} characters to ${outFile}`);
}

main();
