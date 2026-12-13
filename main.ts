// One Line to Your Boss You'd Never Send
// Slug: u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70
// Gate: entry.txt UTF-8, 1-200 characters, single line. Entry: 185/200 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "No consequences? Your 2am 'quick sync?' on final_v7_REAL_FINAL, your nephew's promotion, and my idea returning with your name on it isn't leadership — it's theft with a calendar invite.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
