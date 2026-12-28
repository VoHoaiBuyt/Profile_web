# Design Direction: Võ Hoài Buýt Portfolio

> Source of truth for visual identity, semantic color tokens, typography, layout rhythm, and rationale (R-37, R-31).

## Design Read

Reading this as: Personal AI Engineer technical dossier and portfolio for hiring managers, research leads, and engineering collaborators, in a warm-paper Technical Editorial style with deep ink and burnt-terracotta accent, dial `ENERGY 2 / RHYTHM 3 / MOTION 1`.

Dial: ENERGY 2 / RHYTHM 3 / MOTION 1

## Identity & Core Motif

- **Default Theme**: Light-first (warm archival paper `#F7F5F0`), with full working Dark mode parity (warm carbon `#121210`).
- **Wordmark**: Square ink `VB` monogram capped by a 2px burnt-terracotta top bar beside the name `Võ Hoài Buýt`.
- **Identity Motif**: Crisp 1px horizontal editorial rule anchored by a burnt-terracotta tabular index (`01` to `06`) paired with left-aligned typographic hierarchy across every section and specification ledger.
- **Asset & Content Policy**: Typographic identity only, no fabricated photography, no invented statistics, no placeholder SHAP charts. 100% factual parity with `src/data/profile.ts` and `CV AI Engineer - Vo Hoai Buyt.pdf`.

## Semantic Color Tokens (WCAG AA >= 4.5:1 text, >= 3:1 interactive borders)

Palette cap (R-29): warm neutral paper/carbon base, deep ink, one primary accent (burnt terracotta), and one semantic status color (forest/mint green for real availability).

| Token | Light Mode (`:root`, default) | Dark Mode (`html.dark`) | Role |
|-------|-------------------------------|-------------------------|------|
| `--bg-canvas` | `#F7F5F0` | `#121210` | Page background |
| `--bg-surface` | `#FDFCFA` | `#1A1916` | Selective sheet surfaces (education, contact, active panels) |
| `--bg-surface-muted` | `#EFECE4` | `#23211D` | Recessed spec columns, tech labels, footer colophon |
| `--ink-primary` | `#181715` | `#F2EFE9` | Headings and primary prose (16.44:1 light / 16.34:1 dark) |
| `--ink-secondary` | `#42403B` | `#CFCAC0` | Body descriptions (9.50:1 light / 11.49:1 dark) |
| `--ink-muted` | `#59564F` | `#A8A296` | Metadata, dates, labels (6.72:1 light / 7.39:1 dark) |
| `--border-hairline` | `#D8D3C7` | `#312E28` | Structural 1px editorial dividers |
| `--border-strong` | `#857F73` | `#787266` | Interactive control borders (3.65:1 light / 3.93:1 dark) |
| `--accent` | `#A63D19` | `#E87C52` | Burnt terracotta accent (5.79:1 light / 6.64:1 dark) |
| `--accent-hover` | `#8C3112` | `#F29570` | Primary button hover state |
| `--accent-fg` | `#FFFFFF` | `#121210` | Text inside filled accent buttons (6.36:1 light / 6.64:1 dark) |
| `--accent-soft` | `#F3E4DD` | `#2E1E17` | Soft fill for active stage tab |
| `--accent-deep` | `#7C2D12` | `#F4A282` | Text inside soft active highlight (7.56:1 light / 7.87:1 dark) |
| `--status-open` | `#166534` | `#6EE7B7` | Real availability status text (6.54:1 light / 12.30:1 dark) |

## Typography

- **Primary Sans**: `Plus Jakarta Sans Variable` (self-hosted via `@fontsource-variable/plus-jakarta-sans`), selected for clear Vietnamese diacritics, balanced geometric readability, and strong editorial display presence without default Inter/Geist flatness.
- **Technical Mono**: `JetBrains Mono Variable` (self-hosted via `@fontsource-variable/jetbrains-mono`), restricted strictly to tabular metrics (`0.84`, `3.1 / 4.0`), dates, section indices (`01` to `06`), email addresses, and technical identifiers. Never used for page headings or decorative fake terminals.
- **Scale**:
  - Hero `h1`: `clamp(2.5rem, 5.4vw, 4.35rem)`, weight `800`, tracking `-0.035em`, solid ink.
  - Section `h2`: `clamp(1.625rem, 3vw, 2.25rem)`, weight `700`, tracking `-0.025em`.
  - Body prose: `15px` (`leading-[1.75]`), max measure `65ch` (`max-w-2xl`).
  - Form and interactive text controls: comfortable readable sizing with `>= 44px` tap targets.

## Radius, Depth & Glass Caps

