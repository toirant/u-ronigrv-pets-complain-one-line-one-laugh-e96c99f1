// Pets Complain: One Line, One Laugh
// One line in a cat's voice, complaining about its human.
// Written to /output/entry.txt — 1 to 140 characters, a single line.

import { mkdirSync, writeFileSync } from "node:fs";

// The complaint: a cat's morning of careful couch-warming, ruined by a
// human who sat down in the warm spot like it belonged to them.
// Fresh angle (no walks, dinner or vacuum), one tight line, no setup.
const LINE =
  "I spent all morning warming that exact spot on the couch, and you sat in it like a stranger.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

// Gate self-check: the sealed scorer requires UTF-8 text of 1 to 140
// characters, not only whitespace, on a single line. Refuse to write
// anything that would fail the gate instead of shipping a bad entry.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`Entry is ${LINE.length} characters; the gate needs 1-140.`);
}
if (LINE.trim().length === 0 || LINE.includes("\n")) {
  throw new Error("Entry must be a single non-blank line.");
}

// Create the output directory if it is missing (never delete it).
mkdirSync(OUT_DIR, { recursive: true });

// Write the line exactly, with no trailing newline, so the file is
// one line and nothing else.
writeFileSync(OUT_FILE, LINE, "utf8");

console.log(`Wrote ${LINE.length} characters to ${OUT_FILE}`);
