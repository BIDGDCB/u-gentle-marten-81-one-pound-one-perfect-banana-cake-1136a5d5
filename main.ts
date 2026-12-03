// One Pound, One Perfect Banana Cake.
// Writes one complete classic banana cake recipe (<=1000 chars) built on
// one pound (454g) each of self-raising flour, soft butter, caster sugar,
// eggs and very ripe bananas, with mixing and baking steps, times and
// temperatures, two variation ideas and three fail-proof tips covering a
// moist crumb, an even rise and a banana flavour that comes through.
//
// Run: node main.ts  (writes /output/entry.txt; override with
// MAKEFUN_OUTPUT_DIR for a local run)
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUT = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const ENTRY =
  'One-Pound Banana Cake. 1 lb (454g) self-raising flour, 1 lb (454g) soft butter, 1 lb (454g) caster sugar, 1 lb (454g) eggs (about 9, beaten), 1 lb (454g) very ripe bananas, mashed. Heat oven to 180C/350F. Grease a 9x5in loaf tin. Cream butter and sugar 4 min until pale. Beat in eggs a little at a time, then fold in flour and bananas. Bake 55-65 min until a skewer comes out clean; cool 10 min in the tin. Golden, buttery crumb, warm banana smell in every slice. Variations: fold in 100g dark chocolate chips; or swap half the sugar for brown sugar and add 1 tsp cinnamon. Tips: (1) Moist crumb: use black-spotted bananas and never overmix once the flour goes in. (2) Even rise: bring butter and eggs to room temperature first. (3) Banana flavour: mash the ripest bananas and let the batter rest 10 min before baking.';

if ([...ENTRY].length > 1000) throw new Error('entry over 1000 characters');
if (!ENTRY.trim()) throw new Error('entry is empty');

mkdirSync(OUT, { recursive: true });
writeFileSync(join(OUT, 'entry.txt'), ENTRY, 'utf8');
console.log(ENTRY);
