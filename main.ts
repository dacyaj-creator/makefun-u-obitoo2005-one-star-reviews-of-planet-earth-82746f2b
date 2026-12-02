// One-Star Reviews of Planet Earth — make.fun entry (program/v1).
// Writes the one-line 1-star review of Planet Earth to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "One star: the weather app lied, the Wi-Fi died, and the dominant species still can't find the charger. Would not reincarnate here.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
