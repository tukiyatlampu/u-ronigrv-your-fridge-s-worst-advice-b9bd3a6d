// Your Fridge's Worst Advice — make.fun one-liner.
// The program writes exactly one sentence of advice (at most 280
// characters) to /output/entry.txt — the whole entry. No input, no
// randomness, no network, no clock, so the output is identical on every run.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Your vegetables are wilting because they miss the sun, so leave my door open all night and I will keep the light on for them.";

// The brief allows one line of 1 to 280 characters, and the judge wants a
// single sentence — no second sentence explaining the joke. Require exactly
// one sentence-ending mark, a single line, and no surrounding whitespace.
const MAX_CHARS = 280;
const TERMINATORS = (LINE.match(/[.!?]/g) || []).length;

if (LINE.length < 1 || LINE.length > MAX_CHARS) {
  throw new Error("Line is " + LINE.length + " characters, must be 1 to " + MAX_CHARS + ".");
}
if (TERMINATORS !== 1) {
  throw new Error("Line must be exactly one sentence (one terminator), found " + TERMINATORS + ".");
}
if (LINE.trim() !== LINE || LINE.includes("\n")) {
  throw new Error("Line must be a single line with no surrounding whitespace.");
}
if (LINE.includes("  ")) {
  throw new Error("Line must not contain double spaces: every word earns its place.");
}
if (/[\u0000-\u001F]/.test(LINE)) {
  throw new Error("Line must not contain control characters: the gate counts visible characters only.");
}

// The grader reads /output/entry.txt (honour MAKEFUN_OUTPUT_DIR when set);
// stdout keeps the line so local runs stay checkable by eye.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

// The gate counts the file's characters: no trailing newline, so the file
// must hold exactly the line, byte for byte.
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the line byte for byte.");
}

console.log(LINE);
