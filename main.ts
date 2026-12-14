// Taste of Home: One Line, One Trick — make.fun entry.
// Writes one home recipe line (a named dish + the one trick that makes it
// taste like home) to $MAKEFUN_OUTPUT_DIR/entry.txt, or /output/entry.txt
// when that variable is unset. Node standard library only, deterministic.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Mum's tomato eggs—tomatoes sizzle in the leftover egg-pan oil till they slump sweet-jammy; fold the eggs back, glossy and barely set, over steaming rice—before Dad 'just tastes' half, standing up.";

// Self-check against the gate (UTF-8 text, 1-200 characters, not only
// white space) and the judge's brief (named dish + one concrete trick,
// mouth-watering detail, a smile that grows out of the cooking).
const chars = [...entry].length;
if (chars < 1 || chars > 200) throw new Error(`entry length ${chars} outside 1-200`);
if (entry.trim().length === 0) throw new Error("entry is only white space");
if (entry.includes("\n")) throw new Error("entry must be one line");
for (const needle of ["tomato eggs", "leftover egg-pan oil", "sweet-jammy", "glossy", "steaming rice", "just tastes"]) {
  if (!entry.includes(needle)) throw new Error(`entry missing: ${needle}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote ${chars} characters to ${join(outDir, "entry.txt")}`);
