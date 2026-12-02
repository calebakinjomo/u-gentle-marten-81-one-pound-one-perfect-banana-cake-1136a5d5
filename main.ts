// One Pound, One Perfect Banana Cake
// Writes the entry text to /output/entry.txt. Deterministic: the same
// bytes on every run — no randomness, no timestamps, no environment input.

import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = `ONE POUND, ONE PERFECT BANANA CAKE
Flour 1 lb (454 g); butter 1 lb (454 g), soft; sugar 1 lb (454 g); eggs 1 lb (454 g), about 8; very ripe bananas 1 lb (454 g), mashed — about 4 large.
Cream butter and sugar 5 minutes until pale and fluffy. Beat in the eggs one at a time, then fold in the bananas. Sift in the flour with 1 tsp baking powder and 1/2 tsp salt; fold gently until just combined.
Pour into a greased and lined 9-inch round tin. Bake at 350°F (175°C) for 55–60 minutes, until a skewer comes out clean and the top springs back when pressed, the kitchen smelling of warm banana and butter.
Variations: swirl 100 g dark chocolate chips through the batter; or add 1 tsp cinnamon and a handful of chopped walnuts.
Tips: 1) Use bananas freckled black — green ones stay starchy and the banana flavour never comes through. 2) Stop folding once the flour disappears — overmixing tunnels the crumb and kills the rise. 3) Cool 10 minutes in the tin so the crumb sets moist, not crumbly.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
