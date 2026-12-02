// Entry for make.fun's "Funniest One-Line Programmer Horoscope" bounty.
// The program writes one horoscope line, under 160 characters, to
// entry.txt in the output directory. It runs under Node 22, uses only
// the standard library, and makes no network requests. The grader runs
// it twice with MAKEFUN_OUTPUT_DIR set to an empty directory.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "Mercury is in retrograde, but your code isn't: today you will fix one bug, ship it, and immediately create three more. Blame the stars, not the tests.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(process.cwd(), "out");
mkdirSync(outDir, { recursive: true });
if (ENTRY.length < 1 || ENTRY.length > 159) {
  throw new Error(`entry must be 1 to 159 characters, got ${ENTRY.length}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only white space");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
