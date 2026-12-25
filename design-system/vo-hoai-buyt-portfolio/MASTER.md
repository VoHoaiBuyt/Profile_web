# Design System Master — Võ Hoài Buýt Portfolio

> Source of truth for UI architecture, dual-mode semantic color tokens, typography, motion choreography, and accessibility standards. Generated using the `ui-ux-pro-max` workflow.

## 1. Visual Direction & Pattern

- **Pattern**: AI-Native Bento Grid Showcase + Dimensional Layering + Scroll-Triggered Storytelling
- **Default Theme**: Obsidian Dark (`#05070E` canvas) with full parity Alabaster Pearl Light (`#F7F8FC` canvas)
- **Aesthetic Goals**: Precision AI-engineering showcase combining luminous ambient aurora depth, crisp hairline borders, interactive semantic spotlight cards, modular Bento density, and calm editorial readability.

## 2. Semantic Color Tokens (Dual-Mode WCAG AA ≥ 4.5:1)

| Token | Light Mode (`:root`) | Dark Mode (`html.dark`) | Role |
|-------|----------------------|-------------------------|------|
| `--bg-canvas` | `#F7F8FC` | `#05070E` | Page background |
| `--bg-surface` | `#FFFFFF` | `#0B1020` | Primary Bento cards |
| `--bg-surface-elevated` | `#FFFFFF` | `#10172B` | Elevated panels & floating dock |
| `--bg-surface-inset` | `#EFF2F9` | `#070C18` | Nested telemetry / chips / sidebars |
| `--bg-glass` | `rgba(247, 248, 252, 0.78)` | `rgba(5, 7, 14, 0.74)` | Frosted navbar & overlays |
| `--border-subtle` | `rgba(15, 23, 42, 0.09)` | `rgba(148, 163, 184, 0.14)` | Default hairlines |
| `--border-strong` | `rgba(15, 23, 42, 0.16)` | `rgba(148, 163, 184, 0.24)` | Interactive hover borders |
| `--border-accent` | `rgba(109, 40, 217, 0.34)` | `rgba(167, 139, 250, 0.34)` | Highlighted card borders |
| `--text-primary` | `#0B1120` | `#F1F5F9` | Headings & primary copy |
| `--text-secondary` | `#334155` | `#CBD5E1` | Body prose & descriptions |
| `--text-muted` | `#475569` | `#94A3B8` | Labels, metadata, captions |
| `--accent-primary` | `#6D28D9` | `#A78BFA` | Electric Violet primary accent |
| `--accent-primary-strong` | `#5B21B6` | `#8B5CF6` | Active controls & focus states |
| `--accent-cyan` | `#0E7490` | `#22D3EE` | Cyber Cyan technical accent |
| `--accent-signal` | `#047857` | `#34D399` | Emerald availability & success signal |

## 3. Typography

- **Sans / Display**: `Plus Jakarta Sans Variable` (self-hosted via `@fontsource-variable/plus-jakarta-sans`, full Vietnamese diacritics support)
- **Monospace / Telemetry**: `JetBrains Mono Variable` (self-hosted via `@fontsource-variable/jetbrains-mono`, tabular numerals for metrics)
- **Scale & Rules**:
  - Hero Display H1: `clamp(2.5rem, 5.2vw, 4.25rem)`, `font-extrabold`, tight tracking (`-0.03em`), `.heading-gradient`, `text-balance`
  - Section H2: `1.5rem–2.125rem`, `font-bold`, `tracking-tight`, `text-balance`
  - Body prose: `14px–15.5px`, `leading-[1.7]`, comfortable max measure (`max-w-2xl`)
  - Metrics: `tabular-nums`, monospace accent contrast

## 4. Motion & Interaction Tokens

- **Easing**:
  - `--ease-out-expo: cubic-bezier(0.22, 1, 0.36, 1)`
  - `--ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1)`
- **Duration Tiers**:
  - Micro feedback (buttons, pills, icon rotation): `150–280ms`
  - Card hover lift / spotlight / tilt: `220–320ms`
  - Scroll reveal entrance: `560–640ms`
  - Ambient aurora drift / monogram sheen / pipeline dash flow: `8–19s` continuous subtle loops
- **Reduced Motion & Touch**:
  - `@media (prefers-reduced-motion: reduce)` immediately displays all elements (`opacity: 1; transform: none`) and disables ambient animations, tilt, shimmer, spotlight layers, and magnetic pull.
  - `@media (hover: none), (pointer: coarse)` suppresses hover-only spotlight overlays and 3D tilt.

## 5. Layout & Component Architecture

- **Navbar**: Sticky floating glass island dock with reading progress indicator, sliding pill indicator (`ResizeObserver` + `document.fonts.ready`), `VI | EN` segmented toggle, theme switcher, and responsive mobile drawer.
- **Hero (`#about`)**: Asymmetric 12-column Bento layout (7-col editorial lockup + magnetic CTA + 3-metric strip; 5-col monogram identity card with interactive 4-stage `RagPipelineDiagram` + 2-col mini Bento focus/academic tiles).
- **Research (`#experience`)**: Flagship 12-col Bento card with circular SVG `F1-score 0.84` gauge, benchmarked model pills, and SHAP explainability feature bars.
- **Projects (`#projects`)**: 2-column dimensional Bento cards with distinct accents (`RinRec` violet, `Local Knowledge Assistant` cyan), inline schematic architecture strips, and subtle pointer tilt.
- **Skills (`#skills`)**: 3-column color-coded Bento matrix (`AI / ML` violet, `Vector DB & Data` cyan, `Backend & Deployment` emerald).
- **Education (`#education`)**: 7/5 asymmetric Bento (`Đại học Nha Trang` with Major GPA `3.1 / 4.0` animated progress track + 2×2 coursework tiles; certifications stack).
- **Activities (`#activities`)**: 2-column volunteer cards + personal interests ribbon.
- **Contact (`#contact`)**: Climax aurora CTA card with live-region Copy Email action, GitHub/Facebook cards, and footer with `Back to top` button and bottom clearance for the floating chat widget.

## 6. Pre-Delivery Accessibility & Responsive Checklist

- [ ] No emojis used as structural icons (vector Lucide icons with `aria-hidden="true"` when decorative)
- [ ] All interactive controls expose `cursor-pointer`, accessible names, keyboard focus rings, and ≥ 36–40px tap targets
- [ ] WCAG AA ≥ 4.5:1 text contrast checked across both Obsidian Dark and Alabaster Light modes
- [ ] `overflow-x-clip` on page wrapper (never `overflow-x: hidden` on sticky ancestors)
- [ ] `prefers-reduced-motion: reduce` renders final readable state immediately
- [ ] Existing chat widget script in `src/app/layout.tsx` preserved with footer bottom clearance
- [ ] Zero fabricated portfolio content; 100% parity with `src/data/profile.ts`
