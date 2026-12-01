/**
 * Hawaii General Excise Tax (GET) filing calendar — deterministic, no advice.
 *
 * Sources (verified 2026-12-01), Hawaii Department of Taxation:
 * - Form G-45 instructions (files.hawaii.gov/tax/forms/current/g45ins.pdf):
 *   · G-45 is due on the 20th of the month after the filing period ends.
 *   · "You must file a Form G-45 even if you do not have any gross income to report for the period."
 *   · "If the total tax liability for the year does not exceed $100, the taxpayer is not required
 *     to file periodic returns." The annual G-49 is still required.
 *   · "If the prescribed due date falls on a Saturday, Sunday, or legal holiday, file by the next
 *     regular business day."
 *   · Monthly if > $4,000 GET a year; quarterly allowed at ≤ $4,000; semiannual at ≤ $2,000.
 * - G-49 is due the 20th day of the 4th month after the tax year closes (April 20, calendar year).
 *
 * Weekends are rolled forward here. State legal holidays are NOT computed — the UI says to
 * confirm exact dates in Hawaii Tax Online.
 */

export type GetFrequency = 'monthly' | 'quarterly' | 'semiannual';

export interface GetDeadline {
  form: 'G-45' | 'G-49';
  label: string;
  /** Statutory date (always the 20th). */
  nominal: Date;
  /** Date to file by after rolling a weekend forward to Monday. */
  due: Date;
  /** True when `due` differs from `nominal`. */
  shifted: boolean;
}

export interface GetDeadlineOptions {
  /** Total GET for the year will be $100 or less: periodic G-45s are not required, only the G-49. */
  lowLiability?: boolean;
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** Period-end months (0-indexed) for each filing frequency. */
const PERIOD_END_MONTHS: Record<GetFrequency, number[]> = {
  monthly: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
  quarterly: [2, 5, 8, 11],
  semiannual: [5, 11],
};

const PERIOD_LENGTH: Record<GetFrequency, number> = { monthly: 1, quarterly: 3, semiannual: 6 };

export const GET_FREQUENCY_LABELS: Record<GetFrequency, string> = {
  monthly: 'Monthly',
  quarterly: 'Quarterly',
  semiannual: 'Twice a year (semiannual)',
};

function periodLabel(freq: GetFrequency, year: number, endMonth: number): string {
  const startMonth = endMonth - PERIOD_LENGTH[freq] + 1;
  if (startMonth === endMonth) return `${MONTHS[endMonth]} ${year}`;
  return `${MONTHS[startMonth]}–${MONTHS[endMonth]} ${year}`;
}

function startOfDay(d: Date): Date {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

/** Roll Saturday/Sunday forward to Monday. Holidays are not handled. */
export function nextWeekday(d: Date): Date {
  const day = d.getDay();
  if (day === 6) return new Date(d.getFullYear(), d.getMonth(), d.getDate() + 2);
  if (day === 0) return new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1);
  return d;
}

function deadline(form: GetDeadline['form'], label: string, nominal: Date): GetDeadline {
  const due = nextWeekday(nominal);
  return { form, label, nominal, due, shifted: due.getTime() !== nominal.getTime() };
}

/** Every GET deadline for tax years `fromYear`..`toYear`, unsorted. */
export function getDeadlinesForYears(
  freq: GetFrequency,
  fromYear: number,
  toYear: number,
  opts: GetDeadlineOptions = {}
): GetDeadline[] {
  const out: GetDeadline[] = [];
  for (let y = fromYear; y <= toYear; y++) {
    if (!opts.lowLiability) {
      for (const m of PERIOD_END_MONTHS[freq]) {
        // JS rolls month 12 into January of the next year.
        out.push(
          deadline(
            'G-45',
            `Periodic return (G-45) for ${periodLabel(freq, y, m)}`,
            new Date(y, m + 1, 20)
          )
        );
      }
    }
    out.push(deadline('G-49', `Annual return (G-49) for ${y}`, new Date(y + 1, 3, 20)));
  }
  return out;
}

/** The next `count` GET deadlines whose file-by date is on or after `today`. */
export function nextGetDeadlines(
  today: Date,
  freq: GetFrequency,
  count = 3,
  opts: GetDeadlineOptions = {}
): GetDeadline[] {
  const t = startOfDay(today);
  return getDeadlinesForYears(freq, t.getFullYear() - 1, t.getFullYear() + 1, opts)
    .filter((d) => d.due >= t)
    .sort((a, b) => a.due.getTime() - b.due.getTime())
    .slice(0, count);
}

export function formatDue(d: Date): string {
  return d.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}
