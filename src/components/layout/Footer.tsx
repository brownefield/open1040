import Link from 'next/link';
import { APP_NAME, APP_VERSION, DISCLAIMERS, LEGAL_ENTITY } from '@/lib/constants';

export function Footer() {
  return (
    <footer className="border-t border-navy-100 bg-navy-50 mt-auto" role="contentinfo">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-5 sm:py-6">
        <p className="text-xs text-navy-400 leading-relaxed mb-3">{DISCLAIMERS.notTaxAdvice}</p>
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-navy-300">
          <span>
            {APP_NAME} v{APP_VERSION} · A <span className="text-navy-400">{LEGAL_ENTITY.name}</span>{' '}
            project · MIT License
          </span>
          <nav className="flex gap-3" aria-label="Legal links">
            <Link
              href="/terms"
              className="hover:text-navy-500 transition-colors underline-offset-2 hover:underline"
            >
              Terms of Use
            </Link>
            <Link
              href="/privacy"
              className="hover:text-navy-500 transition-colors underline-offset-2 hover:underline"
            >
              Privacy
            </Link>
            <a
              href="https://github.com/brownefield/open1040"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-navy-500 transition-colors"
            >
              GitHub
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
