// Brand mark: a data-room folder with a lime index tab and filed sheets showing. Decorative only; replaces the
// number box the agency sites used to share.
export function SiteMark({ className = '' }: Readonly<{ className?: string }>) {
  return (
    <span className={`site-mark ${className}`.trim()} aria-hidden="true">
      <svg viewBox="0 0 48 48" focusable="false">
        <path className="mk-tab" d="M4 10 H18 L22 15 H4 Z" />
        <rect className="mk-sheet" x="9" y="12" width="30" height="18" rx="1.5" />
        <line className="mk-sheet-line" x1="13" y1="17" x2="33" y2="17" />
        <line className="mk-sheet-line" x1="13" y1="21" x2="27" y2="21" />
        <path className="mk-folder" d="M4 15 H44 V40 H4 Z" />
        <rect className="mk-label" x="10" y="27" width="16" height="6" />
      </svg>
    </span>
  );
}
