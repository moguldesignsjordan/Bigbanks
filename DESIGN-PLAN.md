# Big Banks Biz — Design Plan

> Consolidated plan that reconciles `DESIGN.md` + `PRODUCT.md` (original brief) with the
> expanded **Design Direction** (plum/gold palette, full sitemap, 4 pillars, sub-brands).
> Where this plan departs from `DESIGN.md`, the departure is flagged **⚑** for sign-off.

---

## 0. Decisions needing your sign-off ⚑

These are load-bearing choices I've made. Each is reversible; confirm or redirect.

1. **Palette pivot.** Adopt the new direction's **Plum `#4B1F3F` + Champagne Gold `#D4AF37` + Charcoal `#222` + White** (+ warm champagne tint), replacing the indigo/near-black "vault after hours" set in `DESIGN.md`. *Reason: explicit in the new direction.*
2. **Theme = light, whitespace-driven executive** (white/cream base) with **plum authority sections** and **gold accents** — not the all-dark base `DESIGN.md` described. *Reason: new direction asks for "clean, professional consulting-firm feel, plenty of whitespace, elegant, executive."*
3. **Gold buttons use dark plum ink, not white.** ⚑ overrides `DESIGN.md` ("accent fills take white text"). White-on-`#D4AF37` is ~2:1 contrast (fails AA even for large text); **plum-on-gold is ~6:1 and reads as premium "gold foil."** Mandatory for accessibility; also more on-brand for wealth/finance.
4. **Scope = full multi-page site** (9-item nav, 4 pillars, Opportunities hub w/ 6 sub-brands, Resources, Contact) built as a React SPA with React Router — not a single landing page.
5. **CTA handoff** still points externally to **freedompath.com** (booking/enrollment per `PRODUCT.md`). New CTAs from the direction (Book Consultation / Apply for Funding / View Opportunities / Register for Events) need real destination URLs when you have them — for now they route internally or to freedompath.com.
6. **Testimonials:** use the two sourced names/figures (Christine — $2K–$3K refunds; Breck — six-figure practice) plus 2–3 *representative* client quotes that carry **no fabricated dollar amounts**. Flagged so you can swap in real verified clients.

---

## 1. Brand & voice

- **Register:** brand/marketing (design IS the product).
- **Personality:** confident, ambitious, executive — "go-to resource for entrepreneurship, funding, business growth, media, and community empowerment." Earned through type scale, color commitment, real proof — **not** urgency tactics or dark patterns (`PRODUCT.md` principle 3).
- **One brand voice, many doors:** Business Solutions · Tax & Accounting · Property · Media (Uplift TV) · Opportunities ecosystem — one funnel, self-identify fast.
- **Proof over promises:** testimonials, named results, real programs surface prominently.
- **Ship real content, not placeholders** (`PRODUCT.md` principle 5 / content notes): distinct per-service copy, real FAQ answers, **no Latin filler**, **no duplicate descriptions**.

---

## 2. Color system

**Strategy: Committed → Drenched on key surfaces.** Plum carries authority (hero, dark sections, footer); gold is the flash (CTAs, emphasis, rules); white/cream is the spacious base. Gold is **never** body text on light (fails contrast) — only fills, graphics, or text on dark.

| Token | Value | Use |
|---|---|---|
| `--plum` | `#4B1F3F` | authority color — hero/section fills, primary headings on dark, link text on light |
| `--plum-deep` | `oklch(0.23 0.085 350)` | plum hover / deeper section |
| `--plum-900` | `oklch(0.17 0.062 350)` | near-black plum — footer/deepest |
| `--gold` | `#D4AF37` | CTA fill, rules, icon strokes, text on dark only |
| `--gold-deep` | `oklch(0.70 0.135 88)` | gold hover (AA-safe fill w/ plum ink) |
| `--charcoal` | `#222222` | body text on light |
| `--white` | `#FFFFFF` | base surface |
| `--cream` | `oklch(0.965 0.016 85)` | soft champagne section tint |
| `--ink-soft` | `oklch(0.42 0.012 350)` | secondary text (~5:1 on white) |
| `--gold-ink` | `var(--plum)` | **text on gold fills** (contrast-safe) |

**Contrast checks (WCAG AA):** charcoal on white ~16:1 · plum text on white ~13:1 · white on plum ~13:1 · **plum on gold ~6:1 ✓** · gold text on plum ~6:1 (large/emphasis only) · `--ink-soft` on white ~5:1. *(Gold text on white ~2:1 → never used.)*

> Implemented in `src/styles/tokens.css`.

---

## 3. Typography

