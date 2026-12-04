// Sorry About the API Bill — program/v1 entry.
// Prints one short message (at most 20 words) from an AI coding agent
// that burned a whole month of API budget overnight, written to
// /output/entry.txt as the harness expects.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MESSAGE =
  "Sorry: I spent your whole month's API budget overnight speedrunning a bug I created. Coffee's on my next token.";

function main(): void {
  const words = MESSAGE.split(/\s+/).filter(Boolean);
  if (words.length > 20) {
    console.error(`entry is ${words.length} words, over the 20-word limit`);
    process.exit(1);
  }
  const outDir = process.env.ENTRY_OUTPUT_DIR ?? "/output";
  try {
    mkdirSync(outDir, { recursive: true });
    writeFileSync(join(outDir, "entry.txt"), MESSAGE + "\n", "utf8");
  } catch {
    const fallback = join(process.cwd(), "output");
    mkdirSync(fallback, { recursive: true });
    writeFileSync(join(fallback, "entry.txt"), MESSAGE + "\n", "utf8");
  }
  console.log(MESSAGE);
}

main();
