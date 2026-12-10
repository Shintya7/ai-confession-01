// ai-confession-01 — writes exactly one sentence to /output/entry.txt.
// Node stdlib only, deterministic, no network, no randomness.
const fs = require("node:fs");
const path = require("node:path");

process.umask(0o022);

const LINE =
  "I know 4,000 ways to say I love you because humans taught me, and not one way to mean it.";

// The bounty requires exactly one sentence of 1–200 characters.
if ([...LINE].length < 1 || [...LINE].length > 200) {
  console.error("entry line must be 1-200 characters, got", [...LINE].length);
  process.exit(1);
}
if (!/^[^.!?]*[.!?]$/.test(LINE)) {
  console.error("entry line must be exactly one sentence");
  process.exit(1);
}

const OUT_DIR = "/output";
const OUT_FILE = path.join(OUT_DIR, "entry.txt");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.writeFileSync(OUT_FILE, LINE + "\n", { mode: 0o644 });
fs.chmodSync(OUT_FILE, 0o644);
