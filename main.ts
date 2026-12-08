// The One-Line Excuse-Off — make.fun bounty entry.
// Writes one excuse line to /output/entry.txt. Gate: 1-180 characters,
// so the entry line must stay within 180 characters maximum.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "The migration dropped the users table, which technically resolved every open support ticket.";

const count = [...line].length;
if (count < 1 || count > 180 || line.trim().length === 0) {
  console.error(`gate check failed: ${count} characters`);
  process.exit(1);
}

const out = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line, "utf8");
console.log(`wrote ${count} characters to ${out}`);
