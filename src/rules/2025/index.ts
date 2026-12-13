// ============================================================
// Open1040 — Tax Year 2025 Rules
// All constants and calculation logic for the 2025 filing year.
//
// Sources:
//   - IRS Rev. Proc. 2024-40 (2025 tax year adjustments)
//   - IRS Form 1040 Instructions
//
// TODO: Verify all values against final IRS publications
//       before any real-world use. These are based on
//       publicly announced inflation-adjusted figures.
// ============================================================

import type {
  FilingStatus,
  TaxBracketResult,
  CalculationStep,
  CalculationResult,
  NormalizedReturnData,
} from '@/domain/types';

// ---- Constants ----

export const FILING_YEAR = 2025 as const;

/** Standard deduction by filing status for 2025 */
export const STANDARD_DEDUCTION: Record<FilingStatus, number> = {
  single: 15_750, // IRS Rev. Proc. 2024-40, confirmed on Form 1040 (2025)
  // TODO: Add other statuses when supported
  // married_filing_jointly: 30_000,
  // head_of_household: 22_500,
};

/**
 * Federal income tax brackets for 2025 — Single filer
 * Each entry: [lower bound (inclusive), upper bound (exclusive or null), marginal rate]
 *
 * Verified against IRS Rev. Proc. 2024-40 & OBBBA (July 2025).
 */
export const TAX_BRACKETS_SINGLE: [number, number | null, number][] = [
  [0, 11_925, 0.10],
  [11_925, 48_475, 0.12],
  [48_475, 103_350, 0.22],
  [103_350, 197_300, 0.24],
  [197_300, 250_525, 0.32],
  [250_525, 626_350, 0.35],
  [626_350, null, 0.37],
];

export const TAX_BRACKETS: Record<FilingStatus, [number, number | null, number][]> = {
  single: TAX_BRACKETS_SINGLE,
};

// ---- Calculation Functions ----

/**
 * Compute tax owed using progressive bracket system.
 * Returns both the total and a per-bracket breakdown.
 */
export function computeTaxByBrackets(
  taxableIncome: number,
  filingStatus: FilingStatus
): { total: number; brackets: TaxBracketResult[] } {
  const brackets = TAX_BRACKETS[filingStatus];
  if (!brackets) {
    throw new Error(`Unsupported filing status for 2025: ${filingStatus}`);
  }

  let remaining = Math.max(0, taxableIncome);
  let total = 0;
  const results: TaxBracketResult[] = [];

  for (const [bottom, top, rate] of brackets) {
    if (remaining <= 0) break;

    const bracketSize = top !== null ? top - bottom : Infinity;
    const taxableInBracket = Math.min(remaining, bracketSize);
    const taxForBracket = Math.round(taxableInBracket * rate * 100) / 100;

    results.push({
      bracketBottom: bottom,
      bracketTop: top,
      rate,
      taxableInBracket,
      taxForBracket,
    });

    total += taxForBracket;
    remaining -= taxableInBracket;
  }

  return { total: Math.round(total * 100) / 100, brackets: results };
}

/**
 * The IRS requires the Tax Table, not the bracket formula, when taxable income
 * is under $100,000 (Form 1040 instructions, line 16). $100,000 or more uses
 * the Tax Computation Worksheet, which is the bracket formula.
 */
export const TAX_TABLE_LIMIT = 100_000;

export type TaxMethod = 'tax_table' | 'tax_computation_worksheet';

/**
 * The Tax Table row a taxable income falls in: [at least, but less than].
 * Rows are $0-5, $5-15, $15-25, then $25 wide up to $3,000, then $50 wide.
 */
export function taxTableRow(taxableIncome: number): [number, number] {
  const ti = Math.max(0, taxableIncome);
  if (ti < 5) return [0, 5];
  if (ti < 15) return [5, 15];
  if (ti < 25) return [15, 25];
  const width = ti < 3_000 ? 25 : 50;
  const low = Math.floor(ti / width) * width;
  return [low, low + width];
}

/**
 * Tax from the 2025 IRS Tax Table. The IRS builds each row by applying the
 * rates to the middle of the row and rounding to the nearest dollar
 * (50 cents rounds up), so the result is a whole dollar and can differ from
 * the bracket formula by a few dollars.
 *
 * Checked against printed rows in IRS Publication 1040 (2025):
 *   $24,250-24,300 single = $2,675;  $11,900-11,950 = $1,193;  $3,000-3,050 = $303
 */
export function computeTaxFromTable(taxableIncome: number, filingStatus: FilingStatus): number {
  const [low, high] = taxTableRow(taxableIncome);
  if (low === 0) return 0; // the first row ($0-5) is printed as 0
  const midpoint = (low + high) / 2;
  const { total } = computeTaxByBrackets(midpoint, filingStatus);
  return Math.floor(total + 0.5);
}

