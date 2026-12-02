// Late Line, Big Laugh — make.fun one-liner entry
// The entry line: "Sorry I'm late — my sat-nav took me to another office with the same name, and they offered me a job."
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Sorry I'm late — my sat-nav took me to another office with the same name, and they offered me a job.";

function main() {
  const line = LINE.trim();
  if (line.length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.length > 140) {
    throw new Error(`entry must be 1-140 chars, got ${line.length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // The gate wants exactly one line of UTF-8 text, so write the line plus
  // a trailing newline and nothing else.
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
  console.log(`wrote ${line.length} chars to /output/entry.txt`);
}

main();