- **Radius (R-11)**: `rounded-sm` / `rounded-md` (4px to 6px) for buttons, tags, and interactive controls; `rounded-lg` (8px) for paper sheet containers. No pill-everywhere styling.
- **Shadows (R-12)**: Flat editorial plane by default; elevation is communicated with tonal background contrast (`--bg-surface` vs `--bg-canvas`) and 1px hairline rules instead of drop shadows.
- **Glass (R-10)**: `backdrop-blur-sm` is used on exactly 1 element, the sticky top masthead, so scrolled headings stay legible beneath it.
- **Motion (R-19, MOTION 1)**: Simple color, border, and underline hover/focus transitions only (`150ms` to `200ms`). Zero infinite loops, zero pulsing dots, zero scroll-reveal hiding, zero parallax or 3D tilt. Smooth anchor scrolling respects `prefers-reduced-motion: reduce`.

## Layout Rhythm (RHYTHM 3, Varied Section Compositions)

1. **Masthead (`Navbar`)**: Full-width sticky navigation with square monogram wordmark, 7 anchored links marked with a 2px bottom terracotta bar when active, `VI / EN` segmented control, theme switcher, and labeled mobile `Menu` button opening a focus-trapped drawer.
2. **Hero (`#about`)**: Editorial dateline bar above an asymmetric 7/5 split: left lockup with H1, role, tagline, objective prose, and primary/secondary actions; right tabular dossier fact-sheet (`<dl>`) separated by a vertical hairline.
3. **Research (`#experience`, `01`)**: 4/8 monograph spread. Left recessed spec column displays the real `0.84` F1-score, role, timeline, benchmarked models, and SHAP summary; right column presents numbered highlights (`01.` to `03.`) and inline tech stack.
4. **Projects (`#projects`, `02`)**: Divided horizontal case-study spreads tailored to each project's content (no cloned card grid):
   - `Local Knowledge Assistant (RAG Chatbot)`: 6/6 split pairing project narrative with an interactive 4-stage ARIA tablist diagram (`Ingest`, `Embed`, `Retrieve`, `Generate`).
   - `RinRec`: 4/8 split pairing a structured 3-step typographic flow (`CNN Face Verification`, `ML Behavior Analysis`, `Top-K FastAPI Service`) and tech stack with the project narrative.
5. **Skills (`#skills`, `03`)**: Full-width technical specification ledger divided by 1px horizontal rules (`AI / Machine Learning`, `Vector DB & Data`, `Backend & Deployment`), with no nested card boxes.
6. **Education (`#education`, `04`)**: 7/5 figure-ground split: left single paper sheet (`--bg-surface`) for Nha Trang University, honest `3.1 / 4.0` progress scale (`77.5%`), and 2x2 hairline-divided coursework; right open canvas for chronological certifications ledger.
7. **Activities (`#activities`, `05`)**: 8/4 editorial split: left chronological volunteer entries divided by rules; right margin column for personal interests as a clean typographic list.
8. **Contact (`#contact`, `06`) & Colophon (`<footer>`)**: Single direct-action paper sheet with `mailto:` link, working Copy Email button (idle, copied, error states with live-region announcement), and external GitHub/Facebook rows; followed by a single-row colophon footer with `Back to top` anchor and bottom clearance for the floating chat widget.

## Design Rationale (R-31 One-Line Reasons)

- **Color**: Warm archival paper (`#F7F5F0`) with deep ink (`#181715`) and a single burnt-terracotta accent (`#A63D19`) replaces generic dark blue-violet AI palettes with calm research-dossier legibility.
- **Dark Mode**: Warm carbon (`#121210`) preserves the same paper-and-ink tone at night so switching themes never drops into neon cyber aesthetics.
- **Layout**: Distinct compositions across all 7 sections (dateline masthead, 4/8 monograph, interactive 6/6 and 4/8 case studies, specification ledger, 7/5 sheet + open canvas, 8/4 margin notes, action block) eliminate template repetition.
- **Typography**: `Plus Jakarta Sans Variable` handles Vietnamese diacritics cleanly for prose and display titles, while `JetBrains Mono Variable` stays confined to tabular numbers, indices, dates, and technical identifiers.
- **Spacing**: Generous section padding on desktop (`py-16 lg:py-20`) scaled down on mobile (`py-12`) with consistent 1px structural rules gives clear breathing room without empty voids.
- **Surfaces instead of nested cards**: Hairline rules and subtle tonal shifts group information directly on the canvas; only primary focus blocks (Education, Contact, Research spec column) get distinct surface contrast.
- **Icons & arrows**: Minimal custom inline SVGs with uniform `1.75` stroke weight serve strict functional roles (theme, menu, copy/check, social identity); external links use `↗` to signal leaving the site, while internal CTAs omit decorative arrows.
- **Badges & status dot**: No pill badges or eyebrow tags above H1; the single static green square next to availability marks a real hiring status without pulsing animation.
- **Motion**: Restricted to subtle hover, focus, and state feedback (`MOTION 1`) so reading technical credentials stays steady and distraction-free.
