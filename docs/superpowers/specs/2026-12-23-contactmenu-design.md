# Contactmenu: direct boeken, bellen of WhatsApp

**Status:** goedgekeurd door de eigenaar, 2026-12-23.

## Waarom

Bezoekers komen via outreach eerst op een landingspagina voor hun niche en controleren daarna de homepage. Converteren moet op elke pagina zo makkelijk mogelijk zijn. Nu gaat de knop in de header (`src/components/nx/Header.tsx`) naar een formulier (`/strategiegesprek`). De agenda verschijnt pas na het versturen, op `/bedankt`. Onder 640px is die headerknop verborgen, en de mobiele onderbalk (`StickyMobileCta`) wordt nergens geladen: op een telefoon staat er dus geen knop in beeld. Bellen en WhatsApp staan nergens in die route.

## Doel

Eén vaste contactknop op elke pagina die een klein menu opent met drie routes:

1. **Kies direct een moment.** Opent de Google-boekingspagina (`contact.calendarUrl`) in een nieuw tabblad.
2. **Bel ons.** Een `tel:`-link (`contact.phoneHref`).
3. **WhatsApp.** Een `wa.me`-link naar hetzelfde nummer, met een ingevulde begintekst. De eigenaar heeft bevestigd dat dit nummer WhatsApp heeft.

Onderaan het menu staat een kleine link "of vul het formulier in" naar `/strategiegesprek`.

## Geen doel

- De homepage of de nichepagina's anders opbouwen. Dat volgt in een eigen ontwerp.
- Een chatwidget, een ingebouwde agenda of nieuwe externe diensten.
- Het formulier of de Edge Function wijzigen.

## Gekozen aanpak

Drie mogelijkheden zijn bekeken:

1. Direct naar de agenda.
2. Een keuzemenu.
3. Het formulier houden, maar korter maken.

De eigenaar koos het keuzemenu met boeken, bellen en WhatsApp. Daarmee blijft elke manier van contact open, voor de prijs van één extra klik.

## Ontwerp

- **Plaats.** Een zwevende knop rechtsonder op elke pagina, op desktop en mobiel, ook op `/campagnes/*` en de nichepagina's. Hij vervangt de ongebruikte `StickyMobileCta`, die verdwijnt. De knop verdwijnt op `/bedankt` en op `/strategiegesprek`, zodat hij het formulier daar niet afdekt. Hij blijft ook weg zolang het slotblok in beeld is, net als de oude onderbalk deed.
- **Header.** De knop "Plan een gesprek" in de nx-header (ook in het uitklapmenu en het mobiele menu) opent hetzelfde menu. De eigen header van `/campagnes/*` blijft naar het formulier gaan. Zonder JavaScript blijft het een gewone link naar `/strategiegesprek`.
- **Teksten** komen uit `src/content/site.ts`:
  - kop: "Plan een gratis gesprek";
  - regel eronder: `ctaLabels.micro`;
  - drie opties: "Kies direct een moment", "Bel ons", "WhatsApp";
  - WhatsApp-begintekst: "Hallo Lead Velocity, ik wil graag een gesprek plannen over …". De precieze tekst staat in de content.
  - Geen persoonsnamen en geen termijnen (CLAUDE.md §6 en §3).
- **Meting** via Plausible in `src/lib/track.ts`:
  - het openen van het menu: `cta_click` met `cta_id: contact_menu`;
  - een gekozen optie: `contact_click` met `channel: agenda | telefoon | whatsapp`. Geen persoonsgegevens.
- **Toegankelijkheid.**
  - Het menu is een dialoog bij de knop. Escape en een klik erbuiten sluiten het, en de focus gaat terug naar de knop.
  - De knop zit in de tabvolgorde en meldt of het menu open of dicht is (`aria-expanded`).
  - Bij "minder beweging" verschijnt het menu zonder animatie.
  - Het menu dekt geen focus af (WCAG 2.4.11, zoals de huidige onderbalk).
- **Stijl.** Glazen paneel en blauwe primaire knop uit het ontwerpsysteem (`docs/design-system.md`). Oranje alleen als klein accent.

## Aan de bouwer

- Of de zwevende knop op desktop pas na de hero verschijnt, net als nu op mobiel. Advies: ja, want in de hero staat de knop al.
- Componentnaam en de manier waarop de header het menu opent (gedeelde state of een gebeurtenis).

## Voor de eigenaar, buiten de code

- Voeg op de Google-boekingspagina één of twee vragen toe, zoals bedrijfsnaam en welk werk steeds terugkomt.
- Na de merge: publiceren in Lovable en live controleren.
