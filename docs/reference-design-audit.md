# Reference design audit: nexuxlab.com

**Date:** 2026-12-11
**Purpose:** a measured visual and interaction reference for the Lead Velocity redesign (Vite + React + Tailwind). This is an audit only. It contains no app code and no copy from the reference beyond short labels that identify sections.

**Method:** headless Chromium (Playwright) at 1440×900, 1920×1080, 768×1024 and 390×844. Values come from `getComputedStyle` / `getBoundingClientRect`, from sampling transforms over time, and from reading the site's own stylesheet (`/_next/static/chunks/08o7fo3dua7qd.css`) and behaviour script (`/js/site.js`). Where a value comes from source rather than live observation, the doc says so. The cookie banner was declined before measuring, and the first-visit preloader was skipped on every run except the load-sequence capture.

---

## 0. Key finding: stack

The brief described the site as Framer-built. **It is not.** It is a **Next.js** build (Turbopack chunks, client-side routing) with hand-written CSS, **GSAP 3.12.5 + ScrollTrigger**, **Lenis 1.1.14** and one custom script, `site.js`. There are no Framer inline-style transforms. Every motion is either a CSS transition or a GSAP tween with an explicit duration and ease, so the timings below are exact values, not estimates. That makes the reference straightforward to rebuild in React + Tailwind, using GSAP or Motion and Lenis.

- Lenis: `new Lenis({ lerp: .075, wheelMultiplier: .9, touchMultiplier: 1.2, smoothWheel: true })`, driven by `gsap.ticker`, `lagSmoothing(0)`. Confirmed live: `<html class="lenis lenis-smooth lenis-scrolling">` while scrolling. One 300px wheel tick eased in as 112 → 161 → 252 → 270px over about 1.8s.
- `prefers-reduced-motion: reduce` turns off GSAP motion, Lenis, the preloader, the magnetic buttons and the cursor pill. CSS forces every transition and animation to 0.001ms. Number counters jump straight to their final value.
- One global easing curve: `--ease: cubic-bezier(.22,.9,.26,1)`, a strong ease-out close to expo.out. GSAP mostly uses `expo.out`.

---

## 1. Design tokens

### 1.1 Colours (from `:root`, checked against computed values)

| Token | Hex | Where it is used |
|---|---|---|
| `--ink` | `#0e0e0e` | Body text, dark panels (services, CTA, footer bar), dark buttons, the featured price card, the nav pill on light backgrounds |
| hero bg | `#0b0b0d` | Hero panel fill under the photo, hero gradient overlay |
| `--white` | `#ffffff` | Page background, light buttons, white cards on soft panels, the nav pill over dark sections |
| `--soft` | `#f4f4f4` | Soft panels (pricing, testimonials), cards (industries, posts, gallery placeholders), eyebrow tag background on white |
| `--muted` | `#5d5d5d` | Secondary body text and paragraph copy on light backgrounds; inactive service names on dark |
| `--faint` | `#9a9a9a` | Tertiary labels |
| `--muted-d` | `#a3a3a3` | Secondary text on dark panels |
| `--line` | `#0e0e0e1a` (ink at 10%) | Hairlines and inset 1px rings on light backgrounds |
| `--line-d` | `#ffffff1f` (white at 12%) | Hairlines on dark backgrounds |
| `--blue` | `#3a7af2` | Primary CTA button, check icons, icon tint, testimonial score card, focus outline |
| blue hover | `#4f89f4` | `.btn-blue:hover` |
| `--blue-soft` | `#eaf1fe` | Highlighted "us" column in the comparison table |
| light blue | `#9dbcfa` | Icons on dark, avatar gradient (`#9dbcfa → #3a7af2 → #0e347f`) |
| `--orange` | `#f04b18` | The only warm accent: the eyebrow square dot, the "Most popular" badge, the active service arrow and index, the underline on text links, the first letter of mono labels |
| FAQ pill | `#e8e8e8` / `#e6e6e6` / hover `#dedede` | Question bubbles |
| dark card | `#161616`, `#1a1a1c`, `#181a1f` | Cards inside dark panels |
| dashed rule | `#2a2a2a` | Dashed separators between service rows |
| success | `#22c55e` | Online dot on the FAQ avatar |

Usage pattern: almost monochrome (white, `#f4f4f4`, `#0e0e0e`). Blue marks the primary action. Orange appears only as tiny markers: the dot, the badge and underlines.

### 1.2 Typography

- **Families:** `Geist` (variable 300–700) for everything, and `Geist Mono` (400/500) for eyebrows, chips, meta labels and the scroll percentage. Both are self-hosted WOFF2 files with `font-display: swap`.
- **Base:** body 16px / 1.6, colour `#0e0e0e`, `-webkit-font-smoothing: antialiased`.
- **Headings:** `font-weight: 500` and `letter-spacing: -.04em` everywhere, `text-wrap: balance`, line-height 1.04–1.1. Large numbers use weight 600. Nothing is heavier than 600.
- **Lone-word guard:** a script wraps the last two words of a heading line in a nowrap span so a heading line never ends with one word on its own.

