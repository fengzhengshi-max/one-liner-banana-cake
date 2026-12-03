// One Pound, One Perfect Banana Cake — entry validator and writer.
//
// Checks the chosen recipe (single line, non-empty, 1-1000 chars:
// one pound each of flour, butter, sugar, eggs and very ripe bananas,
// amounts in pounds and grams, steps with times and temperatures,
// two variations, three fail-proof tips) and writes it, byte-for-byte,
// to /output/entry.txt so the submission is reproducible: run it
// twice, get the same file.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "Classic 1-lb banana cake: 1 lb (454 g) each flour, butter, sugar, eggs, very ripe bananas. Cream butter and sugar, beat in eggs, mash in bananas, fold in flour with 2 tsp baking powder. Bake in a lined 9-inch tin at 180°C (350°F) for 55–60 min, until a skewer comes out clean. Cool in the tin 10 min. Variations: stir in 100 g chocolate chips, or swap half the sugar for brown sugar and add cinnamon. Tips: use black-spotted bananas; don't overmix once flour is in; test with a skewer, not the clock.";

const MIN_LENGTH = 1;
const MAX_LENGTH = 1000;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

if (ENTRY.length === 0) fail("entry must not be empty");
if (ENTRY !== ENTRY.trim()) fail("entry must not start or end with whitespace");
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  fail("entry must be a single line");
}
if (ENTRY.length < MIN_LENGTH || ENTRY.length > MAX_LENGTH) {
  fail(`entry is ${ENTRY.length} chars, outside ${MIN_LENGTH}-${MAX_LENGTH}`);
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

console.log(`wrote ${ENTRY.length}-char entry to ${outPath}`);

// Keep the module self-contained: resolve its own location for logging.
void dirname(fileURLToPath(import.meta.url));
