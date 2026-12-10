// Brown-Butter Glazed Vanilla Bean Yeasted Donuts.
// Writes the recipe to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// The gate requires /output/entry.txt to be UTF-8 text of 1 to 1000
// characters; this recipe is 999 characters, with every amount, time and
// temperature from the spec kept.
const recipe = `Brown-Butter Glazed Vanilla Bean Yeasted Donuts — makes 12, 2h30m.

Dough: 500g bread flour, 60g caster sugar, 10g instant yeast, 10g fine salt, 2 large eggs (~100g), 200ml whole milk, lukewarm (38°C), 60g unsalted butter, softened, 1 tsp vanilla extract, seeds of 1 vanilla bean.

1. Whisk flour, sugar, yeast and salt. Add eggs, milk and vanilla; mix to a shaggy dough, then knead 8-10 min until smooth.
2. Knead in the softened butter, 3-4 min, until elastic.
3. Cover and rise 60-75 min until doubled.
4. Roll 1.5cm thick; cut 8cm rings with 3cm holes. Re-roll scraps once.
5. Proof 30-40 min until puffy.
6. Fry in neutral oil at 175°C, 60-75 seconds per side, until deep golden. Drain on a rack.
7. Cool 10 min.

Glaze: brown 40g butter until nutty, 2-3 min. Whisk with 150g icing sugar, 3 tbsp milk, 1 tsp vanilla and a pinch of salt. Dip warm donuts; set 10 min.

Tip: oil below 170°C makes greasy donuts; above 180°C leaves a raw centre. Do not over-proof, or the rings collapse in the oil.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, recipe, "utf8");
chmodSync(outPath, 0o644);
