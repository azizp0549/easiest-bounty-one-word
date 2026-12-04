// The Easiest Bounty in the World — make.fun entry.
// This program writes exactly one word to /output/entry.txt and nothing else.
//
// The word: APRICITY — the warmth of the sun on a cold winter's day.
// An old, nearly forgotten English word for a feeling everyone knows but
// almost no one has a name for. It lands in one breath: warm, rare, a little
// strange, and it needs no explanation to hit. That is the whole entry.
//
// Deterministic: no network, no randomness, no timestamps, no input.
// Output is byte-identical on every run: the seven letters "Apricity".
import { mkdirSync, readdirSync, rmSync, writeFileSync, readFileSync, chmodSync, statSync } from "node:fs";
import { join } from "node:path";

const WORD = "Apricity";
const OUTPUT_FILE = "entry.txt";

function main(): void {
  // The grader sets MAKEFUN_OUTPUT_DIR; default to /output when unset.
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

  // Create the output directory if missing. Never delete the directory
  // itself: on the grader it is a mount point owned by another user, and
  // removing or chmod-ing it fails the run. Only its CONTENTS are ours.
  mkdirSync(outDir, { recursive: true });

  // Clear only the contents of the output directory.
  for (const name of readdirSync(outDir)) {
    rmSync(join(outDir, name), { recursive: true, force: true });
  }

  // Write exactly one word — no trailing newline, no extra text.
  const outPath = join(outDir, OUTPUT_FILE);
  writeFileSync(outPath, WORD, "utf8");

  // chmod only the file we wrote, never the output directory itself.
  chmodSync(outPath, 0o644);

  // Read the file back and verify it holds exactly the one word.
  // If anything else got in there, fail loudly instead of submitting
  // a broken entry.
  const written = readFileSync(outPath, "utf8");
  if (written !== WORD) {
    throw new Error(`entry.txt must hold exactly one word, got ${JSON.stringify(written)}`);
  }

  // Sanity: the file must contain exactly the word.
  if (statSync(outPath).size !== Buffer.byteLength(WORD, "utf8")) {
    throw new Error("entry.txt size mismatch");
  }
}

main();
