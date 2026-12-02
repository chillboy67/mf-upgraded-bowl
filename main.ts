import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Pack, One Seriously Upgraded Bowl: a real upgraded instant
// noodle recipe built on one single pack, with exact amounts, steps
// with times, two variations and three tips, under 1000 characters.
// The upgrade is miso, chilli crisp and lime in the broth, a jammy
// 6.5-minute egg, and toppings added off the heat so nothing sogs.
const entry =
  "One pack chicken ramen + 400ml water. Broth boost: 1 tsp miso, 1 tsp sesame oil, 1 tsp soy, 1/2 tsp chilli crisp, squeeze of lime. Protein: 1 soft egg (6.5 min) + 60g shredded rotisserie chicken. Veg: 40g spring onion, 30g sweetcorn, handful spinach. Toppings: 1 tsp toasted sesame, nori strip. Cook: simmer noodles 3 min, stir in boost, add veg 1 min, top with egg, chicken, sesame, nori. Variations: (1) swap chicken for 80g firm tofu + 1 tsp peanut butter; (2) swap lime for 1 tsp rice vinegar + extra chilli. Tips: (1) undercook noodles 30 sec — they finish in the hot broth; (2) crack egg into cold water, then boil 6.5 min for a jammy yolk; (3) add toppings off heat so the bowl stays springy, not soggy.";

// No trailing newline: the gate counts every character, and the
// recipe has to fit in one line with nothing extra attached.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`Wrote entry (${entry.length} chars) to ${join(outDir, "entry.txt")}`);