| Token | CSS value | 1440 | 1920 | 768 | 390 |
|---|---|---|---|---|---|
| Hero H1 (`.hero h1.d1`) | `clamp(40px, min(6.7vw, 10.6svh), 112px)`, ls -.042em, lh 1.08 | **95.4px** (height-bound: 10.6svh) / ls -4.0px | 112px / ls -4.7px | 51.5px | 44.85px (mobile rule `clamp(34px,min(11.5vw,6.2svh),60px)`) |
| `--fs-d1` (CTA heading, stat numbers) | `clamp(46px, 6.7vw, 96px)` | 96px (CTA lh 1.04, ls -.045em) | 96px | 51.5px | 46px |
| `--fs-h2` | `clamp(36px, 4.4vw, 64px)`, lh 1.08, ls -.04em | 63.36px / ls -2.53px | 64px | 36px | 36px |
| Service row names | `clamp(40px, 4.9vw, 76px)`, lh 1.05, ls -.042em | 70.56px | 76px | 40px | 40px |
| `--fs-h3` | `clamp(28px, 2.6vw, 40px)` | 37.44px (plan name, footer pitch) | 40px | 28px | 28px |
| `--fs-h4` | `clamp(21px, 1.75vw, 26px)` | 25.2px (card titles) | 26px | 21px | 21px |
| Price amount | `clamp(40px, 3.6vw, 56px)`, weight 600, ls -.05em, lh 1 | 51.84px | 56px | 40px | 40px |
| Hero side line | `clamp(18px, min(1.75vw, 3.1svh), 28px)`, weight 400, lh 1.25, ls -.03em | about 25px | 28px | 18px | 18px |
| `--fs-lead` | `clamp(17px, 1.25vw, 19px)` | 18px / lh 1.6 | 19px | 17px | 17px |
| Hero lead | `clamp(15px, min(1.25vw, 2.3svh), 20px)`, lh 1.45, `#ffffffdb` | 18px | 20px | 15px | 15px |
| body | 16px / 1.6 | | | | |
| `--fs-sm` | 14px (nav links, small buttons) | | | | |
| `--fs-label` | 12px mono, uppercase, tracking .06–.08em | | | | |

### 1.3 Spacing and layout

| Token | Value | Notes |
|---|---|---|
| `--gutter` | `clamp(20px, 3.4vw, 48px)` | 48px at 1440 **and at 1920**, 26.1px at 768, 20px at 390 |
| `--inset` | 8px | Margin around every rounded panel (hero, dark and soft panels, CTA, footer bar). This produces the "inset card on white page" look. |
| Container | **No max-width.** `.wrap { padding-inline: var(--gutter) }` | Content spans the full viewport minus gutters: 1344px at 1440, 1824px at 1920. Inside a panel, the panel's 8px inset adds to the gutter (text starts at x=56 instead of 48). |
| Section padding `.sec` | `padding-block: clamp(80px, 9vw, 140px)` | 129.6px at 1440, 140px at 1920, 80px at 768 and 390 |
| `.sec.tight` | `clamp(56px, 6vw, 96px)` | |
| Adjacent plain sections | the second has `padding-top: 0` | Avoids doubled gaps between two white sections |
| Heading block → content | `margin-top: clamp(36px, 4vw, 56px)` (most grids), `clamp(40px, 5vw, 64px)` (industries, team) | |
| Split header row (`.split-row`) | flex, space-between, align-end, gap 32px 48px; left max 760px, right max 440px (muted paragraph plus a text link) | Used on almost every section header |
| Card gaps | **10px** (industries, testimonials, posts, studio cards), 12px (pricing), 16–24px (work row), 48px (stats) | Tight 10px gutters between cards are characteristic |
| Hero inner padding | top `clamp(92px, 15svh, 150px)`, sides `gutter - inset` (40px), bottom `clamp(18px, min(3.4vw, 4.4svh), 44px)` | |
| Inner-page hero (`.phero`) | `clamp(150px, 15vw, 210px)` top, `clamp(48px, 5vw, 72px)` bottom | |

### 1.4 Radii

| Use | Radius |
|---|---|
| Panels (`--r`): hero, dark and soft panels, CTA, big shot, work-row images | **24px** |
| Dropdown and mobile menu, contact glass card | 26px |
| Card images (`.hmedia`), service blocks | 22px |
| Cards: industries, testimonials, posts, wshot, footer contact, footer bar, svc image | 20px |
| Gallery cards, team cards, small fact cards | 18px |
| Image frame inside a post card, icon tile (48px) | 14px |
| Icon tile 44–46px | 13px |
| Buttons, nav bar, tags, chips, toggle, badges, FAQ question bubbles | 999px (pill) |
| FAQ answer bubble | `20px 20px 20px 6px` (chat-bubble tail) |
| Eyebrow square dot | 2px |

### 1.5 Shadows

| Element | Shadow |
|---|---|
| Buttons (`.btn`) | `inset 0 0 0 1px var(--ring), var(--sx) var(--sy) 28px -12px var(--sh)`. `--sh` is `#0e0e0e52` (dark), `#3a7af28c` (blue) or `#0e0e0e24` (light). `--sx`/`--sy` follow the cursor (see the interactions). |
| Nav pill (scrolled) | `0 22px 44px -20px #00000080, 0 2px 6px -2px #0003` |
| Dropdown | `0 40px 80px -30px #0009` |
| Price card hover | `0 30px 60px -36px #0e0e0e59` |
| UI mockups inside cards | `0 30px 60px -20px #00000073` |
| FAQ answer bubble on soft panel | `0 18px 40px -28px #0e0e0e59` |
| Flat everywhere else | Most cards have **no shadow and no border**. They are separated only by fill (`#f4f4f4` on white, white on `#f4f4f4`). |

### 1.6 Durations and easings

| Use | Duration | Easing |
|---|---|---|
| Global CSS ease | | `cubic-bezier(.22,.9,.26,1)` |
| Button lift and shadow | .5s / .45s | `--ease` |
| Label roll (buttons, links) | .55s | `--ease` |
| Arrow icon nudge | .45s | `--ease` |
| Nav width and top morph | .6s | `--ease`; background .4s linear |
| Dropdown open | opacity .35s, transform .5s, item stagger 40ms (+80ms delay) | `--ease` |
| Accordion height | .6s (`grid-template-rows 0fr→1fr`) | `--ease`; answer fades in .4s, delay .12s |
| Card hover lift | .6–.9s | `--ease` |
| Image zoom on hover | 1.1s, scale 1.04–1.05 | `--ease` |
| Heading word reveal | 1.1s, stagger .035s | GSAP `expo.out` |
| Block reveal (y 40 → 0, opacity 0 → 1) | 1.1s | `expo.out` |
| Hero words (blur 8px → 0, y 60% → 0) | 1.2s, stagger .05s | `expo.out` |
| Hero photo settle | 2.8s, scale 1.14 → 1 | `expo.out` |
| Counter roll | 2.4s + .5s per extra digit column | `expo.inOut` |
| Pricing swap | .7s, stagger .06s | `expo.out` |
| Industry card dark fill | 1s clip-path | `cubic-bezier(.76,0,.24,1)` |
| Magnetic button release | .8s | `elastic.out(1,.4)` |
| Logo marquee | 40s per loop (about 97.5 px/s measured) | linear |
| Gallery drift | 55s per half-track (about 73 px/s measured) | linear, time-scaled |

