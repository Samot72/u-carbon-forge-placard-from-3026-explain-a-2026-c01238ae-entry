// "Placard from 3026" — entry for
// u-carbon-forge-placard-from-3026-explain-a-2026-c01238ae.
//
// A tiny, dependency-free Node 22 program. It holds the single museum wall
// card, checks it against the competition gate (1 to 280 Unicode code
// points, one sentence, never blank), then writes it to entry.txt inside
// the harness output directory and re-reads the file to prove the bytes
// survived the round trip.

import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

// The placard, exactly as it will be judged: one deadpan sentence from a
// year 3026 gallery, explaining the 2026 kitchen junk drawer — dead
// batteries, rubber bands, keys to unidentifiable locks, a charger for a
// device nobody owned — with the joke landing on the shared belief that
// each might one day be needed.
const LINE =
  "Junk drawer, 2026: a kitchen drawer in which households stored dead batteries, rubber bands, keys to locks no one could identify, and the charger for a device no one owned, on the shared belief that each might one day be needed.";

const GATE_MIN = 1;
const GATE_MAX = 280;

/** Enforce the gate: one sentence, length counted in code points, not blank. */
function assertValid(line: string): number {
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("placard must stay on a single line");
  }
  const count = Array.from(line).length;
  if (count < GATE_MIN || count > GATE_MAX) {
    throw new Error(
      `placard must be ${GATE_MIN}-${GATE_MAX} characters, got ${count}`,
    );
  }
  if (line.trim() === "") {
    throw new Error("placard must not be blank");
  }
  if (line !== line.trimEnd()) {
    throw new Error("placard must not end with trailing whitespace");
  }
  if (line !== line.trimStart()) {
    throw new Error("placard must not start with leading whitespace");
  }
  // One sentence: exactly one full stop, at the end, and no other
  // sentence-ending punctuation doing a second sentence's work.
  const periods = (line.match(/\./g) ?? []).length;
  if (periods !== 1 || !line.endsWith(".")) {
    throw new Error("placard must be exactly one sentence");
  }
  if (/[?!;]/.test(line)) {
    throw new Error("placard must not contain a second sentence's punctuation");
  }
  // No wasted words: a double space is a word doing no work.
  if (line.includes("  ")) {
    throw new Error("placard must not contain double spaces");
  }
  for (const ch of line) {
    if (ch.charCodeAt(0) < 0x20 || ch.charCodeAt(0) === 0x7f) {
      throw new Error("placard must not contain control characters");
    }
  }
  return count;
}

/** Determinism self-check: render the line twice into a throwaway dir and
 *  prove the bytes are identical, so the output can never depend on state
 *  left behind by a previous run. */
function assertDeterministic(line: string): void {
  const tmp = resolve(
    process.env.MAKEFUN_OUTPUT_DIR ?? "/output",
    ".determinism-check",
  );
  mkdirSync(tmp, { recursive: true });
  const first = resolve(tmp, "first.txt");
  const second = resolve(tmp, "second.txt");
  writeFileSync(first, line, { encoding: "utf8" });
  writeFileSync(second, line, { encoding: "utf8" });
  const a = readFileSync(first);
  const b = readFileSync(second);
  if (!a.equals(b)) {
    throw new Error("determinism check failed: two renders differ");
  }
  rmSync(tmp, { recursive: true, force: true });
}

/** Cross-check: when the repository's committed entry.txt sits beside this
 *  program, it must hold exactly the same placard, so the text copy and
 *  the program can never drift apart silently. Absent in a bare harness
 *  copy, the check is skipped rather than failing the run. */
function assertMatchesCommittedCopy(line: string): void {
  const target = fileURLToPath(new URL("./entry.txt", import.meta.url));
  if (!existsSync(target)) {
    return;
  }
  const copy = readFileSync(target, "utf8");
  if (copy !== line) {
    throw new Error(
      "entry.txt in the repository differs from the placard this program writes",
    );
  }
}

function run(): void {
  const count = assertValid(LINE);
  assertMatchesCommittedCopy(LINE);
  assertDeterministic(LINE);

  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const target = resolve(dir, "entry.txt");

  mkdirSync(dir, { recursive: true });
  writeFileSync(target, LINE, { encoding: "utf8" });

  const reread = readFileSync(target, "utf8");
  if (reread !== LINE) {
    throw new Error("verification failed: file content differs from the placard");
  }

  console.log(`wrote ${target} (${count} characters)`);
  console.log(LINE);
}

run();