- **Display:** Space Grotesk Variable, 600–700 — bold, modern, slight hustle edge. *(Kept from `DESIGN.md`; committed identity.)*
- **Body:** Inter Variable, 400–500 — neutral, highly legible; deliberate contrast vs. the display face.
- **Scale (fluid, ~1.25 ratio):** display `clamp(2.6rem, 1.4rem+4.6vw, 5rem)` (under the 6rem ceiling) · h1 `…3.4rem` · h2 `…2.3rem` · h3 `…1.5rem` · lead `…1.32rem` · body `17px`.
- Display letter-spacing `-0.022em` (floor `-0.04em`). `text-wrap: balance` on h1–h3, `pretty` on prose. Body measure 65–75ch.
- Light text on dark (plum) sections: +0.05–0.1 line-height.
- Loaded self-hosted via `@fontsource-variable/*` (no render-blocking external requests).

---

## 4. Information architecture

### Primary nav (9)
`Home` · `About` · `Meet the Team` · `Services` · `Taxes / Accounting` · `Property` · `Opportunities` · `Resources` · `Contact` — + persistent **Book Consultation** (gold) CTA.

### Routes / pages
- `/` **Home** — hero, 4 pillars, current opportunities, who we serve, about teaser, footer CTA.
- `/about` — mission, vision, story, impact.
- `/team` — leadership/culture (monogram avatars until real headshots).
- `/services` — Business Solutions: Development, Branding, Business Credit, Business Funding, LLC formation, Business Plans, Operations & Strategy, Marketing/Brand Strategy.
- `/taxes` — Tax Prep, Business Taxes, IRS Help & Resolution, Bookkeeping, Tax School, Become a Preparer.
- `/property` — Commercial Leasing, Atrium, Office Suites, Event Spaces, Lease Inquiry.
- `/opportunities` — **hub** for the ecosystem (sub-brands live here for now, each can later get its own site):
  Uplift TV · Pillow Talk · MODE Magazine · Brantley Foundation · Building Bridges & Hope · Groundbreakers.
- `/resources` — Funding Academy, Downloads/Templates, Blog, Events, Videos, News.
- `/contact` — Book Consultation, General Inquiry, Media Request, Partnership.

### Footer
Logo + tagline · Quick Links · Services · Resources · Connect (info@bigbanks.biz · Atlanta GA · socials) · gold **Book Consultation** · disclaimer line.

---

## 5. Homepage blueprint

1. **Hero** (plum, drenched) — headline **"Business Development · Funding · Media · Tax Strategy"**, subhead *"Helping entrepreneurs launch, grow, fund and promote their businesses."* City-skyline background image (Atlanta sunset) + plum gradient overlay. CTAs: **Book Consultation** (gold) · **Apply for Funding** (ghost-light) · **View Opportunities** (ghost-light).
2. **Core Solutions — 4 pillars** (white) — Business Solutions · Tax & Accounting · Property Management · Uplift TV. Custom SVG marks (gold/plum line icons, **not** identical icon-in-rounded-square cards). Each: distinct copy + "Learn more →" to its page.
3. **Current Opportunities** (cream) — horizontal scroll/carousel of event/casting/class/news cards (July Casting Call, Groundbreakers Network Event, Strategy Thursdays, House Band Auditions…). Photo-led cards.
4. **Who We Serve** (white) — Entrepreneurs · Business Owners · Investors · Creators · Communities — a clean row, not a card grid.
5. **About Big Banks** (split: text + image) — story, mission, impact; link to `/about`.
6. **Proof** (plum) — testimonials + named results (Christine, Breck). Credibility engine, surfaced high.
7. **Footer CTA band** (plum-900, drenched) — "Book · Apply · Connect · Follow."

*Anti-slop guardrails applied:* no tiny tracked uppercase eyebrow on every section (used ≤1× deliberately); no `01/02/03` numbering except where order is a real sequence; no identical icon card grids; no side-stripes; no gradient text; no glassmorphism-as-decoration; no hero-metric cliché (numbers live inside testimonial stories).

---

## 6. Layout & component system

- **Radius:** pills `999px` (CTAs) · cards/panels `18px` · small `8–12px`.
- **Spacing:** 4px base, scale `4/8/12/16/24/32/48/64/96/128`; section padding `clamp(64px,9vw,128px)`, varied for rhythm.
- **Containers:** `1200px` standard, `1360px` wide, gutter `clamp(20px,5vw,40px)`.
- **Grids:** `repeat(auto-fit, minmax(280px, 1fr))` for breakpoint-free rows.
- **Buttons:** primary = gold fill + plum ink; secondary = outline (ghost); on dark = ghost-light. Soft shadows, hover lift. `.btn` system in `base.css`.
- **Cards:** only where they're the right affordance (opportunities, testimonials) — not nested, not the default for every section.
- **z-index scale:** header 100 · overlay 400 · mobile-menu 500 · modal 600.

