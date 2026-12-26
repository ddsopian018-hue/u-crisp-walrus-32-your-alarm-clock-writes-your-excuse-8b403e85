import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/* Nine Snoozes, One Hostage Deal: formal excuse-note voice, blame flipped to the owner. */
const line =
  "Please excuse my owner: I rang at 7:00 sharp, he negotiated nine snoozes like a hostage deal, promised to change, then threw me at the wall and called it a malfunction. - His Alarm Clock";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
