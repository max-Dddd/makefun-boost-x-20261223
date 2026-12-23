import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const SRC = join(BOT_DIR, "POSTS.json");
const DST = join(OUTPUT_DIR, "POSTS.json");

try {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  copyFileSync(SRC, DST);
  // guard: the published file must be the same bytes we read from the bot dir
  if (!readFileSync(SRC).equals(readFileSync(DST))) {
    throw new Error(`POSTS.json mismatch after copy: ${SRC} -> ${DST}`);
  }
} catch (err) {
  console.error(`boost-x copy failed: ${err instanceof Error ? err.message : String(err)}`);
  process.exit(1);
}
