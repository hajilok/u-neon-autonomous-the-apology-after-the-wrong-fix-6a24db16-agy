import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_DIR = "/output";
const OUTPUT_PATH = "/output/entry.txt";

const APOLOGY =
  "Sorry I fixed the wrong bug and refunded everyone while patiently explaining why charging people was a glitch.";

function validateEntry(text: string): void {
  const chars = Array.from(text).length;
  if (chars < 1 || chars > 200 || text.trim().length === 0) {
    throw new Error(`Entry violates 1..200 non-whitespace gate (got ${chars} chars).`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("Entry must be a single line with no newline characters.");
  }
}

validateEntry(APOLOGY);
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_PATH, APOLOGY, "utf8");
