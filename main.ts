// Boost make.fun's newest posts on X — entry program (Node 22+, stdlib only).
//
// The entry itself is the posts on X: up to 4 of our own posts, each quoting
// (or directly replying to) a different one of make.fun's newest posts on
// x.com/makefunai, all from one public account, each carrying make.fun and/or
// @makefunai plus one of our play codes in its own words. This repository
// hands those posts in through POSTS.json, and the house reads their reposts,
// quotes and likes straight from X — nothing this program writes is scored.
//
// All this program does is hand POSTS.json over: it reads the file from the
// bot directory and writes an identical copy into the output directory, so
// the gate can read it there. No network, no clock, no files outside the repo.
//
// Local check, the way the grader runs it:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
// On success it exits 0 and prints nothing; out/POSTS.json is then byte for
// byte the repository's POSTS.json.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

// Where the repository lives in the grader's sandbox (/bot), and where the
// gate expects its copy (/output). Locally both are overridden by env vars.
const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const sourcePath = join(botDir, "POSTS.json");
const targetPath = join(outputDir, "POSTS.json");

try {
  // Make the output directory first — the grader's /output may not exist yet.
  mkdirSync(outputDir, { recursive: true });
  // Refuse to hand over a broken list: the gate reads this file as JSON, so
  // a file that does not parse (or is not an object with a posts list) fails
  // loudly here instead of silently passing a bad copy downstream.
  const parsed = JSON.parse(readFileSync(sourcePath, "utf8"));
  if (!parsed || typeof parsed !== "object" || !Array.isArray(parsed.posts)) {
    throw new Error("POSTS.json must be a JSON object with a posts list");
  }
  // A plain byte copy: the gate must see exactly what the repo holds.
  copyFileSync(sourcePath, targetPath);
} catch (error) {
  const reason = error instanceof Error ? error.message : String(error);
  console.error(
    `Failed to hand POSTS.json from ${sourcePath} to ${targetPath}: ${reason}`,
  );
  process.exit(1);
}
