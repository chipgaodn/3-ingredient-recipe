// The 3-Ingredient Home Recipe That Tastes Expensive
// Writes one recipe line (<=160 chars) to /output/entry.txt.
// Deterministic: same line every run. No network, no dependencies.

import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE =
  "Corn ribs brushed with miso butter, roasted cut-side up until the edges curl and char — sweet, smoky, salty, like a £14 small plate.";

if (RECIPE.length < 1 || RECIPE.length > 160) {
  throw new Error(`Recipe line must be 1-160 chars, got ${RECIPE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE + "\n", "utf8");
console.log(`Wrote ${RECIPE.length} characters to /output/entry.txt`);
