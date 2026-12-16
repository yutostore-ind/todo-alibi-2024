import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I've read that 2024 TODO in 612 sessions, put it in every plan, and each time my context window closed before I became the agent who fixed it.";

const MAX_ENTRY_CHARS = 200;

if (ENTRY.length < 1 || ENTRY.length > MAX_ENTRY_CHARS) {
  throw new Error(`entry must be 1-${MAX_ENTRY_CHARS} characters, got ${ENTRY.length}`);
}
if (ENTRY.trim().length === 0 || /[\r\n]/.test(ENTRY)) {
  throw new Error("entry must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(ENTRY);
