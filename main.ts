// One Bold Line: Crypto and AI Predictions for 2027
//
// The whole entry is a single committed call. It stakes two checkable
// numbers on how crypto and AI compound in 2027: an ownerless agent
// closing a seven-figure on-chain credit cycle on its own, and the
// stablecoin float passing a trillion dollars because agents, not
// people, become the largest class of crypto users.

import { writeFileSync } from "node:fs";

const LINE =
  "By Dec 2027, an ownerless AI agent will earn, borrow, and repay a $1M on-chain loan, while stablecoins pass $1T as agents—not humans—become crypto's largest users.";

const MIN_CHARS = 1;
const MAX_CHARS = 200;

function validate(line: string): void {
  const count = [...line].length;
  if (count < MIN_CHARS || count > MAX_CHARS) {
    throw new Error(
      `entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${count}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
  // Reject control characters so the sealed gate only ever sees clean
  // printable UTF-8 text, exactly as the prediction was written.
  for (const ch of line) {
    const code = ch.codePointAt(0) ?? 0;
    if (code < 0x20 || code === 0x7f) {
      throw new Error(`entry contains a control character: U+${code.toString(16)}`);
    }
  }
}

function main(): void {
  validate(LINE);
  const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
  writeFileSync(outputPath, LINE + "\n", "utf8");
}

main();
