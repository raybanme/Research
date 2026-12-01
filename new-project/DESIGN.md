# DESIGN.md
### Design research + system for the AI QA engineer landing page

**Status:** v1.0 · **Research date:** 1 Dec 2026 · **Captured at:** 1440 × 900
**Scope:** Every marketing page, doc page, and state in the product site should follow this document.

> These are live competitor sites captured for internal design reference only. Do not copy their copy, logos, illustrations, or layouts 1:1. Extract the underlying decisions: hierarchy, type scale, color discipline, spacing rhythm, and proof strategy.

---

## 0. The short version

The category has converged on a look: dark navy or near-black, one neon accent (lime, teal, or electric blue), a giant sans-serif headline, and a product screenshot floating in a glow.

That look is credible, but it is now table stakes. We should not out-neon everyone. Our opportunity is to look like **evidence**, not advertising:

- **Warm paper + near-black ink** instead of another dark gradient.
- **An editorial serif for the big claim**, grotesque sans for the interface, mono for evidence labels.
- **One hot accent — vermilion** — used like a red pen, not like a glow.
- **The product run itself as the hero image**: steps, passes, a caught bug, a generated regression test.
- **Hairline rules and a measured grid**, so the page feels like a lab notebook that happens to be beautiful.

Working design thesis:

> **“Proof, not promises.”**
> Calm, editorial, forensic. The page should feel like the output of a very careful QA engineer: precise, unhurried, and impossible to argue with.

---

## 1. How this research was made

- 10 real companies in AI QA / autonomous testing / software quality.
- Each page loaded in headless Chromium at **1440 × 900**, animations reduced, cookie banners dismissed where possible.
- Hero screenshots and full-page screenshots saved in [`research/screenshots/`](research/screenshots/).
- Computed styles extracted for headline, body, CTAs, header, and section padding; raw data in [`research/design-metrics.json`](research/design-metrics.json).
- Colors below are sampled from the rendered page, so they reflect what a visitor actually sees.
- Sites change constantly. Treat this as a snapshot, not a permanent truth.

---

## 2. The ten references at a glance

