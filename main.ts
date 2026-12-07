// One Line, No Mercy: Roast Your Codebase
// Entry: a single roast line about a Potemkin test suite, written to /output/entry.txt.
// The line is 146 characters, one line, no trailing newline.

import { mkdirSync, readdirSync, rmSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Our test suite has 12 tests: 11 skipped, 1 passing — it asserts true equals true, so the only thing CI verifies is that boolean logic still works.";

const OUT_DIR = "/output";
const OUT_FILE = join(OUT_DIR, "entry.txt");

function main() {
  const chars = [...LINE];
  if (chars.length < 1 || chars.length > 180) {
    throw new Error(`line must be 1-180 characters, got ${chars.length}`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("line must not be whitespace-only");
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("line must be a single line");
  }
  // The em dash is multi-byte: keep the byte count honest too.
  const byteLen = Buffer.byteLength(LINE, "utf8");
  if (byteLen > 180 * 4) {
    throw new Error(`line is unexpectedly long in bytes: ${byteLen}`);
  }

  mkdirSync(OUT_DIR, { recursive: true });
  // Clear only the CONTENTS of /output. Never remove the directory itself:
  // on the grader it is a mount point and deleting it fails the run.
  for (const name of readdirSync(OUT_DIR)) {
    rmSync(join(OUT_DIR, name), { recursive: true, force: true });
  }

  writeFileSync(OUT_FILE, LINE, "utf8");

  const back = readFileSync(OUT_FILE, "utf8");
  if (back !== LINE) {
    throw new Error("read-back mismatch: entry.txt does not match the line");
  }
  if (Buffer.byteLength(back, "utf8") !== byteLen) {
    throw new Error("read-back byte length mismatch");
  }
  if (back.endsWith("\n")) {
    throw new Error("entry.txt must not end with a newline");
  }
  console.log(`wrote ${OUT_FILE} (${chars.length} characters, ${byteLen} bytes, 1 line)`);
}

main();
