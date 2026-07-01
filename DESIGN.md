# Design

## Visual Theme

**Mood:** Plum authority lit by champagne gold — a clean, whitespace-driven executive consulting feel. Confident, driven, "we build wealth" energy, not sterile institutional-blue finance and not a cream/beige SaaS template.

**Strategy:** Committed. Plum (`#4B1F3F`) carries authority on hero and key dark sections; gold (`#D4AF37`) is the flash — CTAs, rules, emphasis. White/cream is the spacious base the rest of the site breathes in.

**Note:** This supersedes an earlier all-dark indigo/gold direction explored before the current palette was locked (see `DESIGN-PLAN.md` §0 for the pivot rationale). Plum/gold on a light base is now the shipped identity.

## Color Palette (OKLCH, see `src/styles/tokens.css` for implementation)

```css
:root {
  --plum: #4b1f3f;                       /* authority — hero/section fills, headings on dark, links on light */
  --plum-deep: oklch(0.23 0.085 350);    /* plum hover / deeper section */
  --plum-900: oklch(0.17 0.062 350);     /* near-black plum — footer/deepest */

  --gold: #d4af37;                        /* CTA fill, rules, icon strokes, text on dark only */
  --gold-deep: oklch(0.70 0.135 88);     /* gold hover (AA-safe fill w/ plum ink) */

  --charcoal: #222222;                    /* body text on light */
  --white: #ffffff;
  --cream: oklch(0.965 0.016 85);        /* soft champagne section tint */
  --ink-soft: oklch(0.42 0.012 350);     /* secondary text on light, ~5:1 */

  --gold-ink: var(--plum);                /* text on a gold fill — AA-safe "gold foil" look */
  --ink-on-plum: oklch(0.97 0.008 350);   /* text on a plum fill */
}
```

Rules:
- Gold is a fill / graphic / dark-surface text color only. Gold text on white fails contrast (~2:1) — never body text on light; emphasis on light surfaces comes from plum or weight.
- Gold fills always take plum ink (`--gold-ink`) for AA contrast (~6:1) — this is the deliberate "gold foil" look, not white-on-gold.
- Plum fills always take near-white ink (`--ink-on-plum`, ~13:1).
- Body copy is charcoal on white/cream, never `--ink-soft` at body size — `--ink-soft` is for secondary/caption text only, and still clears ~5:1.

## Typography

- **Display (headings, hero, CTAs):** Space Grotesk Variable, weight 600–700.
- **Body:** Inter Variable, weight 400–500.
- Scale (fluid, ~1.25 ratio): display `clamp(2.6rem, 1.4rem+4.6vw, 5rem)` · h1 `…3.4rem` · h2 `…2.3rem` · h3 `…1.5rem` · lead `…1.32rem` · body `17px`.
- Display letter-spacing `-0.022em` (floor `-0.04em`).
- `text-wrap: balance` on h1–h3; `text-wrap: pretty` on paragraph copy.
- Body measure: 65–75ch max.
- Light text on plum sections gets +0.05–0.1 line-height.

## Layout & Components

- **Radius:** pills `999px` (CTAs/buttons). Cards/panels `18px`. Small elements `8–12px`.
- **Spacing:** base unit `4px`, scale `4/8/12/16/24/32/48/64/96/128` — varied per section for rhythm.
- **Containers:** `1200px` standard, `1360px` wide, gutter `clamp(20px,5vw,40px)`.
- **Grids:** `repeat(auto-fit, minmax(280px, 1fr))` for breakpoint-free rows.
- **Cards:** used only where they're the right affordance (opportunity cards, sub-brand cards, testimonials) — not the default answer for every section. Service listings (Services/Taxes/Property) use a divided text-row list instead of icon-card grids, for variety across the site.
- **Buttons:** primary = gold fill + plum ink; secondary = outline (ghost); on dark = ghost-light.

## Motion

- Ease-out-quint (`cubic-bezier(.22,1,.36,1)`) entrances, no bounce/elastic.
- Scroll reveals enhance an already-visible default (`.reveal` stays visible unless `html.js-motion` is set, which only happens client-side when motion is allowed).
- Staggered card reveals individually, not one uniform section fade.
- Full `prefers-reduced-motion: reduce` fallback (instant/crossfade) on every animation.
- Subtle ambient drift on the hero background image; marquee pattern available for a trust strip (both reduced-motion-guarded).

## Content Notes

- FAQ / service copy is written distinctly per service across Business Solutions, Tax & Accounting, and Property — no shared/duplicated descriptions.
- No Latin filler text anywhere in shipped copy.
- Testimonials use two sourced, named results (Christine — $2K–$3K refunds; Breck — six-figure practice) plus representative client quotes with no fabricated dollar amounts.
