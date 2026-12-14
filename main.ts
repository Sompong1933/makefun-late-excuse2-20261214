// The Funniest One-Line Excuse for Being Late
// One short excuse you'd actually send when running behind, max 140 chars.
// Run: node main.ts
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry, running five minutes behind — the bus driver stopped to help a man move a couch and somehow I became the other end of it.";
console.log(line);
try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
} catch {
  // Outside the grading sandbox /output may not be writable; stdout is the entry.
}
