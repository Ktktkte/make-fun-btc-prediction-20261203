import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve paths relative to this script file, never process.cwd().
const scriptDir = dirname(fileURLToPath(import.meta.url));
void scriptDir;

function buildEntry(): string {
  const anchorPrice = 53469;
  const support = 52000;
  const target = 55400;
  const invalidationTarget = 49800;
  return (
    `Bitcoin closes 6 December at $${target.toLocaleString("en-US")}. ` +
    `After a 10% flush to $${anchorPrice.toLocaleString("en-US")}, buyers held ` +
    `$${support.toLocaleString("en-US")} and weekend short-covering pulls price ` +
    `part-way back toward $56,000. Wrong if $${support.toLocaleString("en-US")} ` +
    `breaks and holds — then $${invalidationTarget.toLocaleString("en-US")} follows.`
  );
}

const entry = buildEntry();
if (entry.length < 1 || entry.length > 280) {
  throw new Error(`entry.txt must be 1-280 chars, got ${entry.length}`);
}
if (!/\$\d{2,3},\d{3}/.test(entry)) {
  throw new Error("entry must contain a definite USD price");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) throw new Error("MAKEFUN_OUTPUT_DIR is not set");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`Wrote entry.txt (${entry.length} chars)`);
