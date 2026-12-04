// The Worst Excuse for Replying k to a Three-Paragraph Message
// make.fun bounty: u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707
//
// Entrypoint: writes the one-line excuse to /output/entry.txt.
// The excuse is a single line of at most 280 characters. The program is
// deterministic: it writes the same text on every run, reads nothing from
// outside this repository, and needs no environment secrets.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One line, 196 characters. The excuse: the dismissive "k" was not mine at
// all — an 11-person group chat voted on the reply at 2 a.m., and "k" beat
// the heartfelt option 9 to 2. The punchline outsources the rudeness to
// democracy.
const ENTRY =
  "I read your three paragraphs twice, forwarded them to my 11-person group chat for a second opinion, and they voted on my reply at 2 a.m. — 'k' beat 'I hear you' 9 to 2, so blame democracy, not me.";

if (ENTRY.length > 280) {
  throw new Error(`entry is ${ENTRY.length} characters, over the 280 limit`);
}

// The grader reads /output/entry.txt. Locally /output may not be writable,
// so fall back to ./output/entry.txt and say which path was written.
const targets = ["/output/entry.txt", "output/entry.txt"];
let written = "";
for (const target of targets) {
  try {
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, ENTRY, "utf8");
    written = target;
    break;
  } catch {
    // Try the next candidate path.
  }
}

if (!written) {
  console.error("could not write entry.txt to any candidate path");
  process.exit(1);
}

console.log(`wrote ${ENTRY.length} characters to ${written}`);
