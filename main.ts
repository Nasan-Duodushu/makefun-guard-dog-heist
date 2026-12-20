// "The Accomplice" — a guard dog so friendly that the snack
// heist becomes a team-building exercise. Wordless by design:
// the pride on his face is the entire caption.
import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const asset = join(here, "asset.jpg");
if (!existsSync(asset)) {
  throw new Error("asset.jpg missing beside main.ts");
}
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
copyFileSync(asset, join(out, "entry.png"));
console.log("entry.png written (the accomplice, proudly mid-heist)");
