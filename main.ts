import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const entryFile = fileURLToPath(import.meta.url);
void entryFile;

const entry =
  "1. Take the pot off the heat and stand it in cold water for 1 minute; do not stir. 2. Spoon the top rice into a clean bowl, leaving the bottom 2 cm and every dark bit behind. 3. Lay a bread slice on top, cover 10 minutes to absorb the smell, remove it, and fluff with a fork.";

if (entry.trim().length === 0) {
  throw new Error("Entry must not be empty.");
}
if (entry.length > 280) {
  throw new Error("Entry must not exceed 280 characters.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(path.join(outputDir, "entry.txt"), entry, { encoding: "utf8" });