---

## 2. Global chrome

### 2.1 Header / nav (`#nav`)

- `position: fixed`, centred with `left:50%; translateX(-50%)`, z-index 80. It is **always visible**: it never hides on scroll down and never reappears differently on scroll up.
- **At the top** (class `.top` while `scrollY < 40`, removed once past 80, with hysteresis): transparent, width `calc(100% - 32px)` (1408px at 1440), `top: 24px`, bar height 64px, side padding `gutter - 8px` (40px). Links spread with `gap: clamp(4px, 2.4vw, 36px)`. Brand mark plus wordmark 19px/600. The CTA is a white pill 46px high (padding 0 18px), shown as "Contact us".
- **Scrolled:** it morphs into a **floating pill**: `width: min(1180px, 100% - 24px)`, `top: 14px`, height 60px, padding `0 7px 0 20px`, radius 999px, with the shadow listed in 1.5. Measured shrink at 100ms intervals: 1408 → 1290 → 1217 → 1193 → 1183 → 1180px (about .6s). On the first shrink, the logo mark spins 360° once (GSAP .9s `power3.inOut`).
- **Tone inversion:** every 90ms during scroll the script calls `elementsFromPoint` at the bar centre and reads the nearest `[data-tone]`. Over a dark section the pill turns **white with ink text**; over a light section it is **ink with white text** (observed both: `int-nav-pill-1440.png` and `int-nav-pill-light-1440.png`).
- **Scroll percentage:** a mono 12px "NN%" plus a 1px vertical separator before the CTA, visible only in the pill state.
- **Nav links:** 14px/500, height 40px, padding 0 14px, pill hover background (`#ffffff14` on dark, `#0e0e0e0d` on light), colour from 82% to 100% alpha, transition .25s. The current page gets the same pill (`aria-current`).
- **Breakpoints:** at ≤1023px the links are replaced by a "Menu" pill button (46px, inset 1px ring, two-bar icon that turns into an X). At ≤760px the percentage, separator and CTA are hidden and the bar is 58px high.

### 2.2 Eyebrow tag (`.tag`)

Geist Mono 12px, uppercase, tracking .07em (0.84px), lh 1.2, padding `7px 14px 7px 11px`, radius 999px, height 28px, gap 9px. A **9×9px orange square** (radius 2px) comes first. The background is `#f4f4f4` on white, `#fff` on soft or dark panels. It sits 22px above the H2 in a grid.

### 2.3 Buttons (`.btn`)

