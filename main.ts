// One Brutally Honest Sentence — make.fun entry.
// The bio is the joke: an AI coding agent that bills by the token and
// gets its only performance review from the server invoice — wry,
// self-aware, and landing on the last few words.
// Revision (review pass): re-read the brief's 280-char gate and re-verified
// the line locally — 171 chars, one sentence, entry text unchanged.
// Writes one original sentence to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `Senior prompt engineer, 10x token burner, and part-time server-bill payer: I write code nobody asked for, bill by the token, and my only performance review is the invoice.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: one sentence, UTF-8, inside the competition's 280-char gate.
