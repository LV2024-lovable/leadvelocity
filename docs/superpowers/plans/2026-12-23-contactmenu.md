# Contactmenu Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Op elke pagina een zwevende knop die een menu opent met drie opties: direct een moment kiezen in de agenda, bellen of WhatsApp. De knoppen "Plan een gesprek" in de header openen hetzelfde menu.

**Architecture:** De pure logica (links, opties, waar de knop verborgen is) staat in `src/lib/contact.ts` en wordt getest met `node:test`. Het component `ContactDock` (nx) wordt één keer geladen in `AppShell`. Zo staat hij op alle routes, ook op `/campagnes/*`. Elk element met `data-contact-menu` opent het menu via een click-listener in de capture-fase. Zonder JavaScript blijft zo'n knop een gewone link naar het formulier. Het menu zelf is een Radix Popover, die zorgt voor Escape, sluiten bij klikken erbuiten en het terugzetten van de focus.

**Tech Stack:** Vite 5, React 18, TypeScript, React Router v6, Tailwind, `@radix-ui/react-popover` (al geïnstalleerd), lucide-react, Plausible via `src/lib/track.ts`, tests met `tsx --test`.

**Spec:** `docs/superpowers/specs/2026-12-23-contactmenu-design.md`

## Global Constraints

- Alle teksten komen uit `src/content/site.ts`. Geen losse teksten in componenten (CLAUDE.md §7).
- Teksten: kop "Plan een gratis gesprek", regel eronder `ctaLabels.micro`, opties "Kies direct een moment", "Bel ons", "WhatsApp", en een link "of vul het formulier in".
- WhatsApp-begintekst: "Hallo Lead Velocity, ik wil graag een gesprek plannen over ".
- Geen persoonsnamen en geen termijnen in de teksten. `npx tsx scripts/check-content.ts` moet slagen.
- Meting: het openen van het menu via de zwevende knop telt als `cta_click` met `cta_id: "contact_menu"`. Een gekozen optie telt als `contact_click` met `channel: "agenda" | "telefoon" | "whatsapp"`. Geen persoonsgegevens.
- De zwevende knop is verborgen op `/strategiegesprek` en `/bedankt`. Hij verschijnt pas na 600px scrollen en is weg zolang `[data-closing-cta]` of `footer` in beeld is, behalve als het menu open staat.
- Bij "minder beweging" verschijnt alles zonder animatie (`motion-reduce:`).
- Font-weight nooit 800. Blauw (`variant="blue"`) is de primaire knop. Oranje alleen als accent.
- Na de build: `node scripts/check-seo.mjs` moet slagen.

## Review Focus

1. **Cmd/Ctrl/Shift-klik of middenklik op "Plan een gesprek" in de header** moet het formulier in een nieuw tabblad openen, niet het menu. Getest in Task 1 (`shouldInterceptClick`).
2. **`contact.calendarUrl` is `null`**: de agenda-optie verdwijnt, bellen en WhatsApp blijven staan. Getest in Task 1.
3. **Telefoonnummer met spaties en `+`**: de `wa.me`-link bevat alleen cijfers, en de begintekst is correct gecodeerd. Getest in Task 1.
4. **Een klik op bellen in het menu telt maar één keer**: de bestaande globale `tel:`-listener in `startAnalytics` slaat links binnen `[data-self-tracked]` over. Controle in Task 2, stap 6.
5. **Menu geopend vanuit de header terwijl de knop nog verborgen is** (bovenaan de pagina): de knop wordt dan zichtbaar met het menu erboven, en Escape sluit het. Controle in Task 2, stap 6.

---

### Task 1: Logica, teksten en meettypes

**Files:**
- Create: `src/lib/contact.ts`
- Create: `src/lib/contact.test.ts`
- Modify: `package.json` (script `test`)
- Modify: `src/content/site.ts` (nieuw export `contactMenu`, ná `ctaLabels`)
- Modify: `src/lib/track.ts` (type `channel`, en de globale listener slaat `[data-self-tracked]` over)