| # | Site | Archetype | Signature move | Accent |
|---|---|---|---|---|
| 1 | [QA Wolf](https://www.qawolf.com) | Monochrome confidence | One saturated blue, huge type, pixel-wolf texture | `#3B3BEF` |
| 2 | [Momentic](https://momentic.ai) | Editorial grid | Split hero, hairline quadrants, human video, mono labels | `#87F700` |
| 3 | [mabl](https://www.mabl.com) | Calm enterprise | Centered claim, dark product window, soft gradient | lavender/peach |
| 4 | [TestSprite](https://www.testsprite.com) | Editorial-technical | Serif headline + dense live-run console | forest/cream |
| 5 | [Checksum](https://www.checksum.ai) | Dark developer | Navy void, radial glow, “testing buddy” voice | `#00D1FF` |
| 6 | [QA.tech](https://qa.tech) | Centered product | Dot grid, lime highlighter, pill demo tabs | `#EAFF81` |
| 7 | [Reflect](https://reflect.run) | Enterprise dark | Two-tone headline, isometric pattern | `#F26B21` |
| 8 | [Functionize](https://www.functionize.com) | AI laboratory | Black stage, prompt field, 3D chrome type | `#B6FF00` |
| 9 | [Applitools](https://applitools.com) | Enterprise clarity | Centered stack, capability check row | `#DB0062` |
| 10 | [TestSigma](https://testsigma.com) | Technical stage | Near-black canvas, teal highlights, grid ticks | `#14B8A6` |

**Split:** 6 light, 4 dark · 5 centered, 5 asymmetric · 9 use exactly one accent · 8 show product UI in the first viewport · 9 show a logo strip before the fold.

---

## 3. The ten, in detail

### 1. QA Wolf — one color, total confidence

![QA Wolf hero](research/screenshots/qawolf-hero.png)

**URL:** https://www.qawolf.com
**Why it works:** It commits. The entire first screen is a single electric blue, and the confidence of that choice does more than any gradient could.

**Layout.** A 72 px sticky nav over the same blue. The hero is asymmetric: a 684 px headline block on the left, a giant faded pixel-wolf on the right. Below the fold line, a live ticker of customer results and a logo strip. Container maxes at 1400 px with 48 px side padding.

**Type.** `GT Flexa` at 80/80 px, weight 500, tracking −2.8 px for the H1. Body is `Inter` 20/32. Buttons are 16 px medium. The headline is big but not shouty: medium weight, tight leading, no uppercase. Tiny 12 px labels create the contrast.

**Color.** Blue `#3B3BEF` everywhere; pure white type; ink `#151B26`; muted `#667080`. No second accent. The pixel wolf is built from lighter blue pixels, so the texture reads as part of the brand, not decoration.

**Spacing.** H1 at y=260, subhead at 364 (24 px gap), CTAs at 492 (32 px gap), ticker near 840. The rhythm is generous but not airy; the huge type supplies the drama. Nav 72 px, CTA 48 px, radius 8 px.

**Steal this.** A single-color hero with one tonal illustration. Pick a color and let it own the entire viewport.

---

### 2. Momentic — the editorial grid

![Momentic hero](research/screenshots/momentic-hero.png)

**URL:** https://momentic.ai
**Why it works:** It treats a developer tool like a design magazine. Hairline rules, small mono caps, and a human video make it feel considered rather than generated.

**Layout.** Black 40 px announcement bar, 65 px nav, then a split hero. Left: 56 px headline and copy. Right: a vertical 191 × 605 px video of a real person, surrounded by a 3 × 2 logo grid. A 1 px rule divides the quadrants and continues across the page. Below: a strip of live counters in small mono boxes.

**Type.** `BDO Grotesk` at 56/60.5 px, weight 500, tracking −2.24 px. The second line (“before they ship.”) is gray, which creates emphasis without another color. Body 20/24 at 656 px. The buttons switch to a mono face, uppercase, 16 px — a nice signal that this is a tool for engineers.

**Color.** Warm off-white `#F5F3F2`, ink `#1C1C1C`, gray `#737373`, and a single acid lime `#87F700`. The lime appears only on the primary CTA and tiny status marks. That restraint is why it pops.

**Spacing.** H1 at y=220, subhead at 437, CTAs at 541. The hero block is only 365 px tall, then the logo grid takes over. Everything sits on a 1 px grid; section padding is intentionally uneven (0, 110, 395, 606) so the page feels composed rather than templated.

**Steal this.** Hairline rules as structure. A human face next to a technical claim. Mono only for metadata and buttons, never for body copy.

---

### 3. mabl — calm enterprise

![mabl hero](research/screenshots/mabl-hero.png)

**URL:** https://www.mabl.com
**Why it works:** It makes agentic testing feel safe enough for a CIO. The page is almost empty, and the one dark object — the product window — gets all the attention.

**Layout.** 68 px sticky white nav. Centered hero: 64.7 px headline, two-line subhead, one dark CTA, then a large dark browser window with a chat log on the left and an insurance app on the right. Soft peach and lavender gradient blobs sit behind the window, cropped by the section edges.

**Type.** `Panton` at 64.7/74.4 px, weight 400, tracking −1.29 px. The light weight at that size reads as confident, not loud. Body `Open Sans` 20 px, muted `#444E61`. Buttons 12.8 px semibold, uppercase.

**Color.** White `#FFFFFF`, ink `#161616`, slate `#444E61`, black CTA `#181616`. The gradient is the only chromatic moment — warm peach into cool lavender, very low saturation. The product UI is near-black `#20262D`, which gives the page a center of gravity.

**Spacing.** Only 45 px top/bottom padding on the hero section, but the hero is 879 px tall; the product window starts around y=430 and gets ~90 px of breathing room above. Buttons are 48–56 px tall with 6–8 px radius. Section rhythm alternates 0 and 75 px, with one very tall product section.

**Steal this.** One dark product surface on a nearly empty light page. If the product is complex, the page around it should be quiet.

---

### 4. TestSprite — editorial proof

![TestSprite hero](research/screenshots/testsprite-hero.png)

**URL:** https://www.testsprite.com
**Why it works:** The serif headline says “point of view”; the console underneath says “we actually run this.” That tension is exactly right for an AI QA product.

**Layout.** 73 px nav, 80 px hero top padding. Asymmetric two-column hero: serif headline on the left (about 55% width), body copy and CTAs on the right. Below, a full-width live-run demo with tab pills (“Live run / Agent / CLI”), a dark sidebar, and a running test list over a blurred forest image. It feels like a real workspace, not a marketing mock.

**Type.** `Newsreader` at 71.7/76 px, weight 400, tracking −1.08 px. It is the only serif display in the set, and it immediately separates the brand. Body `Geist` 20/27. Buttons `Geist` 16/20 medium. Small labels 14 px.

**Color.** Cream `#FBFBF9`, ink `#151916`, forest green-black `#0C130E`, off-white text `#F5F5F4`. The product UI uses near-black green, white cards, and semantic green/red status accents. The forest photo is desaturated enough to read as texture.

**Spacing.** Hero section 80 px top, 1184 px tall. Section padding jumps to 112 px, then 160 px for major chapters — a deliberate, editorial rhythm. CTA 48 px tall, 4 px radius. The sharp corners make the product feel precise.

**Steal this.** Serif for the claim, sans for the interface. Put the real console in the hero, not a glossy abstraction.

---

### 5. Checksum — the dark developer stage

![Checksum hero](research/screenshots/checksum-hero.png)

**URL:** https://www.checksum.ai
**Why it works:** It speaks to developers in their language (“Your coding agent needs a testing buddy”) and uses a glow to imply intelligence without showing a robot.

**Layout.** A compact 46 px nav, then a left-aligned hero. Eyebrow, 60 px headline, short body, Product Hunt badge, two pill CTAs, and a large radial gradient with a wireframe cube on the right. The logo strip sits at the bottom of the first viewport.

**Type.** `Google Sans` 60/60 px, weight 500, tracking −1.2 px. Body 16/25.6. Eyebrow 16 px bold uppercase in cyan. The scale is smaller than the light sites; the darkness makes it feel bigger.

**Color.** Navy `#0B0B26`, white at 95%, cyan `#00D1FF`, and a blue-violet gradient (`#1D4ED8` → `#7C3AED`) behind the cube. The primary CTA is a lighter indigo pill. It is the most “AI” palette in the set, and it works for a developer-first audience.

**Spacing.** Hero section 80 px top/bottom, 942 px tall. Headline starts at y=194. CTAs are 48 px tall with fully rounded ends. Section padding is a consistent 80 px — tighter than the editorial sites, which suits a product that lives in a terminal.

**Steal this.** A restrained radial glow can suggest intelligence. Pair it with blunt, human copy so it doesn’t become sci-fi.

---

### 6. QA.tech — the highlighter

![QA.tech hero](research/screenshots/qa-tech-hero.png)

**URL:** https://qa.tech
**Why it works:** One lime highlighter stroke turns a plain centered hero into a memorable statement. The dot grid adds texture without noise.

**Layout.** 65 px sticky translucent nav. Centered hero: a “Backed by Vercel Ventures” pill, a 52 px two-line headline with the second line highlighted in lime, a 960 px subhead, two CTAs, then a browser demo with four pill tabs (the active one is lime). Logos fade in over a soft gradient at the bottom.

**Type.** `Geist` at 52/54.6 px, weight 450, tracking −1.82 px. The 450 weight is unusual and gives the headline a gentle, modern feel. Body 18/32 — unusually airy, which makes the page feel calm. Buttons 16 px semibold.

**Color.** White `#FFFFFF` / `#FAFAFA`, ink `#171717`, muted `#55554F`, lime `#EAFF81`, hairline `#E5E5E0`. The lime is used exactly twice: highlight and active tab. That is the whole system.

**Spacing.** Hero top padding 24 px after the announcement, then 64 px section padding. H1 at y=207, subhead at 340, CTAs at 428, demo at ~550. CTA 50 px tall, 6 px radius. Dot grid at roughly 16 px intervals, very low contrast.

**Steal this.** A single highlighter stroke is cheaper and more distinctive than another gradient. Use it on the one phrase that carries the promise.

---

### 7. Reflect — two-tone authority

![Reflect hero](research/screenshots/reflect-hero.png)

**URL:** https://reflect.run
**Why it works:** The headline changes color mid-sentence. “AI Test Automation” is orange, “for Web and Mobile Apps” is white. That one move creates hierarchy without changing size or weight.

**Layout.** A 160 px fixed header stack (announcement bar + SmartBear brand bar + nav). Centered hero over a deep navy field with an isometric cube pattern on the left edge. Headline, one-line subhead, blue CTA, “TRUSTED BY” label, six logos, then a browser window rising from the bottom.

**Type.** `DM Sans` at 64/72 px, weight 700. The bold weight is heavier than most of the set, which suits the enterprise buyer. Subhead 20/30. Section labels are 18 px semibold with 0.9 px tracking, uppercase.

**Color.** Navy `#000738`, white, orange `#F26B21`, blue `#1874FE`. The orange and blue are complementary, but the orange is confined to the headline; the blue is reserved for actions. The cube pattern uses two navies, so it adds depth without adding a color.

**Spacing.** 120 px section padding. H1 at y=267, subhead at 347, CTA at 495. CTA 50 px tall, 4 px radius. The fixed 160 px header is too tall; it eats the first viewport. We should take the two-tone idea, not the header height.

**Steal this.** Color a key phrase inside the headline. It reads faster than a subhead and costs nothing.

---

### 8. Functionize — the AI laboratory

![Functionize hero](research/screenshots/functionize-hero.png)

**URL:** https://www.functionize.com
**Why it works:** It is the only page that feels like an experience. The prompt field invites you to type; the 3D chrome wordmark gives the brand a physical object.

**Layout.** A 48 px transparent nav. Centered eyebrow, 68 px headline, then a large dark input field (“Describe how your app should work…”), then a giant 3D “Studio” wordmark emerging from a green-lit grid floor. It is a stage set, not a page.

**Type.** `Space Grotesk` at 68/68 px, weight 700, tracking −2.03 px. Eyebrow 15 px uppercase with 0.75 px tracking. Body `Rubik` 15 px. The grotesque has enough character to carry the sci-fi setting.

**Color.** Pure black `#000000`, off-white `#F0F5F3`, neon lime `#B6FF00`, and a green glow that fades into the grid. A red-orange `#FF3300` appears only in the accessibility skip link. The palette is essentially two colors plus light.

**Spacing.** 90 px section padding. H1 at y=191. The input is ~250 px wide? No — nearly 850 px wide, 100 px tall, with a soft outer glow. The 3D type occupies the bottom third. The composition is deliberately dense; whitespace is replaced by atmosphere.

**Steal this.** One interactive element in the hero (a prompt, a URL field, a “paste your staging URL” input) is worth ten static screenshots. But keep the rest of the page quiet so it lands.

---

### 9. Applitools — enterprise clarity

![Applitools hero](research/screenshots/applitools-hero.png)

**URL:** https://applitools.com
**Why it works:** It answers the buyer’s real question — “what does it actually check?” — in a single row of checkmarks, before the fold.

**Layout.** A tall 119 px fixed header (announcement + nav). Centered hero: mint announcement bar, teal eyebrow, 62 px two-line headline, 827 px body, two magenta CTAs, then a row of eight capability checks with teal icons. A dark navy logo band closes the first viewport.

**Type.** `Plus Jakarta Sans` at 62/74.4 px, weight 600, tracking −1.86 px. Body 20/30. Eyebrow 14 px bold uppercase with wide tracking. Buttons 16 px bold with 0.8 px tracking — slightly editorial, slightly enterprise.

**Color.** White `#FFFFFF`, ink `#272A2B`, magenta `#DB0062`, mint `#E6F8F3`, teal `#1A847B`, navy band `#16233D`. Magenta is the only action color; teal is only for verification/checkmarks. That semantic split is smart.

**Spacing.** H1 at y=236, body at 409, CTAs at 535, checks at 630. CTA 46 px tall, 10 px radius. The page is dense but orderly; 100 px gaps between hero elements keep it from feeling cramped.

**Steal this.** A compact capability check row under the CTA. It answers “does it do X?” without a feature-grid section.

---

### 10. TestSigma — the technical stage

![TestSigma hero](research/screenshots/testsigma-hero.png)

**URL:** https://testsigma.com
**Why it works:** It looks like a control room. The near-black canvas, edge ticks, and teal highlights say “engineered” before you read a word.

**Layout.** 80 px nav. Centered hero with 180 px top padding: teal mono eyebrow, 60 px headline with teal phrases, 780 px subhead, one teal CTA, then a bordered logo panel. Thin teal tick marks sit at the page edges like a measurement grid.

**Type.** `Inter` at 60/64 px, weight 700, tracking −1 px. Subhead 16/24 — small and factual. Eyebrow 12 px uppercase. The type is utilitarian; the atmosphere does the branding.

**Color.** Near-black `#0A0A0F`, white, gray `#9CA3AF`, teal `#14B8A6`. The teal appears in the eyebrow, two headline phrases, the CTA, and the grid ticks. It is consistent but not overwhelming because the background is so dark.

**Spacing.** Hero 180 px top / 90 px bottom, then 90 px section padding. CTA ~52 px tall. The logo panel uses 1 px borders and generous internal padding, which makes the proof feel curated.

**Steal this.** Edge ticks and a measured grid create “instrument” credibility. Use them at low contrast so they read as texture, not decoration.

---

## 4. What the best ones have in common

### Layout
- **One idea per viewport.** Every hero makes a single claim and shows a single proof object.
- **The product is the hero image.** 8/10 show real UI, a run, or a console above the fold. Abstract AI art is absent.
- **Two hero structures dominate:** centered (mabl, QA.tech, Reflect, Functionize, Applitools, TestSigma) and asymmetric 55/45 (QA Wolf, Momentic, TestSprite, Checksum).
- **Proof before the fold:** logo strip, live metric, or customer quote. 9/10 have one.
- **Max width 1200–1400 px.** Side padding 24–64 px. Nothing is truly edge-to-edge except color fields.

### Type
- **Hero range 52–80 px**, cluster at 56–68 px. Line-height 0.95–1.2. Tracking −1 to −4 px.
- **One display face + one UI face.** Only TestSprite uses a serif, and it stands out immediately.
- **Body 16–20 px**, line-height 1.5–1.8. Body copy is never wider than ~70 characters.
- **Mono is used for metadata**, eyebrows, counters, and sometimes buttons. Never for paragraphs.
- **Weights are restrained.** 400–600 for display; 700 only for short, bold statements.

### Color
- **9/10 use exactly one accent.** The accent covers < 10% of the viewport.
- **Light pages use warm off-white**, not pure white: `#F5F3F2`, `#FBFBF9`, `#FAFAFA`.
- **Dark pages use near-black with a blue cast**: `#0B0B26`, `#000738`, `#0A0A0F`.
- **Semantic color is separate from brand color.** Green/red only for pass/fail; never for marketing emphasis.
- **Gradients are background atmosphere**, never text. They are low-saturation and cropped by the section.

### Spacing
- **Section padding: 80–160 px desktop.** The more editorial the brand, the larger the padding (TestSprite 160, Reflect 120, QA Wolf ~96, Checksum 80).
- **Vertical gaps inside the hero: 24–40 px** between headline, subhead, and CTA.
- **CTA height 42–56 px**, most often 48–50. Radius 4–10 px; pills only for chips/tabs or developer brands.
- **Button padding 20–24 px horizontal.** Labels are short: 2–4 words.
- **Logo strips get 40–80 px of air** above and below, with a hairline rule.

### What to avoid
- Another blue-violet gradient with a glowing cube.
- Lime green as a personality substitute.
- A 119–160 px fixed header.
- Five different button shapes.
- Feature grids with 12 equal cards and no hierarchy.
- Generic “AI brain,” robot, or circuit-board illustrations.
- Copy that says “revolutionize,” “supercharge,” or “seamless.”

---

## 5. Our direction: “The Evidence Room”

### 5.1 Design principles

1. **Evidence over adjectives.** Every claim is followed by a number, a run, a screenshot, or a customer.
2. **One hot mark.** Vermilion is the red pen. It marks the primary action and the one thing we want remembered. It is never a background wash.
3. **Paper, not glass.** Warm, tactile, matte. No glassmorphism, no neon bloom, no floating 3D blobs.
4. **Editorial serif, technical sans.** The claim is written; the product is engineered.
5. **Measured, not cramped.** A visible grid, hairline rules, and consistent 8 px rhythm.
6. **Show the work.** The hero panel is a real run: steps, a caught regression, a generated test.
7. **Calm confidence.** No countdown timers, no “10x” shouting, no fake urgency.

### 5.2 Design tokens

#### Color

| Token | Hex | Use |
|---|---|---|
| `--paper` | `#F7F4ED` | Page background |
| `--paper-raise` | `#FCFAF5` | Cards, inputs |
| `--paper-deep` | `#EDE7DA` | Hover fills, table stripes |
| `--ink` | `#101311` | Headings, primary text |
| `--ink-2` | `#4F564F` | Body text |
| `--ink-3` | `#7A817A` | Meta, captions |
| `--line` | `#D8D2C4` | Hairlines, card borders |
| `--line-strong` | `#B9B2A3` | Hover borders, dividers |
| `--signal` | `#D63A12` | Primary CTA, active state, key mark |
| `--signal-hover` | `#B92F0C` | CTA hover |
| `--signal-soft` | `#FBE4DA` | Highlight wash, selected row |
| `--pass` | `#0B7A53` | Passed / verified |
| `--fail` | `#C52F1B` | Failed / regression |
| `--warn` | `#A96A12` | Flaky / warning |
| `--night` | `#0B0E0D` | Dark sections, product panel |
| `--night-2` | `#151A17` | Raised dark surface |
| `--night-line` | `#2A302C` | Dark hairlines |
| `--night-ink` | `#F2EFE6` | Text on dark |

**Rules**
- Vermilion appears at most **three times per viewport**: primary CTA, one underlined word or rule, one status mark.
- Pass/fail/warn are **only** for test status. Never use green to mean “brand” or red to mean “sale.”
- No color-only meaning. Every status gets a dot **and** a label.
- Dark sections are full-bleed and used for: hero product panel, one mid-page proof section, final CTA, footer. Not for the whole site.
- Maximum one gradient per page, and only as a soft paper-to-paper tint. No gradient text.

#### Typography

| Role | Family | Size / line-height | Weight | Tracking |
|---|---|---|---|---|
| Display XL | `Newsreader`, Georgia, serif | `clamp(56px, 7vw, 96px)` / 0.95 | 400 | −0.03em |
| Display L | `Newsreader` | `clamp(44px, 5vw, 64px)` / 1.0 | 400 | −0.025em |
| H2 | `Newsreader` | `clamp(36px, 4vw, 48px)` / 1.05 | 400 | −0.02em |
| H3 | `Inter` | 24px / 1.25 | 600 | −0.01em |
| Body L | `Inter` | 20px / 1.6 | 400 | −0.01em |
| Body | `Inter` | 17px / 1.65 | 400 | 0 |
| Small | `Inter` | 14px / 1.5 | 500 | 0 |
| Meta / eyebrow | `JetBrains Mono` | 11–12px / 1.4 | 500 | 0.12em, uppercase |
| Button | `Inter` | 15px / 1 | 600 | −0.01em |
| Code | `JetBrains Mono` | 13px / 1.6 | 400 | 0 |

**Rules**
- The serif is **only** for display and pull quotes. Never for body, buttons, nav, or UI labels.
- Use Newsreader **italic** for one emphasized phrase per page, e.g. “every release, *verified*.” Not more.
- Body copy max width **68ch**; hero subhead max **52ch**; section intro max **60ch**.
- Headlines are sentence case. No title case, no all-caps headlines.
- Mono labels are always uppercase and short (1–4 words).
- No more than three font families total: Newsreader, Inter, JetBrains Mono.
- Load only Latin subsets, `font-display: swap`, preload the display face.

#### Spacing

Base unit: **4 px**. Use only these steps:

`4 · 8 · 12 · 16 · 24 · 32 · 40 · 48 · 64 · 80 · 96 · 128 · 160`

| Context | Desktop | Tablet | Mobile |
|---|---|---|---|
| Section padding (top/bottom) | 128 px | 96 px | 64 px |
| Compact section | 96 px | 72 px | 56 px |
| Hero top (below nav) | 96 px | 72 px | 48 px |
| Container side padding | 48 px | 32 px | 20 px |
| Grid gap | 24 px | 24 px | 16 px |
| Headline → subhead | 24 px | 20 px | 16 px |
| Subhead → CTA | 40 px | 32 px | 28 px |
| CTA → proof | 64 px | 48 px | 40 px |
| Section eyebrow → H2 | 16 px | 16 px | 12 px |
| H2 → intro | 20 px | 16 px | 16 px |
| Card padding | 32 px | 28 px | 24 px |
| Card grid gap | 24 px | 20 px | 16 px |

**Rules**
- Never use an arbitrary margin. If it isn’t on the scale, it’s wrong.
- Vertical rhythm is more important than horizontal. Keep section starts on a consistent beat.
- The hero should breathe: at least 96 px between the nav and the H1 on desktop.
- Dense UI panels may use 8/12/16 px internal spacing; marketing sections may not.

#### Radius, border, shadow

| Token | Value | Use |
|---|---|---|
| `--r-sm` | 6px | Chips, tags, small controls |
| `--r-md` | 8px | Buttons, inputs |
| `--r-lg` | 16px | Cards, product frames |
| `--r-xl` | 24px | Large media panels |
| `--shadow-product` | `0 24px 80px rgba(16,19,17,.14)` | Product window only |
| `--shadow-lift` | `0 2px 0 rgba(16,19,17,.04)` | Card hover (optional) |

- Cards use **1 px borders**, not shadows.
- Only the product panel and modal get a shadow.
- No glow on buttons. Hover is a color shift, not a light show.

#### Motion

**Tokens**

- Duration: **160 ms** for color/border, **240 ms** for transform, **400 ms** for section reveal, **600 ms** for shine, **700 ms** for a line draw.
- Easing: `cubic-bezier(.2, .7, .3, 1)`. Exits use `cubic-bezier(.4, 0, 1, 1)`.
- Reveal: opacity 0 → 1, translateY 12px → 0. Stagger 60 ms. Once per element.
- Everything is CSS plus one `IntersectionObserver` (~2 KB). No animation library.
- The product panel demo (steps advancing every 1.8 s, pausing on hover/focus) is the fifth pattern; it is not part of the library below.

**The approved motion library**

Twelve effects are allowed. Nothing outside this list. Each has one permitted placement — using it anywhere else is a bug, not a style choice.

| # | Effect | Where it is allowed | Spec | Never |
|---|---|---|---|---|
| 1 | Stagger | Card grids, stat rows, step lists, logo rows | 60 ms between siblings, 400 ms each, fires once on enter | More than 8 items; re-staggering on scroll-back |
| 2 | Parallax | The hero dot-grid layer; the dark proof-section background | Max 12% translate at 0.85 speed; foreground fixed | Text, cards, or the product panel; scroll-jacking; pinning |
| 3 | Marquee | The single logo strip | 48 s linear loop, duplicated track `aria-hidden`, pauses on hover and focus | Logos as the only proof; a second marquee |
| 4 | Split text | The hero H1 only | Per-word rise + fade, 24 ms stagger, 500 ms total, once on load | Per-letter on long headlines; H2s; body copy; replays |
| 5 | Typewriter | One tagline per page: hero subhead or final-CTA line | 20 chars/s, caret blinks 3× then stops, width reserved to avoid CLS | Looping; typing the H1; typing text a screen reader announces live |
| 6 | Shine | The primary CTA, hover/focus only | 600 ms sweep, 18% white, 30° band, once per hover | Auto-looping; secondary or quiet buttons; the nav CTA |
| 7 | Sticky header | The site nav | 72 → 56 px after 64 px scroll, 200 ms, 1 px `--line` appears | Shrinking on scroll-up jitter; hiding the nav entirely |
| 8 | Reading bar | Blog posts and docs only | 2 px `--signal` at the top edge, width = scroll %, no easing lag | Landing, pricing, auth, or legal pages |
| 9 | Ken Burns | One case-study or blog hero photo | scale 1 → 1.06 over 24 s, no pan, paused offscreen | The landing hero; more than one instance |
| 10 | Accordion | The FAQ | 200 ms height, 16 px chevron rotates 180°, one open at a time | Multi-open; nested accordions; accordions on marketing sections |
| 11 | Slider | The testimonial rail | 3 quotes max, manual arrows + dots, swipe on touch, no autoplay | Autoplay; sliders for features, pricing, or logos |
| 12 | Line animation | The 4-step flow diagram; the `→` in primary CTAs | SVG `stroke-dashoffset`, 700 ms, once on enter | Looping draws; decorative squiggles; hovering every icon |

**Composition rules**

- One load animation in the hero. Split text on the H1 **or** typewriter on the tagline — never both.
- At most **four** animated elements above the fold, and at most one of them loops.
- Parallax, Ken Burns, and the marquee never run on the same page as each other.
- Nothing replays on scroll-back. Each effect fires once, then the element is static.
- Autoplay pauses on hover, on focus, and when the tab is hidden.
- No effect may move a click target more than 4 px while the pointer is near it.
- Motion never carries meaning on its own. If an effect disappears, the page still reads.

**Reduced motion**

- All twelve collapse to their end state: no transform, no fade-in, no draw, no type.
- The marquee becomes a static wrapped row; the slider becomes a stacked list with the arrows and dots hidden.
- `@media (prefers-reduced-motion: reduce)` handles this in CSS. Do not gate it on JS.

### 5.3 Layout system

- **Container:** `max-width: 1200px`; side padding 48/32/20.
- **Wide container:** `max-width: 1360px` for full-bleed product frames and logo strips.
- **Grid:** 12 columns, 24 px gap.
- **Hero variants:**
  - **A (default):** 7/5 split. Copy left, evidence panel right. Used on the home page.
  - **B:** centered 8-column copy, product panel below. Used on pricing, product, and campaign pages.
  - **C:** 5/7 split reversed. Used for alternating feature chapters.
- **Breakpoints:** `480`, `768`, `1024`, `1280`, `1440`. Mobile-first.
- **Reading column:** 720 px max for blog/docs/legal.
- **Hairline rules:** 1 px `--line`; use them to separate sections, not to box everything.
- **Grid texture:** 32 px dot grid at 4–6% ink in the hero and final CTA only, masked with a radial fade. Never behind body copy.

### 5.4 Components

#### Navigation
- 72 px tall on desktop, 64 px mobile.
- Paper background; transparent at top, paper + 1 px bottom border after 8 px scroll.
- Left: wordmark (20 px semibold + a 16 px vermilion mark). Center: 5 links max, 14 px medium, `--ink-2`. Right: “Sign in” text link + primary CTA (40 px tall).
- Mobile: 64 px bar, wordmark, menu button; full-screen paper drawer, 24 px links, CTA at the bottom.
- No mega-menu on the landing page. Deep navigation belongs in the footer.

#### Buttons
| Variant | Height | Padding | Radius | Fill | Text |
|---|---|---|---|---|---|
| Primary | 48 px | 0 24 px | 8 px | `--signal` | White, 15/600 |
| Secondary | 48 px | 0 24 px | 8 px | Transparent, 1 px `--line-strong` | `--ink`, 15/600 |
| Quiet | 40 px | 0 12 px | 8 px | Transparent | `--ink-2`, 14/500 |
| Nav CTA | 40 px | 0 18 px | 8 px | `--ink` | `--paper`, 14/600 |

- One primary per viewport. Two at most in the hero (primary + secondary).
- Arrow `→` at 16 px with 8 px gap; translate 2 px on hover.
- Focus: 2 px `--signal` outline, 2 px offset. Never remove focus styles.
- Disabled: 40% opacity, no pointer events.
- No pill buttons on marketing pages. Pills are for chips, tabs, and status only.

#### Eyebrow
```
[ 20px rule ]  AUTONOMOUS QA · WEB / MOBILE / API
```
Mono 11 px, uppercase, `--ink-3`, 0.12em tracking, rule in `--signal`.

#### Evidence chip
- Height 28 px, radius 999, 1 px `--line`, `--paper-raise`.
- 6 px dot + mono 11 px label: `PASS`, `FAIL`, `FLAKY`, `HEALED`, `NEW`.
- Dot colors: pass/fail/warn. Text always present.

#### Product panel (hero)
- Dark `--night`, radius 16 px, 1 px `--night-line`, `--shadow-product`.
- Top chrome 40 px: three 8 px dots (`#3A3F3B`), centered mono 11 px `run_2026-12-01 · staging`, right-side `LIVE` chip.
- Body split: left 56% “agent trace” with timestamped rows; right 44% app preview or diff.
- A vertical timeline with status dots and connector line.
- Bottom bar: `3 regressions found` + `2 tests generated` + a quiet `View run →`.
- This is built in HTML/CSS, not a screenshot. It must be readable at 1440 and 390.
- On mobile, stack trace above preview; hide the least important rows, never shrink text below 12 px.

#### Cards
- `--paper-raise`, 1 px `--line`, radius 16, padding 32.
- H3 24/600, body 16/1.6, optional mono label at top.
- Hover: border `--line-strong`, translateY(−2px), 240 ms. No shadow.
- Feature cards may contain a 16:9 mini-vignette (a diff, a test step, a status list), not an icon in a colored square.

#### Stats
- Number: Newsreader 48/1.0, `--ink`.
- Label: mono 11 px uppercase, `--ink-3`.
- Divider: 1 px vertical rule, 24 px tall.
- Use 3–4 stats maximum per row.

#### Logo strip
- 6 logos max, grayscale, 60% opacity, 24 px tall, 48 px gap.
- Centered caption above: mono 11 px `TRUSTED BY TEAMS SHIPPING EVERY DAY`.
- Hairline top and bottom; 40 px vertical padding.
- On mobile: 2 rows of 3, or a single slow marquee with pause on hover.

#### Testimonial
- Serif 36/1.2 quote, max 800 px, `--ink`.
- 24 px opening quote mark in `--signal`.
- Attribution: 14 px name, 13 px role/company, optional 32 px avatar.
- One per page. A controlled rail of up to three quotes is the only allowed variant (motion library #11): manual arrows, dots, swipe, no autoplay.

#### FAQ
- 1 px top border per item; 72 px row height; 18 px question; 16 px answer; plus/minus 16 px.
- Only one open at a time. Keyboard accessible.

#### Footer
- `--night` background, `--night-ink` text.
- Top: 4 columns of links (Product, Solutions, Resources, Company), 14 px, `--night-ink` at 70%.
- Bottom: oversized wordmark in `--night-ink` at 8% opacity, or a 20 px wordmark + tagline.
- Include status line: `All systems operational` with a pass dot.
- Legal row: 12 px, 60% opacity, Privacy / Terms / Security / © 2026.

### 5.5 Page blueprints

#### Home / landing
1. **Nav** (72 px)
2. **Hero** — eyebrow, serif H1 (2 lines max), 20 px subhead, primary + secondary CTA, “No credit card · 14-day trial” microcopy; evidence panel right.
3. **Logo strip** — 6 logos, hairline rules.
4. **Problem** — 3 stats or 3 short claims (“82% of releases ship without full regression coverage”), 128 px section.
5. **How it works** — 4 numbered steps, horizontal on desktop, vertical on mobile. Each step has a one-line outcome, not a feature name.
6. **Capability grid** — 2 × 3 cards: Explore, Reproduce, Generate, Heal, Verify business state, Gate releases.
7. **Deep dive 1: Autonomous exploration** — 5/7 split, product panel showing a map of visited screens.
8. **Deep dive 2: Regression generation** — 7/5 split reversed, diff panel + generated test.
9. **Deep dive 3: Continuous maintenance** — 5/7, healed selector timeline.
10. **Business-state verification** — dark full-bleed section, 3 checks (order total, permissions, inventory), one customer quote.
11. **Integrations** — logo grid (GitHub, GitLab, Jira, Slack, Playwright, CI), 24 px logos.
12. **Security / trust** — SOC 2, SSO, data residency, 3 short rows.
13. **Testimonial** — one large serif quote with a metric.
14. **Pricing teaser** — 3 compact tiers or “Start free” band.
15. **FAQ** — 6 questions.
16. **Final CTA** — dark, serif 56 px, “Ship the release. We’ll bring the proof.” + primary CTA.
17. **Footer**

#### Product / capability page
- Hero variant B: centered copy, product panel below.
- 3 feature rows alternating 5/7.
- “What it catches” list with pass/fail examples.
- Integration strip, 1 testimonial, final CTA.
- No pricing table on capability pages.

#### Pricing
- H1: “Pricing that scales with your releases.”
- 3 tiers (Free/Team/Enterprise), middle tier marked “Most teams start here” with a 1 px vermilion top rule — not a giant badge.
- Feature comparison table with sticky header, 1 px rows, check/dash.
- FAQ: billing, seats, usage, security.
- Final CTA: “Not sure? See a 20-minute run on your app.”

#### Customers
- Index: 2-column case study cards, each with a serif metric (e.g., “14 regressions caught before merge”), company logo, one-line summary.
- Detail: logo, 3 metrics, 720 px narrative, pull quote, “How they test” diagram, CTA.

#### Blog
- Index: 720 px column, serif 40 px titles, 13 px mono date/category, 1 px separators. No card grid.
- Post: 720 px measure, 20/1.7 body, serif H1 56, mono meta, code blocks on `--night`, footnotes, author row.
- Related posts: 3 text links, no images required.

#### Docs
- 3 columns: 240 px nav · 720 px content · 200 px TOC.
- Mono 12 px nav labels, 15 px body, code blocks `--night` with 13 px mono.
- Search in the top bar; version selector; “Edit this page” link.
- Mobile: nav drawer, TOC collapsed.

#### Legal
- 720 px, 18/1.7, `--ink-2`.
- Mono “Last updated” line.
- No marketing nav; only wordmark + “Back to site.”

#### Auth
- Paper background, centered 400 px card, 1 px border, 24 px radius, 32 px padding.
- Wordmark above, 32 px serif “Welcome back,” 16 px subhead, 48 px inputs, full-width primary CTA.
- No nav links, no footer columns; just legal links.

#### 404
- Serif “This page failed the test.” + 16 px explanation + “Back to home” primary.
- One small evidence chip: `404 · NOT FOUND`.

### 5.6 Content and voice

**Voice:** precise, calm, slightly dry. A senior QA engineer who has seen every flaky test and is not impressed by adjectives.

**Structure:** claim → evidence → next step.

**Use:**
- “Found 14 regressions before merge.”
- “Every PR gets a verified run.”
- “It reproduces the bug, then writes the test.”
- “Know what changed, what broke, and what to ship.”
- “Built for web, mobile, and API.”

**Avoid:**
- “Revolutionize your QA.”
- “AI-powered seamless testing.”
- “Supercharge your releases.”
- “10x faster” without a baseline.
- “Trusted by industry leaders” without names.
- Exclamation marks.

**Headline formulas that fit the brand:**
- “Every release, *verified*.”
- “Your QA engineer never sleeps. Neither does your backlog.”
- “Ship the feature. We’ll find what broke.”
- “The proof is in the pull request.”
- “Explore. Reproduce. Verify.”

**Microcopy:** sentence case, 13–14 px, `--ink-3`. Use it for risk reduction (“No credit card”, “SOC 2 Type II”, “Cancel anytime”), not for jokes.

### 5.7 Accessibility and performance

**Accessibility**
- WCAG 2.2 AA. Body text ≥ 4.5:1; large text ≥ 3:1.
- Visible focus on every interactive element: 2 px `--signal`, 2 px offset.
- Skip link as the first focusable element.
- Semantic landmarks: `header`, `nav`, `main`, `section` with `aria-labelledby`, `footer`.
- Status uses icon + text, never color alone.
- Product panel is decorative only if its content is repeated in text; otherwise provide an accessible summary.
- Forms: visible labels, `aria-describedby` for errors, no placeholder-only fields.
- Motion respects `prefers-reduced-motion`; autoplay pauses on hover/focus.
- Test at 200% zoom and 320 px width.

**Performance**
- Fonts: 3 families max, Latin subset, `swap`, preload the display face.
- Hero product panel: HTML/CSS, not a 2 MB screenshot. Provide a static image fallback for no-JS.
- Images: AVIF/WebP, explicit width/height, lazy below the fold.
- JS budget: < 100 KB gzipped for the landing page. No animation library.
- Target: LCP < 2.0 s on 4G, CLS < 0.05, INP < 200 ms.
- No third-party chat widget in the first viewport; load on interaction.

### 5.8 Do / Don’t

**Do**
- Use one accent per viewport.
- Use the serif for the claim and the sans for the interface.
- Show a real run, a real diff, or a real number.
- Put hairline rules between sections.
- Keep the hero to one claim and one proof object.
- Let white space carry the confidence.
- Use mono for evidence labels and nothing else.

**Don’t**
- Use gradient text, glass cards, or neon glows.
- Use a 120 px fixed header.
- Use more than two button shapes.
- Use pill buttons for primary CTAs.
- Use stock photos of people pointing at laptops.
- Use “AI brain” or robot illustrations.
- Use five accent colors because the product has five features.
- Copy a competitor’s layout wholesale. Take the principle, not the pixels.

---

## 6. Build checklist

Before any page ships:

- [ ] Nav is 72 px, sticky, with a 40 px CTA and a visible focus state.
- [ ] Hero uses the 7/5 split (or the approved variant) and one primary CTA.
- [ ] H1 is Newsreader 400, ≤ 2 lines on desktop, sentence case, one italic emphasis at most.
- [ ] Body is Inter 17–20 px, max 68ch, line-height ≥ 1.6.
- [ ] All spacing values are on the 4 px scale.
- [ ] Section padding is 128 / 96 / 64.
- [ ] Vermilion appears ≤ 3 times per viewport.
- [ ] Status colors are used only for status, with text labels.
- [ ] Cards use 1 px borders and 16 px radius; only the product panel has a shadow.
- [ ] Product panel is real HTML/CSS and readable at 390 px.
- [ ] Logo strip is grayscale, ≤ 6 logos, with a mono caption.
- [ ] Footer is `--night`, 4 columns, includes system status and legal links.
- [ ] All images have alt text and dimensions.
- [ ] Every animation appears in the motion library, in its one permitted placement (§5.2).
- [ ] Hero has one load animation, not two; ≤ 4 animated elements above the fold.
- [ ] Parallax, Ken Burns, and marquee do not co-exist on one page.
- [ ] Autoplay stops on hover, focus, and hidden tab.
- [ ] Focus, keyboard, 200% zoom, and reduced motion are tested.
- [ ] LCP < 2.0 s, CLS < 0.05, JS < 100 KB.
- [ ] Copy passes the voice test: no “revolutionize,” “seamless,” or “supercharge.”

---

## 7. Reference index

| # | Site | Hero screenshot | Full page |
|---|---|---|---|
| 1 | QA Wolf | [qawolf-hero.png](research/screenshots/qawolf-hero.png) | [qawolf-full.png](research/screenshots/qawolf-full.png) |
| 2 | Momentic | [momentic-hero.png](research/screenshots/momentic-hero.png) | [momentic-full.png](research/screenshots/momentic-full.png) |
| 3 | mabl | [mabl-hero.png](research/screenshots/mabl-hero.png) | [mabl-full.png](research/screenshots/mabl-full.png) |
| 4 | TestSprite | [testsprite-hero.png](research/screenshots/testsprite-hero.png) | [testsprite-full.png](research/screenshots/testsprite-full.png) |
| 5 | Checksum | [checksum-hero.png](research/screenshots/checksum-hero.png) | [checksum-full.png](research/screenshots/checksum-full.png) |
| 6 | QA.tech | [qa-tech-hero.png](research/screenshots/qa-tech-hero.png) | [qa-tech-full.png](research/screenshots/qa-tech-full.png) |
| 7 | Reflect | [reflect-hero.png](research/screenshots/reflect-hero.png) | [reflect-full.png](research/screenshots/reflect-full.png) |
| 8 | Functionize | [functionize-hero.png](research/screenshots/functionize-hero.png) | [functionize-full.png](research/screenshots/functionize-full.png) |
| 9 | Applitools | [applitools-hero.png](research/screenshots/applitools-hero.png) | [applitools-full.png](research/screenshots/applitools-full.png) |
| 10 | TestSigma | [testsigma-hero.png](research/screenshots/testsigma-hero.png) | [testsigma-full.png](research/screenshots/testsigma-full.png) |

**Raw data:** [`research/design-metrics.json`](research/design-metrics.json) — computed type, color, spacing, and header measurements for all ten.

---

*This document is the source of truth. If a page needs to break a rule, update this file first and note the exception.*
