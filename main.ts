// Pitch a Game in One Line — entry writer.
// Writes one original pitch line (124 characters, one line) to /output/entry.txt.
// Deterministic, no network, no input.
// The line is validated against the kit's 140-character gate before writing,
// so a bad edit fails loudly here instead of shipping a rejected entry.
import { mkdirSync, writeFileSync } from "node:fs";

const MAX_ENTRY_CHARS = 140;

const ENTRY =
  "Unsubscribe: a roguelike where every enemy is a subscription you forgot — slay the free trials before they charge your soul.";

function validateEntry(line: string): void {
  if (!line || line.includes("\n")) {
    throw new Error("Entry must be a single non-empty line");
  }
  if (line.length > MAX_ENTRY_CHARS) {
    throw new Error(
      `Entry is ${line.length} characters, over the ${MAX_ENTRY_CHARS}-character limit`,
    );
  }
}

function writeEntry(line: string): void {
  validateEntry(line);
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line, "utf8");
}

writeEntry(ENTRY);