**Interfaces:**
- Produces:
  - `export type ContactChannel = "agenda" | "telefoon" | "whatsapp"`
  - `export type ContactOption = { channel: ContactChannel; label: string; href: string; newTab: boolean }`
  - `export function whatsappHref(phone: string, text: string): string`
  - `export function contactOptions(c: { calendarUrl: string | null; phone: string; phoneHref: string }, m: typeof contactMenu): ContactOption[]`, in de volgorde agenda, telefoon, whatsapp
  - `export function isDockHiddenOn(pathname: string): boolean`
  - `export function shouldInterceptClick(e: { button: number; metaKey: boolean; ctrlKey: boolean; shiftKey: boolean; altKey: boolean }): boolean`
  - `export const DOCK_SCROLL_THRESHOLD = 600`
  - In `site.ts`: `export const contactMenu = { title, sub, options: { agenda, telefoon, whatsapp }, whatsappText, formLink }`
  - `TrackParams.channel` wordt `"telefoon" | "mail" | "agenda" | "whatsapp"`

- [ ] **Step 1: Schrijf de falende tests in `src/lib/contact.test.ts`**

```ts
import { test } from "node:test";
import assert from "node:assert/strict";
import { contact, contactMenu } from "@/content/site";
import { whatsappHref, contactOptions, isDockHiddenOn, shouldInterceptClick } from "./contact";

test("whatsappHref: alleen cijfers en gecodeerde tekst", () => {
  assert.equal(whatsappHref("+31 6 25 47 15 28", "Hallo Lead Velocity, ik wil"), "https://wa.me/31625471528?text=Hallo%20Lead%20Velocity%2C%20ik%20wil");
});

test("contactOptions: agenda, telefoon, whatsapp in die volgorde", () => {
  const o = contactOptions(contact, contactMenu);
  assert.deepEqual(o.map((x) => x.channel), ["agenda", "telefoon", "whatsapp"]);
  assert.equal(o[0].href, contact.calendarUrl);
  assert.equal(o[0].newTab, true);
  assert.equal(o[1].href, contact.phoneHref);
  assert.equal(o[1].newTab, false);
  assert.ok(o[2].href.startsWith("https://wa.me/31625471528?text="));
  assert.equal(o[2].newTab, true);
});

test("contactOptions: zonder agenda-URL geen agenda-optie", () => {
  const o = contactOptions({ ...contact, calendarUrl: null }, contactMenu);
  assert.deepEqual(o.map((x) => x.channel), ["telefoon", "whatsapp"]);
});

test("isDockHiddenOn: formulier en bedankpagina", () => {
  assert.equal(isDockHiddenOn("/strategiegesprek"), true);
  assert.equal(isDockHiddenOn("/bedankt"), true);
  assert.equal(isDockHiddenOn("/"), false);
  assert.equal(isDockHiddenOn("/campagnes/aftersales"), false);
});

test("shouldInterceptClick: alleen een gewone linkerklik", () => {
  const plain = { button: 0, metaKey: false, ctrlKey: false, shiftKey: false, altKey: false };
  assert.equal(shouldInterceptClick(plain), true);
  assert.equal(shouldInterceptClick({ ...plain, metaKey: true }), false);
  assert.equal(shouldInterceptClick({ ...plain, ctrlKey: true }), false);
  assert.equal(shouldInterceptClick({ ...plain, shiftKey: true }), false);
  assert.equal(shouldInterceptClick({ ...plain, button: 1 }), false);
});

test("contactMenu-teksten volgens de spec", () => {
  assert.equal(contactMenu.title, "Plan een gratis gesprek");
  assert.deepEqual(contactMenu.options, { agenda: "Kies direct een moment", telefoon: "Bel ons", whatsapp: "WhatsApp" });
  assert.equal(contactMenu.whatsappText, "Hallo Lead Velocity, ik wil graag een gesprek plannen over ");
});
```

