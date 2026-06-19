# Água Mineral Cocais — Design System

The brand system for **Água Mineral Cocais** — the only mineral water on the
Island of São Luís (Maranhão, Brazil) **with no added salts**. 100% natural,
drawn straight from the **Fonte Pirinã** spring inside the preserved **Mata dos
Cocais**, in São José de Ribamar. A company of **Grupo Castro**, on the Island
since **1996**. Sold in PET 350ml, 510ml, 1.5L and a 20-litre Garrafão.

> **Tagline:** *"A única água mineral da Ilha sem adição de sais."*

This project is a living design system: brand tokens, fonts, logos, the
**Cocalito** mascot, reusable React primitives, a recreation of the marketing
site, and ready-to-edit social story templates. It compiles into a runtime
library (`_ds_bundle.js`) that consuming projects import.

---

## Sources

Everything here is anchored to two real sources — nothing invented:

- **Manual de Marca Cocais 2026** + design guidelines → `uploads/diretrizesdesigncocais.md`, `uploads/MANUAL DE MARCA COCAIS 2026 JUN.pdf`. Print palette (HEX + Pantone), Neulis typography, logo, mascot, SKUs, voice.
- **Production site code** → GitHub **`leogarcez004/cocais-novo-site`** (private — TanStack Start + MariaDB). The CSS tokens, copy and component structure are lifted from `src/styles.css` and `src/content/*`. Explore this repo to build higher-fidelity site work; related repos: `cocais-site-v2`, `cocais-design-kit`, `cocais-insights`.

The user has access to these. Don't assume the reader does — but they're recorded
here so anyone who does can go deeper.

---

## Content Fundamentals — how Cocais writes

**Language:** Brazilian Portuguese. Proud, regional, warm — "people from Maranhão
who are proud of their own water." Plain, no needless jargon, but technical and
credible the moment quality is the subject (pH, ANM, mechanized bottling).

**Prova antes de promessa.** Purity is *demonstrated* (source, lab, process),
not merely claimed. Lead with proof, then the warmth.

**Two title registers — never mix in one block:**
- **Institutional / product** → **Title Case**, Neulis Bold. *"Qualidade e confiança direto da fonte."*
- **Campaign / social** → **lowercase**, rounded NeulisAlt. *"algo novo está brotando na fonte pirinã!"*, *"hey cliente estamos esperando por você!"*

**Emphasis:** bold **1–3 keywords** per sentence — **transformando**, **sem adição
de sais**, **100% natural**, **da sua família**.

**Numbers are always explicit:** "20 litros", "1,5 L", "510 ml", "(98) 92003-3204", "desde 1996".

**Person:** speaks as "we/nós" (the brand, the family business) to "you/sua família,
seu treino, seu negócio". Invitation, not imposition — the WhatsApp is the front door.

**Emoji:** essentially none in institutional copy. Social contact bars use small
📱 / 📷 glyphs only as inline contact markers — not decorative emoji.

**Anchor phrases (reusable):**
- "A única água mineral da Ilha sem adição de sais."
- "100% natural, direto da Fonte Pirinã."
- "Brotada na mata, envasada sem a mão humana."
- "A floresta cuida da água que cuida da sua família."
- "O que você lê é exatamente o que você bebe."
- "Quatro formatos. Uma única água."
- Marquee seals: *água 100% natural · sem adição de sais · fonte pirinã · envase mecanizado · mata dos cocais · classificação anm · desde 1996.*

**Use / avoid:** say *Fonte Pirinã, Mata dos Cocais, sem adição de sais, Cocalito,
Grupo Castro (owner)*. Avoid *purificada / tratada* (mischaracterizes the water),
generic "nascente", or calling the mascot just "o bichinho". (Grupo Maná = a
one-off commercial partner, **not** the owner.)

---

## Visual Foundations

**Palette — water blues lead, cyan punctuates.** ~60% light/white · ~30% blue
(`--primary #005b89` / `--brand-blue-deep #285F8B`) · ~10% accent (vivid cyan
`--accent #3be3ff` / sky `#9de4f8`). Cyan is *punctuation* — numbers, one detail,
one CTA — never a full vibrant fill. The **green family** (`#54A891` / `#7ED3C1`)
is reserved for institutional / HR / sustainability pieces, not product. Navy
`--ink #002938` is the text color. The Manual's print HEX (`#285F8B` etc., with
Pantone) live as `--brand-*`; the site's working tokens (`--primary` etc.) are
the screen defaults — close but not identical (documented in colors.css).

**Type.** **Neulis** (display + body) and **NeulisAlt** (UI + rounded campaign
headlines) are the brand faces; **JetBrains Mono** for eyebrows, seals and
technical labels. Display is big, tight (`-0.035em`), nearly solid leading
(`0.95`). Body is Inter on the live site (the web sans fallback) at 16px / 1.65 —
Neulis is the brand body face for graphic pieces. Headlines are the protagonist;
color and image are support.

**Backgrounds.** Light, airy, editorial — default page is near-white bluish
(`--page #fbfdfd`). Dark navy/water blocks are used as *breathers*, not the base.
Real motifs: the **double wave** (logo signature), **leaves** of the Mata dos
Cocais, **water / bubbles / light rays** on product pieces, and a large **outline
"Cocais"** watermark on campaign tops. On the web these are CSS gradients + radial
**glow orbs** (`--glow`), not image files. Gradients always flow water/light:
`--grad-hero` (135° blue→cyan), `--grad-soft` (sky→white), `--grad-footer`,
`--grad-water` (animated mint→white).

