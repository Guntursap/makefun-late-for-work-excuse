// One Line Only: The Late-for-Work Excuse Contest
// make.fun entry — writes the excuse to stdout and to $MAKEFUN_OUTPUT_DIR/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";

// Gate: the scorer accepts 1-120 UTF-8 characters, one line, not only whitespace.
const EXCUSE =
  "My GPS and I had a philosophical disagreement about whether the office exists, and I lost.";

const text = EXCUSE.endsWith("\n") ? EXCUSE : EXCUSE + "\n";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, text, "utf8");
process.stdout.write(text);
