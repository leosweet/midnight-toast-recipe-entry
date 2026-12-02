// Midnight Toast — one slice of sourdough, four pantry ingredients.
// Writes the finished recipe to /output/entry.txt, byte-for-byte
// identical on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = `Midnight PB-Honey Crunch Toast

Toast 1 thick slice of sourdough until golden and crisp at the edges. Spread 2 tbsp creamy peanut butter edge to edge while it is still warm, so it melts into the crumb. Drizzle 1 tsp honey in slow zigzags, then scatter a pinch of flaky sea salt and a pinch of chilli flakes. The salt makes the peanut butter taste nuttier, the honey turns silky, and the chilli wakes the whole thing up with a gentle late-night heat. Five minutes, one toaster, nothing to wash but a knife. Eat immediately, over the plate — it drips.
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
