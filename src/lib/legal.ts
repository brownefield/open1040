// ============================================================
// TaxClarity — legal and contact details used on the
// Privacy, Terms and About pages.
//
// TODO(owner): confirm each value before these pages go live.
// These drafts are plain-language starting points, not legal review.
// ============================================================

export const SITE_LEGAL = {
  /** Legal name of the business that runs TaxClarity. Confirm the exact registered name. */
  entityName: 'Brownefield Holdings LLC',
  /** Public contact address. Taken from the existing homepage; confirm it is monitored. */
  contactEmail: 'hello@taxclarity.io',
  /** State whose laws govern the Terms. Confirm. */
  governingState: 'Hawaii',
  /** Shown as "Last updated" on Privacy and Terms. Change whenever the text changes. */
  lastUpdated: 'November 24, 2026',
} as const;
