import { mkdirSync, writeFileSync } from "node:fs";

const entry = "ETH closes Dec 10 at $1,465: oversold RSI 29 snaps back after the FOMC hold sparks short-covering; wrong below $1,407.";
const minLength = 1;
const maxLength = 240;

if (entry.length < minLength || entry.length > maxLength) {
  throw new Error(`entry is ${entry.length} chars, outside the ${minLength}-${maxLength} gate`);
}
const sentences = entry.split(/[.!?]/).filter((s) => s.trim().length > 0);
if (sentences.length < 1 || sentences.length > 2) {
  throw new Error(`entry must be 1-2 sentences, found ${sentences.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
