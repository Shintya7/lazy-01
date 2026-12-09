// The Funniest Lazy One-Liner — entry.
// Writes one lazy one-liner (1-200 chars, single line) to /output/entry.txt.
// Node 22 stdlib only, deterministic. Never chmods /output or the entry file.
import { mkdirSync, writeFileSync } from "node:fs";

process.umask(0o022);

const line =
  "My smartwatch congratulated me on 10,000 steps — I'd just spent three hours looking for the remote.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
