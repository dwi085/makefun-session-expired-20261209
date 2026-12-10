// Your Session Has Expired: The One-Line Version That Hurts
// make.fun entry — writes one line (<=199 chars) to /output/entry.txt.
// Deterministic: same output on every run. No network. Exit 0.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Your session expired while you were reading this. Your cart, your draft, and the last 40 minutes of your life have already left. Please log in again.";

// Gate: exactly one line, 1-199 characters, not only whitespace.
if (line.length < 1 || line.length > 199 || !line.trim()) {
  console.error(`entry line invalid: ${line.length} chars`);
  process.exit(1);
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line + "\n", "utf8");
