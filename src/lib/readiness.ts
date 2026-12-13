// ============================================================
// TaxClarity — Tax Readiness helpers
// Pure functions used by /prepare so the rules can be tested.
// ============================================================

export interface IncomeEntry {
  /** '1099-NEC' | '1099-K' | '1099-MISC' | 'Invoice' | '' */
  type: string;
  amount: string;
}

const toNumber = (s: string) => parseFloat(String(s).replace(/[^0-9.]/g, '')) || 0;

/**
 * A Form 1099-K reports gross card and payment-app receipts. The same payment
 * often also appears on an invoice or a 1099-NEC, and the IRS tells taxpayers
 * to reconcile the 1099-K against their other records:
 * https://www.irs.gov/businesses/understanding-your-form-1099-k
 *
 * TaxClarity cannot tell whether two entries are the same payment, so whenever
 * a 1099-K sits next to any other 1099 or invoice entry the total is flagged
 * as not reconciled instead of being presented as income.
 */
export function has1099KOverlapRisk(entries: IncomeEntry[]): boolean {
  const withAmount = entries.filter(e => toNumber(e.amount) > 0);
  const has1099K = withAmount.some(e => e.type === '1099-K');
  const hasOther = withAmount.some(e => e.type !== '1099-K');
  return has1099K && hasOther;
}

export const OVERLAP_1099K_WARNING =
  'A 1099-K can include payments you also listed as an invoice or another 1099. This total adds every entry as typed and may count the same payment twice. Count each payment once, and ask your preparer to reconcile the 1099-K against your records.';

export const OVERLAP_1099K_QUESTION =
  'My 1099-K may overlap with invoices or other 1099s I listed. Can we reconcile them so each payment is counted once?';

// ── Email draft ──────────────────────────────────────────────

/** mailto bodies over about 1,800 characters get cut off by some mail apps. */
export const MAIL_BODY_LIMIT = 1800;

/**
 * A mailto link can only carry a subject and a plain-text body (RFC 6068).
 * It cannot attach a file, so the note must never say that one is attached.
 */
export const MAIL_SHORTENED_NOTE =
  '[Shortened to fit an email. Nothing is attached yet: use "Save as PDF" on the summary page and attach that file, or use "Copy text" to paste the full summary.]';

export function buildMailBody(summaryText: string): string {
  if (summaryText.length <= MAIL_BODY_LIMIT) return summaryText;
  const room = MAIL_BODY_LIMIT - MAIL_SHORTENED_NOTE.length - 2;
  return summaryText.slice(0, room) + '\n\n' + MAIL_SHORTENED_NOTE;
}