**Complementos gráficos (vector assets, `assets/graphics/`).** The brand ships
reusable SVG complements for print / social pieces: the **onda dupla** (signature
double wave — `onda-dupla-azul`, `-azul-contorno`, `-ciano`, `-ciano-contorno`)
for section dividers and piece footers, and the **padrão de folhas** (Mata dos
Cocais foliage silhouette — `folhas-azul` / `-verde` / `-ciano`) for institutional
footers and backdrops. Rule: **at most one dominant complement per piece** —
outline "Cocais" + a footer wave is the standard campaign combo; the green foliage
is for sustainability/HR. Never separate the wave from the logo lockup itself.

**Animation.** Motion serves the narrative, never decoration for its own sake.
Eases: `--ease cubic-bezier(.2,.7,.2,1)`, `--spring cubic-bezier(.16,1,.3,1)`.
Patterns: scroll-reveal (fade + 36px rise), KPI count-ups, gently floating
bottles (`prod-float`, 3.6s), looping marquees, a breathing WhatsApp CTA, drifting
glow orbs. **Everything respects `prefers-reduced-motion`** (animations off,
content shown).

**Hover / press.** Buttons lift `translateY(-1px)` on hover (pointer only) and
press `scale(.97)`. Cards lift `-4px` + deepen shadow on hover, press `scale(.99)`
on touch. Hover color shifts go *darker* for solid CTAs (ink→primary, wa→#1ebd5a),
*lighter* for cyan. Focus rings are cyan: `0 0 0 4px rgba(0,161,198,.16)`.

**Borders, shadows, radii.** Hairline borders `--rule rgba(0,41,56,.10)`. Three
layered shadows: `--sh-card` (resting), `--sh-float` (hover lift), `--sh-cta`.
Radii: 12 buttons · 14 inputs · 16 cards · 24 media · 999 pills. Cards are white,
16px radius, hairline border + soft layered shadow — **no** heavy borders, **no**
colored left-accent strips.

**Imagery vibe.** Cool, clean, fresh water — light studio product shots, bright
aqua tones, bubbles and light. Product bottles are transparent cut-outs that float.
The mascot is a friendly 3D raccoon. No grain, no warm filters, no moody dark
imagery except deliberate deep-water campaign backgrounds.

**Layout.** Mobile-first; rail max 1200px, 24/36px side padding, fluid section
rhythm (`--sec` clamp 44→80px). Touch targets ≥ 44–48px. One dominant headline
per piece. At most one dominant graphic complement per piece (outline OR wave OR
bubbles — not all three).

---

## Iconography

- **No icon font.** The site ships a tiny set of **inline SVGs** in
  `src/components/icons.tsx`: WhatsApp (filled glyph), Instagram, Mail, Pin
  (map), ArrowUpRight — all `currentColor`, 2px stroke for the line icons, drawn
  on a 24×24 viewbox. The seal marquees use a **◆ (black diamond)** unicode glyph
  as the separator.
- **In this system:** the WhatsApp and Instagram glyphs are embedded directly in
  `ContactBar` and in the social story templates (no external dependency). If you
  need a broader UI icon set for new screens, use **Lucide** from CDN
  (`https://unpkg.com/lucide-static`) — same 2px-stroke / 24px style as the site's
  line icons — and flag it as a substitution.
- **Emoji:** not used decoratively. The only glyph-as-icon usages are the ◆
  marquee separator and the small phone/camera markers on contact bars.
- **Logo & mascot are assets, not icons** — see `assets/`. Never redraw them.

---

## Index — what's in this folder

**Foundations**
- `styles.css` — entry point (consumers link this). `@import`s only.
- `tokens/fonts.css` · `tokens/colors.css` · `tokens/typography.css` · `tokens/spacing.css`

**Assets** (`assets/`)
- `logos/` — `logo-cocais.svg` (navy), `logo-cocais-white.svg` (recolored for dark), `logo-variacoes.svg`
- `products/` — `pet-350ml` · `pet-510ml` · `pet-1500ml` · `garrafao-20l` (`-cut` = transparent knockouts), `todos-sku.png`
- `mascote/` — `cocalito-surpreso.png`, `cocalito-abracado.png`, `cocalito-pulando.png` (transparent)
- `photos/` — real brand photography: `fonte-mata`, `sede-aerea`, `garrafa-splash`, `bottle-underwater-1/2`, `lifestyle-cozinha`, `lifestyle-saoluis`
- `editorial/` — `modelo-01…04.png` (reference social pieces)
- `graphics/` — **onda dupla** (`onda-dupla-{azul,azul-contorno,ciano,ciano-contorno}.svg`) and **padrão de folhas** (`folhas-{azul,verde,ciano}.svg`) — vector brand complements

**Components** (React primitives, `window.CocaisDesignSystem_<id>`)
- `core/` — **Button**, **Eyebrow**, **Badge**
- `cards/` — **Card**, **ProductCard**, **StatCard**
- `marketing/` — **Marquee**, **ContactBar**
- `forms/` — **Field**

**UI kits** (`ui_kits/`)
- `site/` — marketing homepage recreation (`index.html`, `Site.jsx`)
- `social/` — three story templates (reactivation, product line, vacancy)

**Specimen cards** (`guidelines/*.card.html`) — the Design System tab cards for
Colors, Type, Spacing and Brand.

**Other**
- `SKILL.md` — Agent-Skill manifest (use this system in Claude Code).

---

*Água Mineral Cocais · Grupo Castro · Junho/2026. Built from the Manual de Marca
2026 and the production site code.*
