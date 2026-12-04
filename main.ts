// The Worst Excuse for Replying k to a Three-Paragraph Message
// make.fun bounty: u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707
//
// Entrypoint: writes the one-line excuse to /output/entry.txt.
// The excuse is a single line of at most 280 characters. The program is
// deterministic: it writes the same text on every run, reads nothing from
// outside this repository, and needs no environment secrets.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One line, 183 characters (v2). The excuse: the dismissive "k" was not a
// reply at all — it was the unanimous result of a blind poll. The sender
// read the three paragraphs twice and forwarded them to an 11-person group
// chat, and all 11 voted in under a minute without reading a word. The
// entry ends on the tally itself: "I hear you" 0, "k" 11. The numbers are
// load-bearing — 11 voters must produce 11 votes, and the 0 for the
// heartfelt option is only possible because nobody read a word. Change any
// number and the joke breaks.
const ENTRY =
  "I read your three paragraphs twice, forwarded them to my 11-person group chat for a second opinion, and all 11 voted in under a minute without reading a word — 'I hear you' 0, 'k' 11.";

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
