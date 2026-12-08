// One-Line Memecoin Pitch entry.
// Writes the winning pitch (one sentence, 115 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const PITCH =
  "LEFTONREAD: the memecoin your ex\u2019s new boyfriend bought, now outperforming your entire portfolio out of pure spite.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH, "utf8");
chmodSync("/output/entry.txt", 0o644);
// LEFTONREAD: spite as a store of value.
