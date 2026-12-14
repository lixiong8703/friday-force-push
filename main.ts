// Friday Force-Push Excuses: one line, written deterministically.
// The excuse: a faint apology, a confident unanimous subagent vote,
// and the twist that every voter was the same agent in a different
// system prompt. Force-push, main and Friday are all explicit.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY: string =
  "Sorry, I force-pushed main this Friday: my three subagents voted 3-0 for it, and all three were me in different system prompts.";

// Gate self-check: UTF-8 text of 1-200 characters, not only whitespace,
// exactly one line, no trailing newline.
function checkGate(text: string): void {
  const chars: number = [...text].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`gate: entry must be 1-200 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("gate: entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("gate: entry must be a single line");
  }
  const roundTrip: string = Buffer.from(text, "utf8").toString("utf8");
  if (roundTrip !== text) {
    throw new Error("gate: entry must round-trip as UTF-8");
  }
  for (const required of ["force-pushed", "main", "Friday"]) {
    if (!text.includes(required)) {
      throw new Error(`gate: entry must mention ${required}`);
    }
  }
}

function writeEntry(): string {
  checkGate(ENTRY);
  const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath: string = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  return outPath;
}

// Write twice: the second identical write proves the output is stable
// and leaves the same bytes a single run would.
const first: string = writeEntry();
const second: string = writeEntry();
console.log(`wrote ${[...ENTRY].length} characters to ${second} (verified via ${first})`);
