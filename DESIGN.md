# Design Brief: Narrist

**Tone**: Editorial, premium, trustworthy. Premium publication meets accessible journalism. Content-first, unhurried, refined.

**Differentiation**: Generous typography hierarchy with serif display headlines. Warm neutral palette optimized for extended reading. Minimal color; accent used sparingly for revenue/interactive elements.

**Visual Direction**: Grid-based article cards, editorial photography integration, asymmetric spacing, deep reading experience.

## Color Palette

| Token | Light | Dark | Purpose |
|-------|-------|------|---------|
| `primary` | 0.42 0.12 40 (warm brown) | 0.72 0.11 36 (lighter brown) | CTAs, revenue badges, active states |
| `secondary` | 0.92 0.04 252 (cool light) | 0.25 0.02 240 (cool dark) | Subtle backgrounds, dividers |
| `accent` | 0.55 0.14 35 (copper/tan) | 0.65 0.13 32 (warm accent) | Author highlights, premium features |
| `background` | 0.98 0.01 240 (near-white) | 0.125 0.01 240 (deep charcoal) | Page background, reading zone |
| `muted` | 0.88 0.02 240 (warm grey) | 0.25 0.02 240 (secondary dark) | Metadata, timestamps, secondary text |
| `destructive` | 0.55 0.22 25 | 0.65 0.19 22 | Errors, delete actions |

## Typography

| Role | Font | Scale | Weight | Use |
|------|------|-------|--------|-----|
| Display | Fraunces | 2.25rem–3rem | Bold (700) | Article headlines, page titles |
| Body | Figtree | 1.0625rem | Regular–Medium | Article text, UI copy, `leading-relaxed` |
| Mono | GeistMono | 0.875rem | Regular | Code, metadata, timestamps |

## Structural Zones

| Zone | Light BG | Dark BG | Border | Purpose |
|------|----------|---------|--------|---------|
| Header | `bg-card` border-b | `bg-card` border-b | `border-border` | Logo, nav, category filter |
| Content | `bg-background` | `bg-background` | None | Main article flow, cards |
| Sidebar | `bg-card` | `bg-card` | `border-l` | Categories, trending, author bio |
| Footer | `bg-muted/10` border-t | `bg-muted/20` border-t | `border-border` | Credits, links, revenue |

## Component Patterns

- **Article cards**: `card-elevated` with hover shadow. Headline (headline-md), excerpt, author + date (text-metadata), thumbnail.
- **Buttons**: Primary (warm brown) for publish/revenue, secondary for secondary actions, text-based for subtle actions.
- **Typography hierarchy**: `.eyebrow` (uppercase metadata), `.headline-display` family, `.prose-article` (body comfort).
- **Elevation**: Minimal shadows. `shadow-subtle` for cards at rest, `shadow-elevated` for modals/overlays.

## Motion & Interaction

- Default transition: `transition-smooth` (cubic-bezier 0.3s)
- Entrance: `animate-fade-in-up` for cards, articles on load
- State changes: Subtle shadow lift on hover, no disruptive animations
- Dark mode: Smooth toggle, no flash

## Spacing & Rhythm

- Base rhythm: 4px (Tailwind default). Card padding: 1.5rem, section margins: 2rem–3rem.
- Typography line-height: 1.75 for body, 1.2 for headlines. Letter-spacing: tight on headlines, default on body.
- Grid: 12-column responsive, gap 1rem (sm), 1.5rem (md+).

## Anti-Patterns Avoided

- No gradients on backgrounds (solid colors only for reading clarity).
- No rounded corners > 0.5rem (editorial precision).
- No heavy shadows (minimal depth, information density focus).
- No emoji or playful iconography (credibility first).
- No full-width content (max-width constrained for readability).

## Signature Detail

Warm copper accent integrated into author badges and revenue indicators. Serif headlines paired with accessible sans body. Editorial grid structure respects reader comfort with generous whitespace. Dark mode uses deep charcoal (not pure black) for eye comfort during evening reading.
