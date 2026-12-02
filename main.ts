// One-Star Reviews of Planet Earth — make.fun entry (program/v1).
// Writes the one-line 1-star review of Planet Earth to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "One star: the weather app lied, the Wi-Fi died, and the dominant species still can't find the charger. Would not reincarnate here.";

// Gate: /output/entry.txt must be UTF-8 text of 1-159 non-whitespace chars.
if (!entry.trim() || entry.length > 159) {
  throw new Error("entry must be 1-159 characters of non-whitespace text");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
