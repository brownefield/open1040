'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  nextGetDeadlines,
  formatDue,
  GET_FREQUENCY_LABELS,
  type GetFrequency,
} from '@/lib/hawaiiGet';

type Choice = GetFrequency | 'unsure' | '';

const CHOICES: { value: Choice; label: string }[] = [
  { value: 'semiannual', label: 'Twice a year' },
  { value: 'quarterly', label: 'Quarterly' },
  { value: 'monthly', label: 'Monthly' },
  { value: 'unsure', label: 'Not sure' },
];

export default function Finder() {
  const [choice, setChoice] = useState<Choice>('');
  const [lowLiability, setLowLiability] = useState(false);

  const deadlines = useMemo(() => {
    if (!choice || choice === 'unsure') return [];
    return nextGetDeadlines(new Date(), choice, lowLiability ? 2 : 4, { lowLiability });
  }, [choice, lowLiability]);

  return (
    <div className="tc-card p-6 pl-8 sm:p-8 sm:pl-10">
      <span className="tc-bar bg-tc-honey" aria-hidden="true" />

      <fieldset>
        <legend className="tc-label">1 · How often do you file GET?</legend>
        <div className="mt-3 flex flex-wrap gap-2" role="radiogroup">
          {CHOICES.map((c) => {
            const on = choice === c.value;
            return (
              <button
                key={c.value}
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => setChoice(c.value)}
                className={`rounded-full border-2 border-tc-ink px-4 py-2 text-sm font-semibold transition-colors ${
                  on ? 'bg-tc-ink text-tc-paper' : 'bg-transparent text-tc-ink hover:bg-tc-cream'
                }`}
              >
                {c.label}
              </button>
            );
          })}
        </div>
      </fieldset>

      <label className="mt-6 flex cursor-pointer items-start gap-3 text-[15px] leading-relaxed">
        <input
          type="checkbox"
          checked={lowLiability}
          onChange={(e) => setLowLiability(e.target.checked)}
          className="mt-1 h-5 w-5 accent-[#B07F35]"
        />
        <span>
          <span className="font-semibold">
            2 · My total GET for the whole year will be $100 or less
          </span>
          <span className="block text-sm text-tc-muted">
            For example, no business income yet. At Oʻahu’s 4.5% rate, $100 of GET is about $2,200
            of gross income.
          </span>
        </span>
      </label>

      <div className="mt-8 border-t border-tc-line pt-6" aria-live="polite">
        {!choice && (
          <p className="text-[15px] text-tc-muted">
            Pick how often you file to see your next due dates.
          </p>
        )}

        {choice === 'unsure' && (
          <div className="space-y-3 text-[15px] leading-relaxed text-tc-muted">
            <p className="font-display text-xl font-semibold text-tc-ink">
              Here’s how to find out.
            </p>
            <p>
              Log in to <strong className="text-tc-ink">Hawaii Tax Online</strong>{' '}
              (hitax.hawaii.gov) and open your General Excise account — it shows your filing
              frequency and every period due. Your license letter shows it too.
            </p>
            <p>As a rule of thumb, from the state’s G-45 instructions:</p>
            <ul className="space-y-1 pl-4">
              <li>• Twice a year if you’ll pay $2,000 or less in GET a year</li>
              <li>• Quarterly if $4,000 or less</li>
              <li>• Monthly if more than $4,000</li>
            </ul>
          </div>
        )}

        {deadlines.length > 0 && (
          <>
            <p className="tc-label">
              Your next due dates · {GET_FREQUENCY_LABELS[choice as GetFrequency]}
              {lowLiability ? ' · $100 or less' : ''}
            </p>
            <ul className="mt-4 space-y-3">
              {deadlines.map((d) => (
                <li
                  key={d.label}
                  className={`flex flex-col gap-1 border-l-4 pl-4 sm:flex-row sm:items-baseline sm:justify-between ${
                    d.form === 'G-49' ? 'border-tc-slate' : 'border-tc-sage'
                  }`}
                >
                  <span className="text-[15px]">{d.label}</span>
                  <span className="text-right">
                    <strong className="whitespace-nowrap font-display text-lg">
                      {formatDue(d.due)}
                    </strong>
                    {d.shifted && (
                      <span className="block text-xs text-tc-muted">
                        The 20th is a weekend, so it moves to Monday
                      </span>
                    )}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm leading-relaxed text-tc-muted">
              {lowLiability
                ? 'With $100 or less in GET for the year, the state doesn’t require the periodic G-45 returns — but the annual G-49 is still required.'
                : 'A G-45 is due every period, even when you earned nothing — file a $0 return.'}{' '}
              If a date lands on a state holiday, it moves to the next business day. Confirm in
              Hawaii Tax Online.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/prepare" className="tc-pill-primary">
                Get ready for tax season
              </Link>
              <a href="#zero-return" className="tc-pill-secondary">
                How to file $0
              </a>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
