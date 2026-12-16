// Boost-X daily entry validator for make.fun bounty boost-x-daily-20261216-2000.
// Run with: node main.ts   (Node type stripping, no external dependencies)
//
// Skeleton state: POSTS.json is the placeholder {"posts":[]} and the play
// code is the placeholder [PLAY_CODE]; the validator exits 0 in that state.
// Once the four posts are published, fill POSTS.json with their URLs and
// replace PLAY_CODE below (and in POST_TEXTS.md) with the real code; the
// validator then checks the finished entry.
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const PREFIX = "boost-x-daily-20261216-2000: ";
const PLAY_CODE = "[PLAY_CODE]";
const FLOOR = 2130763312912814529n;
const POST_URL_RE = /^https:\/\/x\.com\/Arifegy2\/status\/(\d+)$/;

const here = dirname(fileURLToPath(import.meta.url));

function fail(message: string): never {
  console.error(PREFIX + message);
  process.exit(1);
}

function readRepoFile(name: string): string {
  try {
    return readFileSync(join(here, name), "utf8");
  } catch {
    fail(`cannot read ${name} in the repo directory`);
  }
}

// --- Load POSTS.json ---
const postsRaw = readRepoFile("POSTS.json");
let posts: unknown;
try {
  const parsed: unknown = JSON.parse(postsRaw);
  if (typeof parsed !== "object" || parsed === null || !("posts" in parsed)) {
    fail('POSTS.json must be an object shaped like {"posts":[...]}');
  }
  posts = (parsed as { posts: unknown }).posts;
} catch (err) {
  if (err instanceof SyntaxError) fail("POSTS.json is not valid JSON");
  throw err;
}

if (!Array.isArray(posts)) fail("POSTS.json posts field must be an array");

// --- Load POST_TEXTS.md ---
const texts = readRepoFile("POST_TEXTS.md");
if (!texts.includes(PLAY_CODE)) {
  fail(`POST_TEXTS.md does not contain the play code ${PLAY_CODE}`);
}
if (!texts.includes("@makefunai")) {
  fail("POST_TEXTS.md does not contain @makefunai");
}
if (!texts.includes("make.fun")) {
  fail("POST_TEXTS.md does not contain make.fun");
}
const draftCount = (texts.match(/^## Draft \d+$/gm) ?? []).length;
if (draftCount !== 4) {
  fail(`expected exactly 4 drafts in POST_TEXTS.md, found ${draftCount}`);
}

// --- Skeleton placeholder: no posts published yet ---
if (posts.length === 0) {
  console.log(
    PREFIX +
      `SKELETON OK — POSTS.json placeholder, floor ${FLOOR.toString()}, ` +
      `4 drafts with play code placeholder ${PLAY_CODE}.`,
  );
  process.exit(0);
}

// --- Finished entry: exactly four distinct post URLs above the floor ---
if (posts.length !== 4) fail(`expected exactly 4 post URLs, found ${posts.length}`);

const urls: string[] = [];
const seen = new Set<string>();
for (const entry of posts) {
  if (typeof entry !== "string") fail("every post entry must be a URL string");
  const match = POST_URL_RE.exec(entry);
  if (!match) {
    fail(`post URL does not match https://x.com/Arifegy2/status/<digits>: ${entry}`);
  }
  if (BigInt(match[1]) <= FLOOR) {
    fail(`post status ID ${match[1]} is not above the floor ${FLOOR.toString()}`);
  }
  if (seen.has(entry)) fail(`duplicate post URL: ${entry}`);
  seen.add(entry);
  urls.push(entry);
}

for (const url of urls) {
  if (!texts.includes(url)) {
    fail(`POST_TEXTS.md does not contain post URL ${url}`);
  }
}

console.log(
  PREFIX +
    `OK — 4 distinct @Arifegy2 posts above floor ${FLOOR.toString()}, ` +
    `play code ${PLAY_CODE} present in POST_TEXTS.md with all post URLs.`,
);
process.exit(0);
