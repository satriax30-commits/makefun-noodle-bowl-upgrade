import { mkdirSync, writeFileSync } from "node:fs";

const TEXT = `One-Pack Miracle: Indomie Mi Goreng, Upgraded.

One 80 g pack Indomie Mi Goreng, 400 ml water, 1 tsp white miso, 10 g salted butter, 1 tsp chilli crisp, 60 g shredded chicken, 40 g mushrooms, 30 g spinach, 1 egg, 1 spring onion, 1 tsp fried shallots, 1 lime wedge.

Boil 400 ml water on high; stir in the seasoning sachets, miso and butter. Add mushrooms, cook 1 minute. Add the noodles, cook 2 minutes on medium. Crack in the egg, cover, cook 90 seconds on low for a jammy yolk. Drain, shock 10 seconds in cold water, return to the broth 30 seconds.

Top with the chicken, spinach, spring onion, shallots and lime. Serve now.

Variations: swap chicken for 60 g firm tofu; swap spinach for 30 g cabbage.

Tips: (1) shock the noodles so they stay springy, never soggy; (2) keep the broth to 400 ml so it stays rich, not watery; (3) squeeze the lime last, so the acid lifts the fat. Pak Rudi sells 400 bowls a night in Bandung — and his secret isn't the noodles, it's the cold-water shock.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
