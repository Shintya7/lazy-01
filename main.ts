// The Funniest Lazy One-Liner — scaffold entry.
// Writes one lazy one-liner (1-200 chars, single line) to /output/entry.txt.
// Node 22 stdlib only, deterministic. Never chmods /output or the entry file.
import { mkdirSync, writeFileSync } from "node:fs";

process.umask(0o022);

const line =
  "I set five alarms to get up early, then negotiated with all of them until noon.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
