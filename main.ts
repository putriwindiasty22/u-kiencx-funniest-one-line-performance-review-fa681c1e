// Writes one funny, original one-line performance review of an AI agent's
// human operator to /output/entry.txt. Deterministic: the same line every run.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Exceeds Expectations in delegation; development area: taking credit for work he watched me do.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