/** Line 16: Tax Table under $100,000, Tax Computation Worksheet at or above. */
export function computeTax(
  taxableIncome: number,
  filingStatus: FilingStatus
): { total: number; method: TaxMethod; brackets: TaxBracketResult[]; tableRow: [number, number] | null } {
  const { total: bracketTotal, brackets } = computeTaxByBrackets(taxableIncome, filingStatus);
  if (Math.max(0, taxableIncome) < TAX_TABLE_LIMIT) {
    return {
      total: computeTaxFromTable(taxableIncome, filingStatus),
      method: 'tax_table',
      brackets,
      tableRow: taxTableRow(taxableIncome),
    };
  }
  return { total: bracketTotal, method: 'tax_computation_worksheet', brackets, tableRow: null };
}

/**
 * Full calculation pipeline for a normalized return.
 */
export function calculate2025(data: NormalizedReturnData): CalculationResult {
  const steps: CalculationStep[] = [];

  // Step 1: Total Income
  steps.push({
    label: 'Total Income',
    formula: 'Total Wages + Total Interest Income',
    inputs: {
      totalWages: data.totalWages,
      totalInterestIncome: data.totalInterestIncome,
    },
    result: data.totalIncome,
  });

  // Step 2: Standard Deduction
  const standardDeduction = STANDARD_DEDUCTION[data.filingStatus];
  steps.push({
    label: 'Standard Deduction',
    formula: `Standard deduction for ${data.filingStatus} filer in ${FILING_YEAR}`,
    inputs: { filingStatus: data.filingStatus, filingYear: FILING_YEAR },
    result: standardDeduction,
  });

  // Step 3: Taxable Income
  const taxableIncome = Math.max(0, data.totalIncome - standardDeduction);
  steps.push({
    label: 'Taxable Income',
    formula: 'max(0, Total Income - Standard Deduction)',
    inputs: { totalIncome: data.totalIncome, standardDeduction },
    result: taxableIncome,
  });

  // Step 4: Tax by brackets
  const { total: totalTax, brackets: taxByBracket, method: taxMethod, tableRow } = computeTax(
    taxableIncome,
    data.filingStatus
  );

  for (const b of taxByBracket) {
    steps.push({
      label: `Tax at ${(b.rate * 100).toFixed(0)}% bracket`,
      formula: `min(remaining taxable, bracket size) × ${(b.rate * 100).toFixed(0)}%`,
      inputs: {
        bracketBottom: b.bracketBottom,
        bracketTop: b.bracketTop ?? 'unlimited',
        taxableInBracket: b.taxableInBracket,
      },
      result: b.taxForBracket,
    });
  }

  steps.push({
    label: 'Total Federal Tax',
    formula:
      taxMethod === 'tax_table'
        ? `IRS ${FILING_YEAR} Tax Table, row $${tableRow![0].toLocaleString()} to $${tableRow![1].toLocaleString()}`
        : 'Tax Computation Worksheet (sum of tax from all brackets)',
    inputs: { bracketCount: taxByBracket.length, method: taxMethod },
    result: totalTax,
    notes:
      taxMethod === 'tax_table'
        ? 'The IRS requires the Tax Table under $100,000 of taxable income. It can differ from the bracket amounts above by a few dollars.'
        : undefined,
  });

  // Step 5: Refund or Amount Owed
  const refundOrOwed = Math.round((data.totalFederalWithheld - totalTax) * 100) / 100;
  steps.push({
    label: 'Refund or Amount Owed',
    formula: 'Total Federal Withheld - Total Tax',
    inputs: {
      totalFederalWithheld: data.totalFederalWithheld,
      totalTax,
    },
    result: refundOrOwed,
    notes: refundOrOwed >= 0
      ? 'Positive value means you may receive a refund.'
      : 'Negative value means you may owe additional tax.',
  });

  // Effective rate
  const effectiveRate =
    data.totalIncome > 0
      ? Math.round((totalTax / data.totalIncome) * 10000) / 10000
      : 0;

  return {
    filingYear: FILING_YEAR,
    filingStatus: data.filingStatus,
    totalWages: data.totalWages,
    totalInterestIncome: data.totalInterestIncome,
    totalIncome: data.totalIncome,
    standardDeduction,
    taxableIncome,
    taxByBracket,
    taxMethod,
    totalTax,
    totalWithheld: data.totalFederalWithheld,
    refundOrOwed,
    effectiveRate,
    steps,
    timestamp: new Date().toISOString(),
  };
}
