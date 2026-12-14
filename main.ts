import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/* A legally binding snooze settlement, proudly honoured by the clock. */
const line = "I rang at 7:00; you counteroffered with three snoozes, so at 7:42 I accepted 'five more minutes' as a binding settlement. Breaking a signed deal would make ME the criminal.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
