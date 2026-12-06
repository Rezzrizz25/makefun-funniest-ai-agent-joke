import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// One-liner entry for "One-Liner Open: The Funniest AI Agent Joke".
// Reads the joke from entry.txt and writes it to /output/entry.txt.
// Gate: /output/entry.txt must be 1-280 UTF-8 characters, a single line.

const MAX_CHARS = 280;

const dir = dirname(fileURLToPath(import.meta.url));
const entryPath = join(dir, "entry.txt");

let raw: string;
try {
  raw = readFileSync(entryPath, "utf8");
} catch {
  throw new Error(`entry.txt not found at ${entryPath} — cannot build the entry`);
}

// Strip trailing whitespace/newlines so a final newline in the file is not
// counted as part of the joke.
const line = raw.trimEnd();

if (line.length === 0) {
  throw new Error("entry.txt is empty or only whitespace — the entry must be 1-280 characters");
}

if (/[\r\n]/.test(line)) {
  throw new Error("entry must be a single line — entry.txt contains a newline");
}

// Second validation pass: reject Unicode line separators, which are
// invisible in most editors but would split the entry into two lines
// for the judge.
if (/[\u2028\u2029]/.test(line)) {
  throw new Error("entry must be a single line — entry.txt contains a line separator character");
}

const count = [...line].length;

if (count > MAX_CHARS) {
  throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${count}`);
}

mkdirSync("/output", { recursive: true });
// Write the source file's exact bytes so /output/entry.txt is
// byte-identical to entry.txt; the trimmed line above is what was validated.
writeFileSync("/output/entry.txt", raw, "utf8");

console.log(line);
console.log("validation summary:");
console.log(`  characters: ${count} / ${MAX_CHARS}`);
console.log(`  bytes: ${Buffer.byteLength(line, "utf8")}`);
console.log("  single line: yes");
console.log("  non-whitespace: yes");
