# DESIGN.md — scroll-showcase

Каркас создан `npx github:mocasus/unprompted init-design --archetype press` и адаптирован под lab.pimenov.ai.

## 1. Aesthetic Point of View
- **Archetype**: Press — Editorial Publication & Research (`press`), palette replaced by the lab.pimenov.ai shell
- **Domain Fit**: research lab page that demonstrates eight repositories live
- **Reference World**: film reel with title cards between scenes; print monograph typography
- **Surface Polarity**: light by default from the system, dark on request (both first-class)
- **Density**: editorial reading cadence, one demo per scene
- **Ownable idea**: the page is a scroll film; every effect is a working scene with a "Как это сделано" card

## 2. Color Tokens (90% Neutral / 10% Accent)
- `--bg-canvas`: `#f8f9f6` (dark `#121614`) — page background
- `--bg-surface`: `#ffffff` (dark `#171b18`) — panels and cards
- `--bg-subtle`: `#eef1ec` (dark `#1a1f1c`) — wells and segmented controls
- `--fg-primary`: `#202820` (dark `#eef2ec`) — primary ink
- `--fg-secondary`: `#525e52` (dark `#a9b5a9`) — supporting prose
- `--border-hairline`: `#d9ded6` (dark `#2c332d`) — 1px dividers
- `--accent`: `#24613e` (dark `#8fd3a8`) — the only signal hue, same as the lab shell
- `--accent-fg`: `#ffffff` (dark `#0f1210`)
- `--warm`: `#a8481c` (dark `#f0a35e`) — used only for the drawn route in scene 02

## 3. Typography & Optical Rules
- **Display Font**: `"Iowan Old Style", "Charter", Georgia, serif` — `line-height: 0.92–1.05`, `letter-spacing: -0.025em`
- **Body / UI Font**: `"Inter", "SF Pro Display", system-ui, sans-serif` — `line-height: 1.55`, prose `max-width: 68ch`
- **Monospace Font**: `"JetBrains Mono", ui-monospace, monospace` — kickers, readouts, repo names, `tabular-nums`

## 4. Spatial Grid & Geometry
- **Max Container**: `1180px` with `clamp(20px, 4vw, 56px)` gutter; film stages are full-bleed
- **Primary Layout Motif**: scene head (kicker, serif title, lede, one button) above or beside one live demo
- **Corner Radius Scale**: 999px controls, 14–22px panels, 5px code

## 5. Motion & Affordances
- **Curve & Timing**: `cubic-bezier(0.22, 1, 0.36, 1)` — tokens from transitions.dev (`--modal-*`, `--tabs-*`, `--stagger-*`)
- **Scroll**: one requestAnimationFrame loop with Lenis (scrolltide engine pattern); scroll-driven properties never carry CSS transitions
- **Blur budget**: four translucent surfaces only (scene rail, rail buttons, route caption in scene 02, moodboard tray), `backdrop-filter: blur(6–8px)`, each with an opaque-enough fallback background
- **Interactive States**: explicit property transitions only, `:focus-visible` 2px ring, `@media (prefers-reduced-motion: reduce)` turns off Lenis, cursor lines, title cards and auto-play

## 6. Anti-Patterns Specific to This Brand
- No indigo/purple/pink neon gradients, rainbow clipped headings, floating blur orbs or sparkle badges — except inside the labelled "Без направления" pane of scene 07, which exists to show exactly these patterns.
- No emoji in UI copy.
- No invented metrics: stars, versions and counts come from GitHub, README files and the DesignTaste MCP on 06.12.2026.
