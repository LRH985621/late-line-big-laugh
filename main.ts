// Late Line, Big Laugh — one-line late excuse.
//
// The program writes the chosen line to
//   (process.env.MAKEFUN_OUTPUT_DIR ?? "/output") + "/entry.txt"
// with no trailing newline. Node 22+, standard library only.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The gate: /output/entry.txt must be 1-140 UTF-8 characters.
const GATE_MAX_CHARS = 140;

// The entry. One sentence, one household appliance, one very
// bureaucratic toaster: it filed a formal complaint, so I had to sit
// through its entire grievance before it would release my bagel.
const ENTRY =
  "My toaster filed a formal complaint this morning, and I had to sit through its entire grievance before it would release my bagel.";

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function validateEntry(text: string): void {
  if (text.length === 0) {
    throw new Error("entry is empty");
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line, no line breaks allowed");
  }
  if (text.length > GATE_MAX_CHARS) {
    throw new Error(
      `entry is ${text.length} characters, over the ${GATE_MAX_CHARS}-character gate`,
    );
  }
  if (text !== text.trim()) {
    throw new Error("entry has leading or trailing whitespace");
  }
}

function writeEntry(text: string): string {
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, text, "utf8");
  return target;
}

function main(): void {
  validateEntry(ENTRY);
  const target = writeEntry(ENTRY);
  // Read the file back and prove it is byte-for-byte the entry, with
  // no trailing newline smuggled in by the write.
  const onDisk = readFileSync(target, "utf8");
  if (onDisk !== ENTRY) {
    throw new Error("entry.txt on disk does not match the entry exactly");
  }
  console.log(`wrote ${ENTRY.length} chars to ${target}`);
}

main();
