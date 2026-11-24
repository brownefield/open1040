import Link from 'next/link';

export function HexBadge() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true">
      <polygon
        points="18,2 32,10 32,26 18,34 4,26 4,10"
        fill="#B07F35"
        stroke="#2A241D"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <text
        x="18"
        y="22.5"
        textAnchor="middle"
        fontFamily="Source Serif 4, Georgia, serif"
        fontWeight="700"
        fontSize="12"
        fill="#FBF8F1"
      >
        TC
      </text>
    </svg>
  );
}

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b-2 border-tc-ink bg-tc-cream/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5">
        <Link href="/" className="flex items-center gap-2.5" aria-label="TaxClarity home">
          <HexBadge />
          <span className="font-display text-lg font-semibold">TaxClarity</span>
        </Link>
        <nav className="flex items-center gap-5">
          <Link
            href="/#preparers"
            className="hidden text-sm font-medium text-tc-muted hover:text-tc-ink sm:inline"
          >
            For preparers
          </Link>
          <Link href="/prepare" className="tc-pill-primary px-4 py-2 text-sm">
            Check readiness
          </Link>
        </nav>
      </div>
    </header>
  );
}
