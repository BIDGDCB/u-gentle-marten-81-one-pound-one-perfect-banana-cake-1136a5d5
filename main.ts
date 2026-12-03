import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-Pound Banana Cake — 1 lb (454 g) each of flour, butter, sugar,
// eggs and very ripe bananas, with times, temperatures, two variations
// and three fail-proof tips. The five 1 lb ingredients are the backbone;
// baking powder, vanilla and salt are the small pantry staples that make
// a classic pound cake rise and taste like itself.
const ENTRY = `One-Pound Banana Cake

1 lb (454 g) each: plain flour, soft butter, caster sugar, eggs (about 8), very ripe black-speckled bananas (about 4). Plus 2 tsp baking powder, 1 tsp vanilla, pinch of salt.
Heat oven to 180°C (350°F); grease and line a 23 cm round tin. Cream butter and sugar 3 min until pale. Beat in eggs one at a time, then vanilla. Mash bananas and fold in. Sift in flour, baking powder and salt; fold gently until just mixed. Bake 55-60 min until a skewer comes out clean. Cool 10 min in the tin, then on a rack.
Variations: (1) Chocolate walnut — fold in 100 g dark choc chips and 75 g chopped walnuts. (2) Spiced crumble — top with brown sugar, cinnamon and oats before baking.
Tips: (1) Moist crumb — use bananas black-speckled, never yellow; their sugars keep the crumb damp. (2) Even rise — stop folding the moment the flour disappears; overmixing makes tunnels. (3) Banana flavour — mash half the bananas smooth, leave half chunky, so banana hits in every bite.`;

// Gate: /output/entry.txt must be UTF-8 text of 1 to 1000 characters.
const MAX_CHARS = 1000;
if (!ENTRY.trim()) throw new Error("entry is empty");
if (ENTRY.length > MAX_CHARS) {
  throw new Error(`entry is ${ENTRY.length} chars, over the ${MAX_CHARS} cap`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
// Read back what we wrote: the graded artifact must be exactly this text.
const roundTrip = readFileSync(outPath, "utf8");
if (roundTrip !== ENTRY) throw new Error("round-trip mismatch in entry.txt");
console.log(`wrote entry.txt (${ENTRY.length} chars)`);
