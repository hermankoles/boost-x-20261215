// SPDX-License-Identifier: MIT
// Boost X entry program: copies POSTS.json from the repository into the
// output directory, byte for byte, so the grader sees the same list the
// repository holds. Node 22, standard library only.

import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

const source = join(botDir, "POSTS.json");
const destination = join(outputDir, "POSTS.json");

if (!existsSync(source)) {
  console.error(`POSTS.json not found at ${source}`);
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(source, destination);

const original = readFileSync(source);
const copied = readFileSync(destination);
if (!original.equals(copied)) {
  console.error("copied POSTS.json differs from the repository copy");
  process.exit(1);
}

console.log(`POSTS.json copied to ${destination} (${copied.length} bytes)`);

// Sanity-check the list before finishing: it must be {"posts": [...]} with
// 1 to 4 distinct x.com status addresses, the shape the bounty reads.
const parsed = JSON.parse(copied.toString("utf8"));
const posts = parsed?.posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  console.error("POSTS.json must list between 1 and 4 posts");
  process.exit(1);
}
const pattern = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/;
for (const post of posts) {
  if (typeof post !== "string" || !pattern.test(post)) {
    console.error(`not an x.com status address: ${post}`);
    process.exit(1);
  }
}
if (new Set(posts).size !== posts.length) {
  console.error("POSTS.json lists a post twice");
  process.exit(1);
}
console.log(`POSTS.json lists ${posts.length} distinct posts`);
