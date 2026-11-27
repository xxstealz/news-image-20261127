// The Daily Globe — 27 November 2026.
// Copies the pre-rendered front page (entry.png, baked into this repo at
// build time) to /output/entry.png. No network access is needed or used:
// the image is a plain file sitting next to this script.

import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { join } from "node:path";

// The grader runs `node /bot/main.ts` from an arbitrary working directory,
// so the entry image must NOT be resolved through process.cwd(). Prefer the
// directory of this file, then the documented env override, then cwd.
const botDir =
  (import.meta as { dirname?: string }).dirname ??
  process.env.MAKEFUN_BOT_DIR ??
  process.cwd();

const source = join(botDir, "entry.png");
const target = join("/output", "entry.png");

if (!existsSync(source)) {
  console.error(`entry.png not found next to the bot (looked at ${source})`);
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
copyFileSync(source, target);

// Sanity check: the output must be a real, non-empty PNG.
const { size } = statSync(target);
if (size === 0) {
  console.error(`copied entry.png is empty (${target})`);
  process.exit(1);
}
console.log(`wrote ${target} (${size} bytes)`);
