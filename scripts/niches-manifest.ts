// Bouwt supabase/functions/niche-intake/manifest.json uit de nicheregistry (src/content/niches).
// De Edge Function valideert en berekent aanbevelingen met dit manifest; check-niches faalt als het verouderd is.
// Run: npm run niches:manifest
import { writeFileSync } from "node:fs";
import { enabledNiches, guidePath, nicheManifest } from "../src/content/niches";

export const MANIFEST_PATH = "supabase/functions/niche-intake/manifest.json";

export function buildManifest() {
  return {
    niches: nicheManifest(),
    meta: Object.fromEntries(enabledNiches.map((n) => [n.slug, {
      name: n.name,
      guidePath: guidePath(n),
      guideTitle: n.guide.title,
      useCaseTitles: Object.fromEntries(n.useCases.map((u) => [u.id, u.title])),
    }])),
  };
}

export const manifestJson = () => JSON.stringify(buildManifest(), null, 2) + "\n";

if (process.argv[1]?.endsWith("niches-manifest.ts")) {
  writeFileSync(MANIFEST_PATH, manifestJson());
  console.log(`✓ ${MANIFEST_PATH} (${enabledNiches.length} niches)`);
}