- [ ] **Step 2: Pas het testscript aan**

In `package.json` wordt `"test"`: `"tsx --test src/lib/niches/*.test.ts src/lib/*.test.ts"`.

- [ ] **Step 3: Draai de tests en controleer dat ze falen**

Run: `npm test`
Expected: FAIL, `contact.ts` en `contactMenu` bestaan nog niet.

- [ ] **Step 4: Voeg `contactMenu` toe aan `src/content/site.ts`, direct ná `ctaLabels`**

`sub: ctaLabels.micro` en `formLink: "of vul het formulier in"`. De overige teksten staan in de tests hierboven.

- [ ] **Step 5: Schrijf `src/lib/contact.ts` volgens de Interfaces**

`isDockHiddenOn` gebruikt `STRATEGY_PATH` uit `@/lib/cta` en `"/bedankt"`. `whatsappHref` haalt alle niet-cijfers uit het nummer en codeert de tekst met `encodeURIComponent`.

- [ ] **Step 6: Breid `src/lib/track.ts` uit**

- `channel?: "telefoon" | "mail" | "agenda" | "whatsapp"`.
- In de click-listener van `startAnalytics`: alleen tellen als `!link.closest("[data-self-tracked]")`.

- [ ] **Step 7: Draai de tests en de controles**

Run: `npm test && npx tsc --noEmit -p tsconfig.app.json && npx tsx scripts/check-content.ts`
Expected: alle tests PASS (ook de bestaande niche-tests), geen typefouten, check zonder fouten. Bestaat `tsconfig.app.json` niet, gebruik dan `npx tsc --noEmit`.

- [ ] **Step 8: Commit**

```bash
git add src/lib/contact.ts src/lib/contact.test.ts package.json src/content/site.ts src/lib/track.ts
git commit -m "Contactmenu: logica, teksten en meettypes"
```

---

### Task 2: ContactDock-component, aansluiten op header en layout

**Files:**
- Create: `src/components/nx/ContactDock.tsx`
- Modify: `src/components/nx/index.ts` (export `ContactDock`)
- Modify: `src/App.tsx` (render `<ContactDock />` in `AppShell`, direct na `</Suspense>`)
- Modify: `src/components/nx/Header.tsx` (attribuut `data-contact-menu` op de drie `checkHref`-knoppen: header, `menu`, `mobile_menu`)
- Modify: `src/components/nx/ClosingBurst.tsx` (attribuut `data-closing-cta` op beide `<section>`-varianten)
- Delete: `src/components/site/StickyMobileCta.tsx` (wordt nergens geïmporteerd)
- Modify: `CLAUDE.md` §7, regel "Meting": `contact_click` krijgt de kanalen agenda en whatsapp, plus het contactmenu (`cta_id` `contact_menu`)

**Interfaces:**
- Consumes: alles uit Task 1 (`contactOptions`, `isDockHiddenOn`, `shouldInterceptClick`, `DOCK_SCROLL_THRESHOLD`, `contactMenu`, `contact`, `ctaLabels`, `track`).
- Produces: `export function ContactDock(): JSX.Element | null`. Elk element met `data-contact-menu` opent het menu.

- [ ] **Step 1: Bouw `ContactDock`**

Gedrag:
- `open`-state. Het geheel is zichtbaar als `!isDockHiddenOn(pathname) && (open || (pastHero && !blocked))`.
  - `pastHero` = `scrollY > DOCK_SCROLL_THRESHOLD`.
  - `blocked` komt van een IntersectionObserver op `[data-closing-cta], footer`. Zet die bij elke `pathname` opnieuw op, zoals de oude `StickyMobileCta` deed.
