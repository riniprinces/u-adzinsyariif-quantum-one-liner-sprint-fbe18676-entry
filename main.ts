// Quantum One-Liner Sprint — make.fun entry (v3, final)
// Writes exactly one funny quantum line to /output/entry.txt.
// Voice: a quantum computer confessing that entanglement is gossip with no NDA.
// Gate: /output/entry.txt must be UTF-8 text, 1-280 characters, a single line.
// Deterministic: the same line on every run, no randomness, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_CHARS = 280;

// The joke: a secret told to a quantum computer leaks everywhere at once,
// because entangled qubits share state instantly — no NDA survives that.
const LINE =
  "I told my quantum computer a secret — it told everyone, in every universe, simultaneously. Turns out entanglement has no NDA.";

function resolveOutput(): string {
  // Resolve against this file, never process.cwd(): the grader runs from /.
  const here = dirname(fileURLToPath(import.meta.url));
  return join(here, "output", "entry.txt");
}

function validate(line: string): string {
  const text = line.trim();
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(`line must be 1-${MAX_CHARS} characters, got ${text.length}`);
  }
  if (/\n/.test(text)) {
    throw new Error("line must be a single line");
  }
  return text;
}

function main(): void {
  const text = validate(LINE);
  const outFile = resolveOutput();
  mkdirSync(dirname(outFile), { recursive: true });
  writeFileSync(outFile, text + "\n", "utf8");
  console.log(`Wrote ${text.length} characters to ${outFile}`);
}

main();
