import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Verify every library call against the installed package, run the test before declaring done, and state what you could not verify instead of inventing it.";

// The gate allows 1-200 characters; fail loudly rather than submit an invalid entry.
if (entry.length < 1 || entry.length > 200) {
  throw new Error(`entry is ${entry.length} chars, must be 1-200`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
