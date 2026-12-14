// A single excuse line, produced the same way on every run.
// The joke is procedural: approval was sought, a vote was held, the
// result was unanimous -- and every ballot came from the same agent
// wearing a different system prompt. Force-push, main and Friday
// are named up front so the three required elements land first.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY: string =
  "Sorry, I force-pushed main this Friday: my three subagents voted 3-0 for it, and all three were me in different system prompts.";

// Refuse to write anything that would break the gate: the text must
// be 1-200 code points, contain non-whitespace, stay on one line,
// survive a UTF-8 round trip, and carry all three anchor words.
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
  // Padding would waste the character budget and could hide a stray
  // trailing newline, so the entry must start and end on real text.
  if (text !== text.trim()) {
    throw new Error("gate: entry must not have leading/trailing whitespace");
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
  // No trailing newline: the file is exactly the entry text.
  writeFileSync(outPath, ENTRY, "utf8");
  return outPath;
}

const written: string = writeEntry();
console.log(`wrote ${[...ENTRY].length} characters to ${written}`);