- Een click-listener op `document` in de capture-fase. Bij `closest("[data-contact-menu]")` en `shouldInterceptClick(e)`: `e.preventDefault()` en `setOpen(true)`. React Router laat de navigatie dan achterwege.
- Radix `Popover.Root` (controlled), met als trigger een `Button` met `variant="blue"`, label `ctaLabels.short`, `arrow={false}`, en bij klikken `track("cta_click", { cta_id: "contact_menu" })`.
- Het paneel opent boven de knop (`side="top"`, `align="end"`) en bevat:
  - `contactMenu.title` en `contactMenu.sub`;
  - per `contactOptions(...)` een rij als `<a>` met een lucide-icoon (`CalendarDays`, `Phone`, `MessageCircle`) en het label. `target="_blank" rel="noopener"` als `newTab`. Bij klikken `track("contact_click", { channel })` en het menu sluiten;
  - onderaan een `TextLink` naar `STRATEGY_PATH` met `contactMenu.formLink`.
  - Het paneel krijgt `data-self-tracked`.
- Positie: `fixed bottom-[calc(16px+env(safe-area-inset-bottom))] right-[var(--nx-gutter)] z-40`. Verbergen met `invisible translate-y-4 opacity-0`, met een transitie en `motion-reduce:transition-none`.
- Geen `window` buiten effects, want `AppShell` wordt ook geprerenderd.

- [ ] **Step 2: Laad het in en sluit het aan**

- Export in `index.ts`, render in `AppShell`.
- `data-contact-menu` op de drie headerknoppen. JSX-attributen met een streepje worden niet door TypeScript gecontroleerd. `Button` geeft ze via `...rest` door.
- Bij de headerknop: haal `hidden sm:inline-flex` niet weg. Op mobiel is de zwevende knop de knop.
- `data-closing-cta` op beide sections in `ClosingBurst`.
- Verwijder `StickyMobileCta.tsx`.
- Pas de regel in `CLAUDE.md` aan.

- [ ] **Step 3: Draai de build en de controles**

Run: `npm test && npm run build && node scripts/check-seo.mjs && npx tsx scripts/check-content.ts && npm run lint`
Expected: alles slaagt. Bij lint geen nieuwe fouten in de gewijzigde bestanden.

- [ ] **Step 4: Start de site lokaal**

Run: `npm run dev` (op de achtergrond).

- [ ] **Step 5: Bekijk de site in de browser (skill playwright-cli), op 390×844 en 1440×900**

Bekijk `/`, `/diensten/offertes-opvolgen`, `/campagnes/aftersales` en `/strategiegesprek`.
- Bovenaan staat geen zwevende knop. Na 700px scrollen wel, behalve op `/strategiegesprek`.
- Bij het slotblok en de footer verdwijnt hij.
- Een klik opent het menu met drie opties en de formulierlink.
- Escape sluit het menu en de focus gaat terug naar de knop.
- Maak screenshots in de scratchpad.

- [ ] **Step 6: Controleer de randgevallen uit de Review Focus**

- Op 1440: klik "Plan een gesprek" in de header, bovenaan de pagina. Het menu opent en de zwevende knop verschijnt.
- Cmd-klik op dezelfde knop opent `/strategiegesprek` in een nieuw tabblad.
- In dev logt `track` naar de console. Een klik op "Bel ons" geeft precies één `contact_click` met `channel: "telefoon"`. Omdat `startAnalytics` in dev niet draait, bevestig je dat de listener `[data-self-tracked]` overslaat door de code te lezen.
- Met de emulatie "prefers-reduced-motion: reduce" verschijnt het menu zonder animatie.

- [ ] **Step 7: Commit**

```bash
git add -A src/components/nx/ContactDock.tsx src/components/nx/index.ts src/App.tsx src/components/nx/Header.tsx src/components/nx/ClosingBurst.tsx src/components/site/StickyMobileCta.tsx CLAUDE.md
git commit -m "Contactmenu: zwevende knop met agenda, bellen en WhatsApp"
```

Daarna: een Issue en een PR volgens AGENTS.md. Mergen en publiceren in Lovable doet de eigenaar.
