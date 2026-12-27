import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Midnight Espresso over Vanilla — 10g, 15% parfum
Bitter espresso over vanilla bean: pepper-pear flash, coffee bites, vanilla rounds it warm, never a sweet latte.
Weigh (0.01g scale): perfumer's alcohol 8.50g; vanilla absolute 0.50g; coffee CO2 0.34g; jasmine absolute 0.18g; orange blossom 0.10g; pear oil 0.04g; patchouli 0.12g; Atlas cedarwood 0.12g; pink pepper 0.04g; benzoin resinoid 0.06g. Fragrance 1.50g (56% coffee+vanilla); coffee:vanilla=17:25.
Mix in amber glass: benzoin, patchouli, cedar, vanilla, swirl 30s; add jasmine, orange blossom, coffee; pear and pink pepper last. Add alcohol, cap, shake 60s.
Macerate dark/cool 14 days, shake 10s daily; chill 24h, paper-filter, cure 7 more days. Jasmine heart, dry coffee-vanilla-patchouli trail, 6-8h on skin.
Patch test: 1 drop inside elbow, wait 24h; stop if irritation. Avoid eyes/broken skin, children/pregnancy; keep from flame; obey supplier IFRA Cat.4/SDS limits. Public-note inspiration, not the proprietary formula.`;

if (entry.length < 1 || entry.length > 1000 || !entry.trim()) {
  throw new Error(`gate failed: ${entry.length} chars`);
}
for (const needle of ["0.34g", "0.50g", "14 days", "Patch test"]) {
  if (!entry.includes(needle)) throw new Error(`missing ${needle}`);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote ${entry.length} chars`);
