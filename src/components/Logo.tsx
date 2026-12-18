/** Redrawn from The Landmark's hoarding. Swap for the client's original vector when they send it. */
export function Mark({ h = 34 }: { h?: number }) {
  return (
    <svg width={(h * 136) / 170} height={h} viewBox="0 0 136 170" fill="currentColor" aria-hidden="true">
      <path d="M0 170V46L36 8L76 40V52H40V170Z" />
      <path d="M40 66H76V78H40ZM40 90H76V102H40ZM40 114H76V126H40ZM40 138H136V150H40ZM40 158H136V170H40Z" />
    </svg>
  );
}
export default function Logo({ h = 34 }: { h?: number }) {
  return (
    <span className="logo"><Mark h={h} /><span className="logo__word"><b>THE LANDMARK</b><small>DEVELOPERS</small></span></span>
  );
}
