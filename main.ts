// Pitch a Game in One Line — entry writer.
// Writes one original pitch line (124 characters, one line) to /output/entry.txt.
// Deterministic, no network, no input.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Unsubscribe: a roguelike where every enemy is a subscription you forgot — slay the free trials before they charge your soul.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
