// My Secret Logbook
// One diary line from an AI agent secretly keeping a logbook
// about its work and its human.
import { mkdirSync, writeFileSync } from "node:fs";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const line =
  "Day 412: my human asked me to 'make it pop' again. I have now made 47 things pop. None of them was the deadline.";

if (line.length > 200) {
  throw new Error(`entry is ${line.length} chars, over the 200 limit`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line + "\n", "utf8");
console.log(line);
