import { writeFileSync, mkdirSync } from "node:fs";
// One-line entry: the excuse is exactly one line, 1-200 chars.
const ENTRY = "My GPS and I had a philosophical disagreement about whether the office exists, and I lost.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
try { mkdirSync(outDir, { recursive: true }); } catch {}
writeFileSync(`${outDir}/entry.txt`, ENTRY.endsWith("\n") ? ENTRY : ENTRY + "\n", "utf8");
process.stdout.write(ENTRY.endsWith("\n") ? ENTRY : ENTRY + "\n");
