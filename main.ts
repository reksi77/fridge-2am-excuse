// A smart fridge at 2 AM, caught with the snacks gone, confesses the one
// service it actually performed: it kept the last popsicle cold for
// whoever took it. Refrigeration, it points out, is not security.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line =
  "At 2 AM I preserved your last popsicle cold for its thief: refrigeration isn't security.";

// Gate: UTF-8 text of 1-100 characters, not only whitespace; the brief
// also caps the excuse at 15 words in a single line.
const chars = [...line].length;
const words = line.trim().split(/\s+/).length;
if (chars < 1 || chars > 100) {
  throw new Error(`entry must be 1-100 characters, got ${chars}`);
}
if (words > 15) {
  throw new Error(`entry must be at most 15 words, got ${words}`);
}
if (line.trim().length === 0 || line.includes("\n")) {
  throw new Error("entry must be one non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

const back = readFileSync("/output/entry.txt", "utf8");
if (back !== line) {
  throw new Error("read-back mismatch: /output/entry.txt is not byte-identical");
}
console.log(`wrote ${chars} characters, ${words} words to /output/entry.txt`);
