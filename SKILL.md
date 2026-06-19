---
name: cocais-design
description: Use this skill to generate well-branded interfaces and assets for Água Mineral Cocais, either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

Read the `readme.md` file within this skill, and explore the other available files.

If creating visual artifacts (slides, mocks, throwaway prototypes, etc.), copy assets out and create static HTML files for the user to view. If working on production code, you can copy assets and read the rules here to become an expert in designing with this brand.

If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.

## Quick orientation
- **Brand:** Água Mineral Cocais — the only mineral water of the Island of São Luís (MA) *sem adição de sais*. From Fonte Pirinã, Mata dos Cocais. Mascot: **Cocalito** (raccoon). Owner: Grupo Castro.
- **Tokens:** `styles.css` → `tokens/*.css`. Blues lead, cyan punctuates; green family for HR/sustainability only.
- **Fonts:** Neulis (display/body), NeulisAlt (UI / lowercase campaign), JetBrains Mono (eyebrows). Files in `assets/fonts/`.
- **Two title registers:** Title Case Neulis = institutional; lowercase NeulisAlt = campaign/social.
- **Components:** `components/*/` — Button, Eyebrow, Badge, Card, ProductCard, StatCard, Marquee, ContactBar, Field. Each has a `.prompt.md`.
- **UI kits:** `ui_kits/site/` (marketing home) and `ui_kits/social/` (story templates).
- **Voice:** proud, regional, proof-first; bold 1–3 keywords; explicit numbers; WhatsApp (98) 92003-3204 / @aguamineralcocais.

## Working with components in a static HTML file
Link `styles.css`, load `_ds_bundle.js`, then read primitives off the namespace
(`const { Button } = window.CocaisDesignSystem_<id>`) in a `text/babel` script —
see any `ui_kits/.../index.html` or `components/*/*.card.html` for the pattern.
Copy the assets you reference into your output's folder; don't hot-link across projects.
