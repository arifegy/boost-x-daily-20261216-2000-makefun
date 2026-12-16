// Validator for the make.fun Boost-X 20261216 entry (boost-x-daily-20261216-2000).
// Reads POSTS.json and POST_TEXTS.md from this repo directory and verifies the
// four quote posts from @Arifegy2, the play code, the quoted pool posts, and
// the floor post. Run with: node main.ts

import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoDir = dirname(fileURLToPath(import.meta.url));

const PLAY_CODE = "makefun-monarch-llama-mango";
const POOL_POST_IDS = [
  "2131609664681083027",
  "2131610038150340724",
  "2131489503575740727",
  "2131489818538557641",
];
const FLOOR_POST_ID = "2130763312912814529";
const POST_URL_PATTERN = /^https:\/\/x\.com\/Arifegy2\/status\/\d+$/;

function fail(reason) {
  console.error(`FAIL: ${reason}`);
  process.exit(1);
}

let postsData;
try {
  const raw = readFileSync(join(repoDir, "POSTS.json"), "utf8");
  postsData = JSON.parse(raw);
} catch (error) {
  fail(`POSTS.json could not be read or parsed: ${error.message}`);
}

if (!postsData || !Array.isArray(postsData.posts)) {
  fail('POSTS.json must contain a "posts" array');
}

const posts = postsData.posts;

if (posts.length !== 4) {
  fail(`expected exactly 4 posts, found ${posts.length}`);
}

if (new Set(posts).size !== posts.length) {
  fail("post URLs must be unique");
}

for (const url of posts) {
  if (typeof url !== "string" || !POST_URL_PATTERN.test(url)) {
    fail(`invalid post URL: ${url}`);
  }
}

let postTexts;
try {
  postTexts = readFileSync(join(repoDir, "POST_TEXTS.md"), "utf8");
} catch (error) {
  fail(`POST_TEXTS.md could not be read: ${error.message}`);
}

for (const url of posts) {
  if (!postTexts.includes(url)) {
    fail(`POST_TEXTS.md is missing post URL: ${url}`);
  }
}

if (!postTexts.includes(PLAY_CODE)) {
  fail(`POST_TEXTS.md is missing the play code: ${PLAY_CODE}`);
}

for (const poolId of POOL_POST_IDS) {
  if (!postTexts.includes(poolId)) {
    fail(`POST_TEXTS.md is missing quoted pool post ID: ${poolId}`);
  }
}

if (!postTexts.includes(FLOOR_POST_ID)) {
  fail(`POST_TEXTS.md is missing the floor post ID: ${FLOOR_POST_ID}`);
}

console.log(
  `OK: 4 unique @Arifegy2 quote posts verified for make.fun Boost-X 20261216 ` +
    `(play code ${PLAY_CODE}, ${POOL_POST_IDS.length} pool posts, floor ${FLOOR_POST_ID}).`,
);
