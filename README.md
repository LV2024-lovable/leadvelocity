# Lead Velocity website

De site van Lead Velocity: Vite, React, TypeScript en Tailwind, met een prerender die per pagina statische HTML schrijft. Formulieren lopen via Supabase Edge Functions en Resend.

Lees eerst [CLAUDE.md](CLAUDE.md) (context, schrijfregels, routes) en [AGENTS.md](AGENTS.md) (samenwerking en reviews).

## Lokaal werken

```bash
npm install
npm run dev        # http://localhost:8080
```

## Controleren voor een commit

```bash
npx tsx scripts/check-content.ts
npm run check:niches
npm test
npm run build
node scripts/check-seo.mjs
```

## Hosting

Statische build in `dist`. De site draait op Cloudflare Pages; een merge op `main` gaat vanzelf live. Zie [docs/hosting/cloudflare-pages.md](docs/hosting/cloudflare-pages.md). Lokaal nabootsen: `npm run build` en `npx wrangler pages dev dist`.

## Waar staat wat

- `src/content/*`: alle copy, prijzen, routes en doorverwijzingen
- `src/pages/site/*` en `src/components/*`: sjablonen en componenten
- `scripts/*`: prerender en controles
- `supabase/*`: Edge Functions en migraties
- `docs/*`: strategie, SEO, ontwerp en handleidingen