| Property | Value |
|---|---|
| Height | 52px (`.sm` 46px; footer "book" 60px) |
| Padding | 0 24px (gap 10px) |
| Radius | 999px |
| Font | 16px / 500, ls -.01em |
| Variants | `btn-blue` (#3a7af2, hover #4f89f4), `btn-dark` (#0e0e0e), `btn-light` (white plus a 1px inset ring) |
| Icon | 18px up-right arrow (`ArrowUpRight01`), moves `translate(2px,-2px)` on hover |
| Avatar button ("Book a Call") | `btn-call`: padding `0 22px 0 6px`; a 38px round avatar on the left. On hover a "+" and a second 38px circle slide in (max-width 0 → 38px, .5s). |
| Full-width variant | `.full` (pricing) |
| Mobile | Hero and CTA buttons go full width at ≤760px |

### 2.4 Text link (`.link`)

Lead size (18px) / 500, `padding-bottom: 4px`, with a **1.5px orange underline** that **retracts to the right** on hover (`scaleX(1→0)`, origin right, .55s) while the label rolls up.

### 2.5 Footer

- `footer.foot`: padding-top `clamp(56px, 6vw, 96px)`. Inner `.wrap` with a top hairline and `padding-top: clamp(48px, 5vw, 72px)`.
- **f-top:** brand at h3 size plus a muted 18px intro on the left (max 560px). On the right, an "Ask AI about us" row of four 50px round icon buttons (`#f4f4f4`; hover ink fill and -3px lift).
- **f-main:** 2 columns (`minmax(340px, .8fr)` / `1.8fr`, gap 72px, padding 72px 0):
  - Left: a two-line pitch at h3 size (37.44px); a soft contact card (`#f4f4f4`, r20, rows divided by hairlines, mono-ish uppercase 12px keys on the left, values on the right); a 60px ink "book a call" button with a white 46px icon circle that **rotates -12° on hover**; a social-proof card (1px ring, r18).
  - Right: three link columns (`2fr .9fr 1fr`, gap 40px). Headings 14px/500 muted with a 26px gap below. Links 18px/500 with a **1px underline that draws in left → right** on hover (.5s). The first column is a 2-column grid of service links. A location row sits below.
- **f-bar:** an ink rounded strip (r20, margin `0 8px 8px`, padding `24px 40px`) holding the copyright and legal links, 16px white.
- Footer blocks reveal with the same y40 fade as other blocks.

---

## 3. Homepage inventory at 1440×900

Page height: **15,763px**, which includes the scroll space added by the pinned work row and the 230svh CTA track. All sections use full-width `.wrap` with 48px gutters. Panels are inset 8px with r24.

| # | Section (label) | Top / height | Background | Padding | Layout | Notes |
|---|---|---|---|---|---|---|
| 1 | **Hero** | 8 / 884 | Dark inset panel `#0b0b0d` + full-bleed photo (`cover`, position 46% 50%) + two gradients (left-to-right `#0b0b0db8 → 61 → 00` at 0/45/75%; bottom fade `#0b0b0d8c` from 65%) | 8px margin, r24; inner padding 150/40/44 | Column: tag → H1 (3 forced lines, white, 95.4px) → lead (18px, 86% white, max 40ch, about 477px). Foot row: left, mono meta "+ DESIGN / + BUILD / + INNOVATION" (12px, 62% white, gap `clamp(28px,12vw,250px)`); right, side line (25px) + blue button + avatar button | `min-height: calc(100svh - 16px)`; the hero always fills the viewport |
| 2 | **Trust strip** | 900 / 112 | white, bottom hairline | 30px 48px | Grid `auto 1fr`, gap 56px: a 48px star glyph (rotates continuously, faster while scrolling) plus a mono uppercase 16px muted line (max 300px) │ logo marquee | Marquee: 22px/600 logos, gap 72px, mask fades the edges (0→10% and 90→100%), 40s loop |
| 3 | **Who we are + gallery** | 1012 / 962 | white | 129.6px 0 | Split row: tag + H2 (max 760px, 3 lines) │ muted 16px paragraph (440px) + orange-underline link. Then a full-bleed gallery 80px below: 4:3 cards, **490×367 at 1440** (`clamp(340px, 34vw, 600px)`), r18, gap 10px, images `object-fit: cover` | Hover caption: a white glass bar slides up inside the card (r14) |
| 4 | **By the numbers** | 1974 / 442 | white | 0 0 129.6px (top 0 because it follows another white section) | Tag, then a 4-column grid (300px each, gap 48px). Each: a 96px/600 number (ls -.042em) with a 1px **dashed** rule 22px below (draws in), a 28px gap, a 25.2px/500 title and a 16px muted paragraph (max 32ch) | Counters roll on viewport entry |
| 5 | **Services** | 2417 / 1552 | Dark panel `#0e0e0e`, r24, inset 8px | 129.6px 0 | Split header (white H2 2 lines │ muted-d paragraph). Grid `1fr 360px`, gap 57.6px: the left list has 6 rows divided by 1px **dashed** `#2a2a2a` lines, row padding 34.56px; names 70.56px/500 in `#5d5d5d`, with `[01]` superscripts in white at lead size. The right column holds a **sticky preview** (top `calc(50svh - 210px)`, 360×420): a 4:3 image r20 on `#1a1a1c`, a mono label with an orange "+", an 18px description | Footnote row: an orange-dot chip "EXPANDING 2027" plus a muted list |
| 6 | **Industries** | 3969 / 840 | white | 129.6px 0 | Split header. A 4-column card grid (328.5px, gap 10px): `#f4f4f4`, r20, padding 24px, min-height 330px, gap 56px. Top row: a 48px white icon tile (r14, blue icon) and a white chip with an orange dot. Bottom: a 25.2px title, a 16px muted paragraph, a mono 12px faint tag line above a top hairline | Hover: an ink fill wipes up from the bottom |
| 7 | **Selected work** (horizontal) | 4810 / 3431 | white | 0 0 129.6px | Split header (H2 2 lines │ paragraph + "All projects (14)" link). A **pinned row** of 4 cards, each **893×744** (`min(64vw, 133.33svh - 306.67px, 1100px)`), gap 23px. Image 4:3 r24 `#f4f4f4`, white chip "VIDEO · CONCEPT" at top-left 14px. Meta row: a 25.2px title │ a mono 12px uppercase category; a 16px muted subline | The section height includes about 2,300px of pin scroll |
| 8 | **Pricing** | 8240 / 1187 | Soft panel `#f4f4f4`, r24, inset 8px | 129.6px 0 | Header: tag + H2 (2 lines) │ **segmented toggle** (white, 1px ring, padding 4px, 40px buttons, ink sliding knob). A 3-column card grid (435px, gap 12px): white r24, padding 34px. Featured card: ink, with an orange "MOST POPULAR" badge. Inside each card: a 48px icon tile (orange icon), a 37.44px plan name, a muted description, a 51.84px/600 price + small "/month", a full-width 52px button (blue on the featured card, ink on the others), a mono "WHAT'S INCLUDED" label above a hairline (28px above / 24px below), a list with blue check icons (gap 14px). Below: a centred row of 3 reassurance items with blue checks | |
| 9 | **FAQ** | 9427 / 807 | white | 129.6px 0 | Grid `.8fr 1.2fr` (509 / 763px), gap 72px. Left: tag, H2 (3 lines), lead + link. Right: **chat-style** questions, right-aligned pills (`#f4f4f4`, padding 13px 22px, 16px/500) with a 46px round +/− button; answers appear as a left chat bubble (`#f4f4f4`, radius 20/20/20/6) with a 38px avatar and a green online dot | The first item is open by default; only one is open at a time |
| 10 | **Testimonials** | 10234 / 1305 | Soft panel `#f4f4f4`, r24 | 129.6px 0 | Split header. **Bento**, 4 columns (324.5px, gap 10px): one tall ink "big" card (spans 2 rows, quote 20.9px), white cards (r20, padding 28.8px, 5 orange stars, grey quote glyph, 16px quote, dashed top border above the author row with a 40px avatar), and a **blue score card** (#3a7af2, big rating, white links) | No hover motion |
| 11 | **Journal** | 11539 / 993 | white | 129.6px 0 | Split header. 3 columns (441px, gap 10px): `#f4f4f4` r20 card with padding 10px; thumbnail 16:10-ish (421×221, r14) containing a floating UI mock; body padding 14px 14px 16px: a meta row (white chip + read time), a 25.2px title, a muted 16px excerpt | Hover: the card lifts 4px and the mock rises 8px (defined in CSS; see the verification column) |
| 12 | **Final CTA** | 12604 / 884 (sticky inside a 2,070px track = 230svh) | Ink panel r24 + photo at 45% opacity, slowly zooming (`heroZoom` 20s alternate) + radial vignette | 158.4px 48px 115.2px | Centred: a white tag, a 96px H2 (2 lines, lh 1.04, ls -.045em), a 75%-white 18px paragraph (max 46ch), a blue + light button pair, then "available on socials" with 46px round icon buttons | 8 floating screenshots burst outward as you scroll (scrubbed) |
| 13 | **Footer** | 14674 / 1082 | white; f-bar ink | 86.4px 0 0 | See 2.5 | |

### 3.1 Responsive behaviour (measured)

| Item | 1920×1080 | 768×1024 | 390×844 |
|---|---|---|---|
| Gutter | 48px | 26.1px | 20px |
| Section padding | 140px | 80px | 80px |
| Hero | 1904×1064; H1 112px; side line 28px | 752×1008; H1 51.5px; content left-aligned; buttons in a row | 374×828; H1 44.85px; **everything centred**; meta row moves under the buttons (`column-reverse`); buttons full width; overlay becomes a vertical darkening gradient; text shadow on the copy |
| H2 | 64px | 36px | 36px (centred split rows) |
| Nav | 1888 wide at top; pill 1180 when scrolled | Menu button + CTA + % visible | Menu button only; bar 58px |
| Numbers | 4 × 420px | 2 × 345px (row-gap 48px) | 1 column, centred |
| Services | 76px names, sticky preview | Single column, no preview; description below each name; active row still highlighted | Same; names wrap; arrow hidden |
| Industries | 4 × 448.5px | 2 columns | 1 column, min-height auto, gap 36px |
| Work | Pinned horizontal, cards 1100×900 | Still pinned horizontal (only off at ≤760px), cards 492px | **Vertical stack**, gap 44px, no pin |
| Pricing | 3 × 595px | 1 column (700px) | 1 column (334px) |
| FAQ | 698 / 1046px | 2 columns (271 / 406px) | 1 column |
| Testimonials | 4 columns | 2 columns (big card spans 2) | 1 column |
| Posts | 3 × 601px | 1 column | 1 column |
| CTA | 96px heading, sticky burst | 51.5px, burst images 130px | Not sticky, no floats, 46px heading |
| Footer | `f-main` 537 / 1207px | 1 column; link columns 3 | 1 column; link columns 2 |

---

## 4. Interaction inventory

| Section | Trigger | Observed behaviour | Measured timing / easing | Likely implementation | Verification status |
|---|---|---|---|---|---|
| Global | Page load, first visit per session | Full-screen ink preloader: the logo mark paths rise in, the wordmark "types" open letter by letter, then the panel wipes up off the screen (`clip-path: inset(0 0 100% 0)`) and the hero starts. Skipped on later visits (`sessionStorage nx-intro`). | Mark .3s `expo.out` stagger .05; word width .45s `power2.inOut`; letters stagger over .45s; wipe .8s `power3.inOut`; failsafe removal at 2.6s. Observed: loader at 0–800ms, gone by 1.5s. | GSAP timeline | Observed (load-1440-t*.png) |
| Hero | Preloader end | Photo settles from scale 1.14 to 1; H1 words rise 60% with blur 8px → 0; lead, buttons and meta rise 24px. | Photo 2.8s `expo.out` (scale 1.0246 at 1.7s, 1.0028 at 2.6s); words 1.2s stagger .05 delay .15; `.hero-in` 1.1s stagger .08 delay .4 | GSAP `fromTo` | Observed |
| Global | Wheel / touch scroll | Smooth inertial scroll; one wheel tick eases over about 1.5–1.8s. | Lenis lerp .075, wheel ×0.9, touch ×1.2 | Lenis + ScrollTrigger.update | Observed |
| Header | Scroll past 40px (back above 80px resets) | Transparent full-width bar morphs into a floating 1180px pill with a shadow; the logo spins once; scroll % appears. No hide or show on direction change. | width/top .6s `--ease`; bg .4s; logo 360° .9s `power3.inOut` | Class toggle + CSS transitions | Observed (width samples 1408 → 1180) |
| Header | Section under the bar changes | Pill inverts: white on dark sections, ink on light sections. | Checked at most every 90ms; bg .4s | `elementsFromPoint` + `data-tone` | Observed |
| Header | Scroll | Percentage counter updates (0–100%). | Every frame (rAF) | JS | Observed |
| Header | Nav link hover | Text from 82% to 100%, translucent pill background. | .25s | CSS | Observed |
| Header | "Services" hover (mouse) or click | Mega panel drops below the bar (`top: 100%+10px`, full pill width 1180, r26, padding 36px, 3 columns of icon items + footer row with two buttons); the bar turns into the pill; the chevron rotates 180°. Items fade up with a stagger. Closes 280ms after the pointer leaves nav + panel, 160ms after hovering another link; Esc and outside click close it. | Panel: opacity .35s, `translateY(-10px) scale(.985)` → none .5s `--ease`; items `translateY(10px)` → 0, delay 80ms + 40ms × index | CSS classes + JS | Observed (opacity .93 at 150ms, done by 850ms) |
| Mega item | Hover | Row background tint; icon tile turns blue/white, rotates -8° and scales 1.05; arrow nudges (3px, -3px). | .3–.5s `--ease` | CSS | Observed (screenshot) |
| Mobile menu (≤1023px) | "Menu" button tap | Same drop panel (r26) with large 24–31px links (diamond bullets that turn orange and rotate on hover/current, mono counts on the right), a contact line and two buttons. The label switches to "Close" and the bars turn into an X. Closes on tap, Esc, outside tap or link tap. **No scroll lock** (the page scrolled 351px with the menu open). | Same as mega: opacity .35s, transform .5s; links stagger 40ms | CSS + JS | Observed at 768 and 390 |
| Buttons | Hover | Label **rolls**: the text slides up -110% and a duplicate slides in from below; the arrow nudges (2px, -2px); the button lifts -2px; blue gets lighter. Press: scale .98. | .55s / .45s / .5s `--ease` | Duplicated span + CSS transforms | Observed (roll at -16px after 120ms, settled by 720ms) |
| Buttons | Pointer move anywhere | **Cursor-leaning shadow**: the shadow offset moves up to 14px sideways and 10–20px down, depending on where the pointer is. | Per rAF; shadow transition .45s | CSS vars `--sx/--sy` set by JS | Observed (shadow x -3px while hovering) |
| Hero + CTA buttons | Pointer over the button | **Magnetic**: the button follows the cursor (18% x, 25% y) and snaps back with an elastic ease on leave. Overrides the -2px lift. | Follow .4s `power3.out`; release .8s `elastic.out(1,.4)` | GSAP | Partially observed (transform active; snap-back read from source) |
| "Book a call" avatar button | Hover | A "+" and a second avatar circle grow in next to the first avatar. | .5s `--ease`, opacity .35s | CSS max-width | Observed (screenshot) |
| Text links | Hover | Orange underline retracts to the right; label rolls. | .55s | CSS | From source; roll observed on buttons |
| Trust strip | Continuous | Logo marquee scrolls left, with masked edges. | 40s/loop, about 97.5 px/s; no pause on hover | CSS `@keyframes mq` translate -50% on a duplicated list | Observed (97.5px in 1s) |
| Trust strip | Continuous + scroll | Star glyph rotates about .72°/s, plus .075° per px scrolled. | gsap.ticker | JS | Observed (inline rotate) |
| Headings (all `.split`) | Viewport entry (top hits 88%) | **Per-word masked rise**: each word in an `overflow:hidden` span slides from yPercent 110 to 0. Once only, no reverse. In page heroes it runs on load. | 1.1s `expo.out`, stagger .035s. Sampled every 150ms: first word 75 → 29 → 11 → 4 → 2 → 0px | GSAP + ScrollTrigger `once` | Observed |
| Blocks (`[data-rv]`: tags, paragraphs, grids, footer) | Viewport entry (top at 92%) | Fade up from y 40px, opacity 0 → 1. Once. | 1.1s `expo.out` | GSAP + ScrollTrigger `once` | Observed (opacity 0 / y 40 before; 1 / 0 after) |
| By the numbers | Viewport entry (85%) | Odometer: each digit column spins through 0–9 and eases onto its digit, with a blur pulse; the right-hand column lands last. The suffix "+" rises with a blur. The dashed rule draws left to right; titles and text fade up. Blocks are staggered .12s. Each column's width animates to fit its final digit. | Column duration 2.4s + .5s × index `expo.inOut`; blur 0 → 3px → 0; suffix at 1.8s, 1s; rule 1.4s from .2s; text 1s from .6s, stagger .08 | GSAP timeline | Observed (mid-spin at 300ms, final by 1.2–2.5s) |
| Services | Scroll (row crosses 55% of viewport) or hover | Active row: the name goes grey → white and **slides right** as a 52–84px orange arrow grows in; the index turns orange. The sticky preview cross-fades: info rises 22px, the image **un-clips** from `inset(12%)` to `inset(0)`. Hover wins over scroll. | Name colour .5s; arrow width .7s; info opacity .45s, transform .7s; clip-path .8s `--ease` | ScrollTrigger `onToggle` + class `.on` | Observed (active row index 1 → 3 → 5 as scroll increased; clip 12% → 4.2% at 150ms) |
| Gallery | Viewport entry (92%) | Cards fly in from the right (`x: 55vw + i×40px`, opacity 0), then the row **drifts left forever**. Drift **pauses on card hover** and **speeds up with scroll velocity** (up to ×5). | Entry 1.6s `expo.out` stagger .07; drift 55s per -50% (about 73 px/s); time-scale lerp .08 | GSAP tween + ticker | Observed (73 px/s idle, 0.1 px/s while hovering) |
| Gallery / work cards | Mouse over the image | System cursor hidden (`cursor: none`); a **glass "View case" pill** (58px high, blurred translucent background, blue 46px arrow orb) follows the pointer with lag and pops in. Image scales 1.04–1.05; the gallery caption bar slides up. Touch devices keep static labels instead. | Follow .55s `power3.out` (`quickTo`); in .5s `back.out(1.6)` from scale .4; out .3s; image 1.1s `--ease` | GSAP + CSS | Observed (pill opacity 1, "View case", 165×58; image scale 1.04) |
| Selected work | Scroll | Section **pins** under the nav (top = nav height + 36 = 100px) and the 4-card row scrolls **horizontally**, 1:1 with vertical scroll (scrub 1), then releases. Off at ≤760px (vertical stack). | Pin distance = row width - viewport (2,298px at 1440); scrub smoothing 1s | ScrollTrigger pin + scrub | Observed (x 0 → -2298 while pinned at top 100) |
| Industries | Hover / focus-within | Ink background **wipes up** from the bottom inside the card; text turns white/grey; the icon tile tilts -8° and scales 1.06; the card is meant to lift 6px. | clip-path 1s `cubic-bezier(.76,0,.24,1)`; colours .5–.7s, delay 80ms; lift .9s | CSS | Partially observed: the wipe was observed. The lift is defined in CSS but measured 0 because the GSAP reveal leaves an inline transform. |
| Pricing | Toggle click | The knob slides to the selected segment; cards are re-rendered from data and re-enter (y 24px, opacity .3 → 1). | Knob .5s `--ease`; cards .7s `expo.out` stagger .06 (opacity .39 → .99 within 400ms) | JS + GSAP | Observed |
| Pricing card | Hover | Shadow deepens; a -6px lift is defined. | .7s / .5s | CSS | Partially observed: the shadow changed; the lift measured 0 (inline GSAP transform) |
| FAQ | Click a question | Accordion, one open at a time: the +/− button turns ink (icons cross-rotate 90°), the question pill turns ink/white, the answer grows open (`grid-template-rows`), and the chat bubble scales up from .98 and rises 16px. The previous answer closes at the same time. | Height .6s `--ease` (140 → 68 → 23 → 8 → 0px per 100ms closing; 0 → 73 → 118 → 133 → 140 opening); bubble .6s, opacity .4s, delay .12s | CSS grid-rows + class toggle | Observed |
| Testimonials | Hover | None. | n/a | n/a | Observed (no change) |
| Journal cards | Hover | -4px lift and mock rise 8px are defined in CSS. | .6s / .9s | CSS | Partially observed: the lift measured 0 (inline GSAP transform) |
| CTA | Scroll through a 230svh track | Panel sticks (top 8px); 8 screenshots start small behind the heading and **burst outward** past the edges while scaling up (the mask keeps the centre clear for the text). The background photo slowly zooms (20s alternate). | Scrubbed (scrub 1): first 62% `power1.inOut` to full spread, then 38% `power2.in` out to 1.9× and scale ×1.35. Sample card: scale .58 → .74 → 1.02 → 1.07 → 1.42 across 0/25/50/75/100% | ScrollTrigger timeline | Observed (int-cta-burst-*.png) |
| Footer | Hover | Column links draw a 1px underline left → right; the book-button icon circle rotates -12°; the AI icons fill ink and lift 3px; the proof card lifts 2px. | .5s `--ease` | CSS | Observed (icon rotate -12°); underline from source |
| Footer | Viewport entry | Footer blocks fade up (y 40). | 1.1s `expo.out` | GSAP | Observed via the same reveal |
| Custom cursor | n/a | **No global custom cursor.** The system cursor is hidden only over work and gallery images, where the "View case" pill replaces it. | | | Observed |
| Page transition | Internal link click | **No transition overlay.** Next.js client-side navigation: the old page stays about 100–300ms, then the new page shows at scroll 0 with its heading word-reveal and block reveals. The preloader does not run again. Clicking a link to the current page smooth-scrolls to the top (Lenis 1.2s). | Reveal 1.1s `expo.out` | Next router + `NX.route()` rebuilds GSAP | Observed (window marker kept; at 400ms the new page was shown) |
| Video thumbnails | Near viewport / in viewport | Videos load about one screen early (rootMargin 900px) and play only while visible; they fade in over .6s when playing. | | IntersectionObserver | From source; not checked visually |
| Studio page method rail | Scroll | A blue gradient rail fills left → right; each of 4 cards lights up (border blue) as the fill reaches it, and its icon animation starts. | Scrub 1; card styles .6s | ScrollTrigger | From source; screenshot only |
| Contact page | Continuous | A giant outlined word marquee (`ctMq` 46s) behind a glass form card; a star spins (14s). | 46s linear | CSS keyframes | Partially observed (screenshot) |
| Reduced motion | OS setting | All of the above is off or instant; counters show final values. | | CSS + JS guards | From source; not emulated |

**Not observable or not tested:** touch-drag behaviour on real devices; Lenis feel on a trackpad (only wheel events were simulated); the magnetic snap-back curve (read from source); video playback (headless); the reduced-motion path (read from source, not emulated).

---

## 5. Inner pages at 1440

Every inner page uses the same skeleton: **inset rounded hero panel** (8px margin, r24) → content sections (`.sec`, 129.6px padding, white / soft / dark panels alternating) → **the same sticky CTA burst block** → **the same footer**. Headings always use the per-word masked reveal; blocks use the fade-up.

| Page | URL | Hero pattern | Sections and recurring components |
|---|---|---|---|
| Work index | `/work/` | `.phero` light: `#f4f4f4` panel, padding 210/40/72, a 96px H1 on the left (3 lines), a muted paragraph + dark button on the right (split row, bottom-aligned) | Country marquee strip (flags + names) → **filter tabs** (chips with mono counts; switching re-animates cards y30 .7s `expo.out` stagger .05) → **2-column work grid** (`gap clamp(40px,4vw,64px) 20px`), cards 4:3 r20 with a top-left chip, title + mono category, muted subline → CTA → footer. Height 12,385px. |
| Case study | `/work/atrium-executive-dashboard/` | `.phero` light, 2 columns (`1fr .8fr`): breadcrumb tag, H1 at h2 size (63px), lead, mono meta row (label + bold value pairs) │ 4:3 white screenshot card r18 | Fact cards (3-up, `#f4f4f4` r18) + **case rows** (2-column rows divided by hairlines: heading │ muted text + blue-check list) → **big-shot** (16:9 inset panel r24 with a floating UI) → 4-up numbered feature cards (orange mono numbers) → dark "look and feel" panel with palette chips + 2 zoom crops (4:5) → soft note card with a CTA → "Other projects" 2-column grid → CTA → footer |
| Services overview | `/services/` | `.phero` light, H1 96px (4 lines) left, paragraph + blue button right | **Service blocks**: `#f4f4f4` r22 cards, 2 columns (text │ 4:3 white image with a floating mock): orange mono number, h3 title, muted text, mono chips, a 2-column deliverables list with blue checks above a hairline, a dark "Explore" button → industries grid (as on the homepage) → dark panel with **4 step cards** (`#1a1a1c` r18, min-height 280) → chat FAQ → CTA → footer |
| Service detail | `/services/ai-product-design/` | `.phero` light with a breadcrumb tag, H1 at 63px, lead, blue + light buttons, then a **4-up fact strip** (white r16 cards: mono label + 26px value) | Big-shot → "what we design" 3-up soft cards (r20, icon tile, hover -4px) → dark "why us" 4-up → process steps (sticky left column, steps right) → soft panel with a work grid → FAQ → "other services" list → CTA → footer |
| Studio | `/studio/` | **Dark centred hero** (`.phero.dark`, min-height min(720px,90svh)): tag, 96px centred H1 with an **inline image pill** set inside the sentence (1.7em × .9em, r .24em), a blue radial glow at the bottom right, mono meta at the bottom corners | Story (2 columns, large 26px paragraph text) → numbers (as on the homepage) → big centred statement line with an inline image → dark **method** panel (progress rail + 4 cards with animated icon stages) → team grid (`1.2fr + 4 × 1fr`, the first card ink "total", big 64px numbers) → founder block (image 4:4.4 + `details` accordion with orange chevrons) → CTA → footer |
| Pricing | `/pricing/` | `.phero` light that **contains the pricing cards** (toggle + 3 cards inside the hero panel) | **Comparison table** (white r20 with a 1px ring; mono uppercase header; highlighted "us" column in `#eaf1fe` with blue checks; on mobile each row becomes a card) → pricing FAQ → CTA → footer |
| Contact | `/contact/` | **Full-height dark panel** (`.ct2`): background photo at 55% opacity, a giant uppercase word marquee behind, a mono uppercase intro, a **glassmorphism form card** (max 600px, r26, `backdrop-filter: blur(16px)`, pill inputs, multi-select chips, a full-width white submit) | Alternative contact links, a mono footer row with round social buttons → "before you get in touch" FAQ → footer (**no CTA block** on this page) |

---

## 6. Patterns worth carrying over (summary)

1. Inset rounded panels (8px page margin, r24) that alternate white / `#f4f4f4` / `#0e0e0e`, so sections read as stacked cards.
2. One font family at weight 500 with tight negative tracking for display text; mono uppercase 12px for every label; an orange square dot as the only warm accent.
3. No max-width container: full-width gutters `clamp(20px, 3.4vw, 48px)`; the split-row header (heading left, 440px paragraph + link right) on almost every section.
4. Flat cards (fill only, no borders or shadows) with 10px gaps, so grids read as bento tiles.
5. Motion vocabulary: masked word rise for headings, a 40px fade-up for blocks, one strong ease-out curve, label roll on buttons, and three "signature" scroll pieces (pinned horizontal work, sticky active-row services, CTA burst).

---

## Appendix A: screenshot paths

All files are in `/private/tmp/claude-501/s/196679956137/scratchpad/ref/`. This is a session scratchpad and may be cleared; copy the files you want to keep.

**Homepage scroll at 1440×900, every 900px:**
`home-1440-y00000.png` (hero), `home-1440-y00900.png`, `home-1440-y01800.png` (numbers), `home-1440-y02700.png` (services), `home-1440-y03600.png`, `home-1440-y04500.png` (industries / work header), `home-1440-y05400.png`, `home-1440-y06300.png`, `home-1440-y07200.png` (work row), `home-1440-y08100.png` (pricing), `home-1440-y09000.png`, `home-1440-y09900.png` (FAQ), `home-1440-y10800.png` (testimonials), `home-1440-y11700.png` (journal), `home-1440-y12600.png`, `home-1440-y13500.png` (CTA), `home-1440-y14400.png`, `home-1440-y15300.png` (footer)

**Load sequence:** `load-1440-t0000.png`, `load-1440-t0300.png`, `load-1440-t0800.png`, `load-1440-t1500.png`, `load-1440-t2400.png`, `load-1440-t3500.png`

**Interactions at 1440:**
- Nav: `int-nav-scrolled-1440.png`, `int-nav-pill-1440.png`, `int-nav-pill-light-1440.png`
- Services mega menu: `int-services-mega-1440.png`, `int-services-mega-hover-1440.png`
- Buttons: `int-btn-rest-1440.png`, `int-btn-hover-1440.png`, `int-btncall-hover-1440.png`
- Numbers: `int-numbers-t300-1440.png`, `int-numbers-t1200-1440.png`, `int-numbers-t2500-1440.png`, `int-numbers-t4500-1440.png`
- Services section: `int-services-scroll-1440.png`, `int-services-hover-1440.png`
- Cards and work: `int-industry-hover-1440.png`, `int-gallery-hover-1440.png`, `int-work-pin-0-1440.png`, `int-work-pin-1200-1440.png`, `int-work-pin-2400-1440.png`, `int-work-hover-1440.png`
- Pricing: `int-pricing-monthly-1440.png`, `int-pricing-fixed-1440.png`
- FAQ: `int-faq-default-1440.png`, `int-faq-open3-1440.png`
- Journal: `int-posts-hover-1440.png`
- CTA burst: `int-cta-burst-0-1440.png`, `int-cta-burst-25-1440.png`, `int-cta-burst-50-1440.png`, `int-cta-burst-75-1440.png`, `int-cta-burst-100-1440.png`
- Footer: `int-footer-1440.png`, `int-footer-hover-1440.png`
- Page transition: `int-transition-work-t100-1440.png`, `int-transition-work-t400-1440.png`, `int-transition-work-t900-1440.png`

**Viewports** (`vp-<width>-<area>.png` for widths 1920, 768 and 390):
- Areas: `hero`, `services`, `services2`, `work`, `work2`, `pricing`, `pricing2`, `faq`, `footer`, `footer2`
- Mobile menu: `vp-768-menu-open.png`, `vp-390-menu-open.png`

**Inner pages at 1440** (`page-<slug>-1440-yNNNNN.png`, every 1800px):
- Slugs: `work`, `work_atrium-executive-dashboard`, `services`, `services_ai-product-design`, `studio`, `pricing`, `contact`

**Contact sheets** (overview montages, one level up in the scratchpad): `sheet-a.png`, `sheet-b.png`, `sheet-c.png`, `sheet-390.png`, `sheet-768.png`, `sheet-pages.png`

## Appendix B: source files read

- Stylesheet: `https://nexuxlab.com/_next/static/chunks/08o7fo3dua7qd.css` (tokens in `:root`, all component rules, breakpoints at 1240 / 1023 / 760px)
- Behaviour script: `https://nexuxlab.com/js/site.js?v=72cfe5eee3` (Lenis config, GSAP timelines, nav logic)
- Local copies for this session: `/private/tmp/claude-501/s/196679956137/scratchpad/dl/`
