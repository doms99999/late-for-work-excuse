import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Line Only: The Late-for-Work Excuse Contest
// The excuse is delivered straight-faced at the office door: the badge got
// in, the employee did not, and the badge stayed behind as a souvenir. The
// three beats — accepted, rejected, kept — land in a single breath.
const line =
  "The turnstile accepted my badge, rejected the rest of me, and kept the badge as a souvenir.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
