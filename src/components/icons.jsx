/* ============================================================
   Custom line-art SVG marks. No off-the-shelf icon pack, no
   icon-in-rounded-square cards — each mark is its own composition.
   ============================================================ */

const base = {
  fill: 'none',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
};

export function ArrowIcon({ className = 'arrow', size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" className={className} aria-hidden="true">
      <path d="M2.5 8h10.6M8.4 3.2 13.1 8l-4.7 4.8" stroke="currentColor" {...base} strokeWidth={1.7} />
    </svg>
  );
}

export function MenuIcon({ size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" {...base} />
    </svg>
  );
}

export function CloseIcon({ size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 5l14 14M19 5 5 19" stroke="currentColor" {...base} />
    </svg>
  );
}

/* Pillar marks — 48px viewBox, stroke-only, no fills except accent dot */

export function SolutionsMark({ size = 48, className }) {
  // Ascending cornerstones — foundation being built, step by step.
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path d="M6 38h10V28H6z" stroke="currentColor" {...base} />
      <path d="M19 38h10V20H19z" stroke="currentColor" {...base} />
      <path d="M32 38h10V12H32z" stroke="currentColor" {...base} />
      <circle cx="37" cy="7" r="2.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function TaxMark({ size = 48, className }) {
  // A ledger sheet with a checked line — accuracy, resolved.
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path d="M13 6h16l8 8v28a1 1 0 0 1-1 1H13a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1Z" stroke="currentColor" {...base} />
      <path d="M29 6v8h8" stroke="currentColor" {...base} />
      <path d="M16 26h9M16 32h16" stroke="currentColor" {...base} />
      <path d="M27 24.5 30.5 28l7-8" stroke="currentColor" {...base} />
    </svg>
  );
}

export function PropertyMark({ size = 48, className }) {
  // An atrium: skylight roofline over two pillars.
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path d="M6 20 24 7l18 13" stroke="currentColor" {...base} />
      <path d="M10 20v20M38 20v20M6 41h36" stroke="currentColor" {...base} />
      <path d="M18 41V26h12v15" stroke="currentColor" {...base} />
    </svg>
  );
}

export function MediaMark({ size = 48, className }) {
  // Broadcast waves off a single mic point — Uplift TV.
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" className={className} aria-hidden="true">
      <circle cx="24" cy="26" r="4.4" fill="currentColor" stroke="none" />
      <path d="M15 26a9 9 0 0 1 18 0" stroke="currentColor" {...base} />
      <path d="M9 26a15 15 0 0 1 30 0" stroke="currentColor" {...base} opacity="0.55" />
      <path d="M17 40h14" stroke="currentColor" {...base} />
    </svg>
  );
}

export const pillarIcons = {
  solutions: SolutionsMark,
  tax: TaxMark,
  property: PropertyMark,
  media: MediaMark,
};

export function Logomark({ size = 34 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      <rect x="1" y="1" width="38" height="38" rx="9" fill="var(--plum)" />
      <path
        d="M13 12h9.4c3.4 0 5.8 1.9 5.8 5a4.4 4.4 0 0 1-3 4.3A4.7 4.7 0 0 1 29 26c0 3.3-2.6 5.4-6.2 5.4H13Zm4.6 3.5v5h4.4c2 0 3.2-.9 3.2-2.5s-1.2-2.5-3.2-2.5Zm0 8.4v5.5h5c2.2 0 3.5-1 3.5-2.75s-1.3-2.75-3.5-2.75Z"
        fill="var(--gold)"
      />
    </svg>
  );
}
