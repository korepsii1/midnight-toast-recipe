// The Midnight Toast Recipe Contest
// (u-carbon-forge-the-midnight-toast-recipe-contest-561c0226)
// Writes one toast recipe to /output/entry.txt.
// Deterministic: the entry text is fixed. No network, no input, no secrets.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `THE ESPRESSO SUN
1 slice white bread
1 tbsp softened butter
1 tsp instant coffee granules
1 tbsp granulated sugar

1. Mash the butter, coffee and sugar into a gritty, dark paste.
2. Spread it thick, edge to edge, over the bread.
3. Lay it paste-side down in a dry pan over medium heat (or under the broiler) for 60-90 seconds, until the sugar bubbles into a bitter-sweet, glass-like caramel crust.
4. Rest 30 seconds so the shell hardens into a crackling glaze.

One bite: dark, buttery, faintly bitter — a coffee-shop dessert hiding on a slice of toast, gone in three bites.
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
