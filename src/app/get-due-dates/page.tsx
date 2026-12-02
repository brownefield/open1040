import type { Metadata } from 'next';
import Link from 'next/link';
import Finder from './Finder';

export const metadata: Metadata = {
  title: 'Hawaii GET Due Date Finder — When Is My General Excise Tax Due?',
  description:
    'Free tool: pick how often you file Hawaii General Excise Tax and see your next G-45 and G-49 due dates, plus how to file a $0 return.',
  alternates: { canonical: '/get-due-dates' },
};

const G45_INSTRUCTIONS = 'https://files.hawaii.gov/tax/forms/current/g45ins.pdf';
const HTO = 'https://hitax.hawaii.gov';

const FAQ: { q: string; a: string }[] = [
  {
    q: 'When are Hawaii GET returns due?',
    a: 'Periodic returns (Form G-45) are due on the 20th of the month after the filing period ends. The annual return (Form G-49) is due April 20 for calendar-year filers. If a due date falls on a Saturday, Sunday, or state holiday, you file by the next business day.',
  },
  {
    q: 'Do I have to file if I made $0?',
    a: 'Usually, yes. The state’s G-45 instructions say you must file a G-45 even if you have no gross income for the period. One exception: if your total GET for the whole year is $100 or less, periodic G-45 returns aren’t required — but the annual G-49 still is.',
  },
  {
    q: 'How often do I file?',
    a: 'Monthly if you’ll pay more than $4,000 in GET a year. You may file quarterly at $4,000 or less, or twice a year (semiannually) at $2,000 or less. Your Hawaii Tax Online account shows your assigned frequency.',
  },
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
};

function HexBadge() {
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

export default function GetDueDatesPage() {
  return (
    <div className="min-h-screen bg-tc-cream font-body text-tc-ink">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header className="sticky top-0 z-40 border-b-2 border-tc-ink bg-tc-cream/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-3xl items-center justify-between px-5">
          <Link href="/" className="flex items-center gap-2.5" aria-label="TaxClarity home">
            <HexBadge />
            <span className="font-display text-lg font-semibold">TaxClarity</span>
          </Link>
          <Link href="/prepare" className="tc-pill-primary px-4 py-2 text-sm">
            Check readiness
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-5 pb-20 pt-12 sm:pt-16">
        <p className="tc-label">Free tool · Hawaii General Excise Tax</p>
        <h1 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
          When is my GET due?
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-tc-muted">
          Pick how often you file. See your next due dates — and what to do when you earned nothing.
        </p>

        <div className="mt-10">
          <Finder />
        </div>

        {/* $0 return */}
        <section id="zero-return" className="mt-16 scroll-mt-24">
          <p className="tc-label">Step by step</p>
          <h2 className="mt-3 font-display text-3xl font-semibold">How to file a $0 GET return</h2>
          <ol className="mt-6 space-y-4">
            {[
              [
                'Log in to Hawaii Tax Online',
                'Go to hitax.hawaii.gov and sign in to the account tied to your GE license.',
              ],
              [
                'Open your General Excise account',
                'Find the period that’s due (it’s listed as a return to file).',
              ],
              ['Start the periodic return (G-45)', 'Choose to file the return for that period.'],
              [
                'Enter zero',
                'Per the state’s instructions, enter 0 in each column of your main business activity and on the “Total Taxes Due” line.',
              ],
              [
                'Submit and save the confirmation',
                'Keep the confirmation number with your records — your preparer may ask for it.',
              ],
            ].map(([title, body], i) => (
              <li key={title} className="flex gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-tc-ink bg-tc-paper font-display font-semibold">
                  {i + 1}
                </span>
                <div>
                  <p className="font-semibold">{title}</p>
                  <p className="mt-0.5 text-[15px] leading-relaxed text-tc-muted">{body}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-sm text-tc-muted">
            Screens change from time to time — if a step looks different, follow the prompts in{' '}
            <a href={HTO} className="font-semibold text-tc-ink underline underline-offset-4">
              Hawaii Tax Online
            </a>
            .
          </p>
        </section>

        {/* FAQ */}
        <section className="mt-16">
          <p className="tc-label">Common questions</p>
          <div className="mt-6 space-y-6">
            {FAQ.map((f) => (
              <div key={f.q} className="border-l-2 border-tc-honey pl-5">
                <h3 className="font-display text-xl font-semibold">{f.q}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-tc-muted">{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="tc-card mt-16 p-7 pl-9 sm:p-10 sm:pl-12">
          <span className="tc-bar bg-tc-sage" aria-hidden="true" />
          <p className="tc-label">Next</p>
          <h2 className="mt-3 font-display text-3xl font-semibold">
            Getting ready for income taxes too?
          </h2>
          <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-tc-muted">
            Tax Readiness walks you through what you have and what’s missing — your GET included —
            and gives you a clean summary to send your preparer. Free, and nothing is stored.
          </p>
          <Link href="/prepare" className="tc-pill-primary mt-6">
            Check My Tax Readiness
          </Link>
        </section>

        <div className="mt-12 rounded-2xl border border-tc-line px-5 py-4 text-sm leading-relaxed text-tc-muted">
          <strong className="text-tc-ink">Source:</strong> Hawaii Department of Taxation,{' '}
          <a href={G45_INSTRUCTIONS} className="underline underline-offset-4">
            Form G-45 instructions
          </a>
          . Dates are calculated, not official notices; state holidays aren’t included. TaxClarity
          is an organization and readiness tool and does not provide legal, accounting, or tax
          advice.
        </div>
      </main>

      <footer className="border-t-2 border-tc-ink">
        <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-4 px-5 py-8 text-sm text-tc-muted">
          <p>
            <span className="font-display font-semibold text-tc-ink">TaxClarity</span> · A
            Brownefield Holdings project
          </p>
          <nav className="flex gap-5">
            <Link href="/" className="hover:text-tc-ink">
              Home
            </Link>
            <Link href="/prepare" className="hover:text-tc-ink">
              Tax Readiness
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
