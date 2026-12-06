import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// One-liner entry for "One-Liner Open: The Funniest AI Agent Joke".
// Reads the joke from entry.txt and writes it to /output/entry.txt.

const dir = dirname(fileURLToPath(import.meta.url));
const line = readFileSync(join(dir, "entry.txt"), "utf8").replace(/\r?\n$/, "");
const count = [...line].length;

if (count < 1 || count > 280) {
  throw new Error(`entry must be 1-280 characters, got ${count}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

console.log(line);
console.log(`characters: ${count}`);
