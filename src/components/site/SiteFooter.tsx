import Link from 'next/link';

const GITHUB_URL = 'https://github.com/brownefield/open1040';
const OT_URL = 'https://overtime.taxclarity.io';

export function SiteFooter() {
  return (
    <footer className="border-t-2 border-tc-ink">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-5 py-8 sm:flex-row sm:items-start sm:justify-between">
        <p className="text-sm text-tc-muted">
          <span className="font-display font-semibold text-tc-ink">TaxClarity</span> · A Brownefield
          Holdings project · MIT License
          <br />
          <span className="text-xs">Not tax, legal or financial advice.</span>
        </p>
        <div className="flex flex-col gap-3 text-sm text-tc-muted sm:items-end">
          <nav className="flex flex-wrap gap-5" aria-label="Tools">
            <Link href="/prepare" className="hover:text-tc-ink">
              Tax Readiness
            </Link>
            <Link href="/get-due-dates" className="hover:text-tc-ink">
              GET Due Dates
            </Link>
            <Link href="/open1040" className="hover:text-tc-ink">
              Open1040
            </Link>
            <a href={OT_URL} className="hover:text-tc-ink">
              Overtime
            </a>
            <a href={GITHUB_URL} target="_blank" rel="noreferrer" className="hover:text-tc-ink">
              GitHub
            </a>
          </nav>
          <nav className="flex flex-wrap gap-5" aria-label="About and legal">
            <Link href="/about" className="hover:text-tc-ink">
              About
            </Link>
            <Link href="/privacy" className="hover:text-tc-ink">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-tc-ink">
              Terms
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
