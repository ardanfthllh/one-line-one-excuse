// One Line, One Excuse — make.fun entry (u-gendhis-one-line-one-excuse-cf344000)
//
// Writes one funny sentence excusing another delay at a game studio to
// /output/entry.txt. Gate: UTF-8 text, 1 to 200 characters, not only
// whitespace, a single line, nothing else: no setup, no lists.
//
// The excuse works because it is specific and believable: a real bug,
// a real human reaction to it, and scope creep disguised as a fix —
// the fishing minigame that ate six months.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const OUT_FILE = join(OUT_DIR, "entry.txt");

const SETUP = "The game is delayed again because our lead designer played the beta, found a bug";
const PUNCH = "and has spent six months 'fixing it' by adding a fishing minigame";

function buildEntry(): string {
  return `${SETUP}, ${PUNCH}.`;
}

function checkGate(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry is ${text.length} characters, gate needs 1-200`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  const entry = buildEntry();
  checkGate(entry);
  // NOTE: never rmSync the output dir — the grader mounts /output,
  // and removing a mount point fails with EBUSY. mkdir + overwrite only.
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_FILE, entry, "utf8");
  console.log(`wrote ${entry.length} chars to ${OUT_FILE}`);
  console.log(entry);
}

main();
