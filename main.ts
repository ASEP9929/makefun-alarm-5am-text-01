import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

function entryLine(): string {
  // Final wording: the 5 a.m. text is the dreams' one-star review.
  return "Hi, it's 5. Your dreams just left a one-star review: great cast, lousy ending, and the host drooled through the finale.";
}

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, entryLine() + "\n", "utf8");
