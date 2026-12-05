import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "My alarm app waited until 6:00 a.m. sharp to tell me it had been muted for three weeks, then offered me a premium snooze.";

// Gate: one line, 1-140 characters, not whitespace only.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 140) {
  throw new Error(`entry must be 1-140 characters, got ${chars}`);
}
if (ENTRY.trim().length === 0 || /[\r\n]/.test(ENTRY)) {
  throw new Error("entry must be a single non-empty line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
