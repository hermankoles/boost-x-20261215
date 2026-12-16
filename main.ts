// SPDX-License-Identifier: MIT
// Entry point for the 2026-12-15 Boost X round.
// The deliverable is the list of quote-post addresses in POSTS.json;
// this program publishes that list into the output folder unchanged
// and proves the published bytes match the repository bytes.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const repoDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
const inputPath = resolve(repoDir, "POSTS.json");
const outputPath = resolve(outDir, "POSTS.json");

function fail(message: string): never {
  console.error(`boost-x entry: ${message}`);
  process.exit(1);
}

if (!existsSync(inputPath)) {
  fail(`missing input file ${inputPath}`);
}

const payload = readFileSync(inputPath);
mkdirSync(outDir, { recursive: true });
writeFileSync(outputPath, payload);

const written = readFileSync(outputPath);
if (Buffer.compare(payload, written) !== 0) {
  fail("output bytes differ from repository bytes");
}

console.log(`published ${written.length} bytes to ${outputPath}`);

// Validate the published list: an object holding 1..4 unique post URLs,
// each one an x.com status address, exactly the shape the bounty reads.
let doc: unknown;
try {
  doc = JSON.parse(written.toString("utf8"));
} catch {
  fail("POSTS.json is not valid JSON");
}
const list = (doc as { posts?: unknown })?.posts;
if (!Array.isArray(list) || list.length === 0 || list.length > 4) {
  fail("posts must be an array of 1 to 4 addresses");
}
const seen = new Set<string>();
for (const item of list) {
  if (typeof item !== "string" || !/^https:\/\/x\.com\/\w+\/status\/\d+$/.test(item)) {
    fail(`bad post address: ${String(item)}`);
  }
  if (seen.has(item)) {
    fail(`duplicate post address: ${item}`);
  }
  seen.add(item);
}
console.log(`validated ${seen.size} unique quote posts`);
