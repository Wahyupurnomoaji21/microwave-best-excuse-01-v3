// The Microwave's Best Excuse — v3: the soup is an introvert.
//
// Fresh angle, not a rewording of v1 or v2: the microwave did its job and
// delivered the heat, but the soup hid in the corner of the bowl and
// refused to warm up to anyone. Nothing is broken, nobody resigned, and
// the plate is innocent this time — the soup simply declined every degree
// it was offered. The punchline turns on "warm up to", which means two
// things at once: the soup would not take the heat, and would not make
// friends with it.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY_LINE =
  "I sent the heat in, but your soup is an introvert — it hid in the corner of the bowl and refused to warm up to anyone.";

const LIMIT = 280;

function checkLine(text: string): void {
  const chars = [...text];
  if (chars.length < 1) {
    throw new Error("entry gate failed: entry is empty");
  }
  if (chars.length > LIMIT) {
    throw new Error(
      `entry gate failed: ${chars.length} characters, limit is ${LIMIT}`,
    );
  }
  if (text !== text.trim()) {
    throw new Error("entry gate failed: leading or trailing whitespace");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry gate failed: entry must be one line");
  }
  if (/[\u0000-\u001f\u007f]/.test(text)) {
    throw new Error("entry gate failed: entry contains control characters");
  }
}

function outputFile(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv) return resolve(fromEnv, "entry.txt");
  const here = dirname(fileURLToPath(import.meta.url));
  return join(here, "output", "entry.txt");
}

checkLine(ENTRY_LINE);

const destination = outputFile();
mkdirSync(dirname(destination), { recursive: true });
writeFileSync(destination, ENTRY_LINE, "utf8");

// Read back what was written: the grader reads this file, so a short or
// mangled write must fail loudly instead of passing as a good run.
const roundTrip = readFileSync(destination, "utf8");
if (roundTrip !== ENTRY_LINE) {
  throw new Error("entry gate failed: read-back mismatch in entry.txt");
}
