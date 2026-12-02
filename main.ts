// Air Sama — one-line answer for the make.fun bounty
// "Apakah semua air sama?" (Is all water the same?)
// Bounty: u-coral-stork-91-apakah-semua-air-sama-09b3382a
// The program writes a single Indonesian one-liner to /output/entry.txt.
// Gate: UTF-8 text, 1-140 characters, not only whitespace.
//
// Chosen line (121 chars), picked from 10 drafted candidates against the
// judge's brief in order — on-subject answer with a reason, wit, sharpness,
// clarity, originality:
//   "Tidak: air itu sama persis sampai manusia datang — lalu ada yang
//    dibotolkan, diberi merek, dan dijual sepuluh kali lipat."
// English gloss: "No: water is exactly the same until humans show up —
// then some of it gets bottled, branded, and sold for ten times the price."
// Why this one won: it answers "Tidak" outright with an explicit reason
// (humans bottle, brand and mark it up); the turn "sampai manusia datang"
// is the sharpest, most original framing of the ten; and the closing
// "dijual sepuluh kali lipat" lands the joke in one breath.
// Runner-up, kept out of the entry: "Semua air sama? Tanya saja ikan: di
// laut dia hidup, di air panas dia jadi sup." — funnier, but its "why" is
// only implied, and the judge weighs an explicit reason first.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Tidak: air itu sama persis sampai manusia datang \u2014 lalu ada yang dibotolkan, diberi merek, dan dijual sepuluh kali lipat.";

// The gate counts characters, so enforce it in code, not just by eye.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${LINE.length} chars, outside the 1-140 gate`);
}
if (LINE.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${join(outDir, "entry.txt")}`);
