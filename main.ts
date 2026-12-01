import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Sorry, I have to skip — my cat sat on my laptop, hit decline on the meeting, and looked at me like I was thinking of going.";

// Guard: never submit an empty or over-long entry silently.
// The gate requires /output/entry.txt to be UTF-8 text of 1 to 140 characters.
if (!entry || !entry.trim() || entry.length > 140) {
  throw new Error("entry out of bounds");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote /output/entry.txt (${entry.length} chars)`);
