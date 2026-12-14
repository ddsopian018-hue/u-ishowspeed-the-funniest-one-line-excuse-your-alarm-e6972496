import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/* The alarm clock speaks for itself: snoozed, thrown, and finally clocking out. */
const line =
  "You snoozed me nine times, threw me into the wall, then wanted a 7 a.m. encore — sorry, I clocked out and joined the nightstand union.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
