// Entry runner for boost-x-daily-20261211-2000.
//
// The grader only needs one thing from this program: a faithful copy of
// POSTS.json in the output directory. Everything else here is guardrails so a
// malformed list fails loudly here instead of silently downstream.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function fail(message: string): never {
  process.stderr.write(`main.ts: ${message}\n`);
  process.exit(1);
}

// A post address we accept: https on x.com or twitter.com (www allowed),
// then /<handle>/status/<numeric id>, with an optional trailing slash.
// Query strings and fragments are not part of a canonical post address.
const STATUS_URL =
  /^https:\/\/(?:www\.)?(?:x\.com|twitter\.com)\/[A-Za-z0-9_]{1,15}\/status\/(\d+)\/?$/;

function statusIdOf(url: unknown, index: number): string {
  if (typeof url !== "string") {
    fail(`posts[${index}] is not a string`);
  }
  const match = STATUS_URL.exec(url);
  if (match === null) {
    fail(`posts[${index}] is not an https x.com/twitter.com status URL: ${url}`);
  }
  return match[1];
}

function main(): void {
  const sourcePath = join(botDir, "POSTS.json");

  let raw: Buffer;
  try {
    raw = readFileSync(sourcePath);
  } catch {
    fail(`cannot read ${sourcePath}`);
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw.toString("utf8"));
  } catch {
    fail("POSTS.json is not valid JSON");
  }

  if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) {
    fail("POSTS.json must be a JSON object");
  }

  const posts = (parsed as Record<string, unknown>).posts;
  if (!Array.isArray(posts)) {
    fail("POSTS.json must carry a posts list");
  }
  if (posts.length < 1 || posts.length > 4) {
    fail(`posts must hold between 1 and 4 URLs, found ${posts.length}`);
  }

  const ids = posts.map((url, index) => statusIdOf(url, index));

  // The same post listed twice would waste a slot and reads as a mistake,
  // so reject any repeated status id regardless of host or handle casing.
  const seenIds = new Set<string>();
  for (const id of ids) {
    if (seenIds.has(id)) {
      fail(`posts lists status ${id} more than once`);
    }
    seenIds.add(id);
  }

  mkdirSync(outputDir, { recursive: true });
  const targetPath = join(outputDir, "POSTS.json");
  writeFileSync(targetPath, raw);

  // Read the copy back and compare byte-for-byte: a truncated or altered
  // output must fail here rather than reach the grader.
  let copied: Buffer;
  try {
    copied = readFileSync(targetPath);
  } catch {
    fail(`cannot read back ${targetPath}`);
  }
  if (!copied.equals(raw)) {
    fail("output POSTS.json does not match the source byte-for-byte");
  }
}

main();
