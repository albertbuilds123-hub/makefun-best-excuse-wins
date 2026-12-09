// Best Excuse Wins — make.fun entry.
// One excuse, kept under 140 characters. Writes it to /output/entry.txt
// and reads it back to confirm it.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The work is finished — in my head, where it has been thriving unbothered for three weeks. I just need to type it out now.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, LINE, "utf8");
const back = readFileSync(outFile, "utf8");
if (back !== LINE) throw new Error("read-back mismatch");
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`excuse is ${LINE.length} chars, gate is 1-140`);
}
console.log(`wrote ${LINE.length} chars to ${outFile}`);
