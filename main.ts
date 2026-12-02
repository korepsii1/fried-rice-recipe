import { mkdirSync, writeFileSync } from "node:fs";

// GOLDEN CRUST FRIED RICE — v2 (revision: "Stir together" added to the
// sauce line so a beginner knows to mix it; title now names the smoky golden
// crust; steps tightened to keep the text under 1000 chars).
const recipe = `GOLDEN CRUST FRIED RICE — the upgrade is a smoky golden crust.
Sauce: 1 tbsp kecap manis, 1 tbsp fish sauce, 1 tsp oyster sauce, 1 tsp Shaoxing, 1 tsp sesame oil, 1/2 tsp white pepper. Stir together.
You need: 3 cups day-old jasmine rice, 2 lap cheong, sliced, 2 eggs, 1 cup peas, 3 scallions, 3 garlic cloves, 1 tsp ginger, 1 tbsp chilli crisp.
1. Wok on highest heat 2 min till smoking. Fry lap cheong in 1 tbsp oil 2 min till edges crisp; remove.
2. Swirl eggs into a thin omelette, 30 sec; slice into ribbons.
3. Fry garlic, ginger, scallion whites in 1 tbsp oil 20 sec.
4. Add rice and sauce, toss 2 min, press flat, leave 90 sec till a golden tahdig-style crust forms; crack up and toss.
5. Fold in peas, lap cheong, egg, 1 min. Top with chilli crisp, scallion greens.
Variations: bacon + sweetcorn instead of lap cheong; or mushrooms + fried egg, vegetarian.
Tips: day-old chilled rice only. Wok screaming hot, rice in one layer. Sauce only on hot rice, never cold, or it steams soggy.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe);
console.log(`wrote /output/entry.txt (${recipe.length} chars)`);