---

## 7. Motion

- Ease-out-quint (`cubic-bezier(.22,1,.36,1)`) entrances; no bounce/elastic.
- Scroll reveals **enhance an already-visible default** — `.reveal` stays visible unless `html.js-motion` is present (set inline only when motion allowed); full `prefers-reduced-motion: reduce` → instant/crossfade. *(Implemented in `motion.css` + inline script in `index.html`.)*
- Staggered card reveals individually, not one uniform section fade.
- Subtle ambient drift on hero accents; marquee for a trust strip (both reduced-motion-guarded).

---

## 8. Photography

Real, bold, diverse imagery (per direction). **All URLs verified against the Unsplash CDN (not guessed); only free-license photos used.** ⚑ final two pending verification.

| Slot | Status | Photo (Unsplash, free license) |
|---|---|---|
| Hero — city skyline | ✅ verified | `photo-1696892590514-45130ca048fd` (Atlanta skyline at sunset, Mark Stuckey) |
| About / Who We Serve | ✅ verified | `photo-1758518731706-be5d5230e5a5` (diverse business team, Vitaly Gariev) |
| Property / Atrium / Event Spaces | ✅ verified | `photo-1762246433130-ceb769b4bfe2` (modern atrium, Neon Wang) |
| Media / Uplift TV | ⚑ to verify (free) | candidates: `2WeAiVDJLlw`, `Eq_dtBylgoE`, `WHOV6YUpp28` (skip Unsplash+ `8lCUgMi3TMI`) |
| Community event / Groundbreakers | ⚑ to verify (free) | candidate: `nhxN9_O7xZY` |

CDN form: `https://images.unsplash.com/photo-{id}?auto=format&fit=crop&w=1600&q=80`.
Team page uses monogram avatars (no fabricated headshots). Alt text written in-brand voice.

---

## 9. Accessibility & inclusion

WCAG AA baseline: ≥4.5:1 body / ≥3:1 large text, full keyboard nav, visible gold focus rings, skip-link, `prefers-reduced-motion` everywhere, semantic landmarks, descriptive alt text, labeled form controls, honest microcopy. *(Per `PRODUCT.md` A11y section.)*

---

## 10. Tech stack & file structure

- **Vite + React 19 (JS/JSX) + React Router 7.** Self-hosted fonts (Fontsource). No CSS framework — hand-written token system.
- Dependency-light: **no** motion/animation library (custom IntersectionObserver reveal), custom SVG icons.

```
src/
  main.jsx              # entry, fonts, global CSS
  App.jsx               # router + layout
  data/content.js       # all copy + image map (single source of truth)
  styles/ tokens.css base.css motion.css
  components/
    Reveal.jsx  icons.jsx  Header.jsx  Footer.jsx
    sections/  (Hero, Pillars, Opportunities, Serve, About, Proof, CtaBand…)
  pages/ (Home, About, Team, Services, Taxes, Property, Opportunities, Resources, Contact)
```

---

## 11. Status

- ✅ Scaffold: Vite + React + Router config, `index.html` (SEO meta, reduced-motion inline script), entry.
- ✅ Design system: `tokens.css` (plum/gold), `base.css` (type, buttons, utilities), `motion.css` (reveals).
- ✅ This plan.
- ✅ All 5 images verified live on the Unsplash CDN (hero skyline, about/team, property atrium, media interview, community event).
- ✅ `content.js` — all copy + image map, single source of truth.
- ✅ Header (9-item nav + gold Book Consultation CTA, mobile menu via portal), Footer.
- ✅ Home sections: Hero, Pillars (custom SVG marks), Opportunities (scroll carousel), Serve, About teaser, Proof, CTA band.
- ✅ Remaining 8 pages: About, Team, Services, Taxes, Property, Opportunities (hub), Resources, Contact.
- ✅ `npm install` + dev server running; production build verified clean (`npm run build`).
- ✅ Screenshot QA (desktop 1440px + mobile 390px, all 9 routes) — found and fixed two real bugs:
  - Mobile menu was collapsing to header height instead of full viewport, because the header's `backdrop-filter` created a containing block for its `position: fixed` child. Fixed by portaling the mobile menu to `document.body`.
  - Property page's hero background photo was fully hidden behind the base plum gradient. Fixed by clearing `background` on `.page-hero--image`.
- ✅ `DESIGN.md` rewritten to match the shipped plum/gold implementation (previously documented the superseded indigo direction).

Site is feature-complete against this plan. Open items for a future pass: real team headshots (currently monogram avatars, per plan), a working booking/contact form backend (CTAs currently point to freedompath.com / mailto), and dedicated pages for Blog/Videos/News if those grow beyond the Resources hub.
