// ============================================================
// Open1040 — Enhanced Reader model
//
// The one place the Anthropic model for the optional W-2 reader is named.
// Anthropic retires models on a published schedule and requests to a retired
// model fail, so check this against the list before each filing season:
// https://platform.claude.com/docs/en/about-claude/model-deprecations
//
// claude-sonnet-4-20250514 (used until Dec 2026) was retired June 15, 2026.
// claude-sonnet-5-5 is Anthropic's named replacement; listed as active until
// at least September 28, 2027.
// ============================================================

export const ENHANCED_READER_MODEL = 'claude-sonnet-5-5';

/** Model IDs Anthropic has retired. Requests to these fail. */
export const RETIRED_MODELS = [
  'claude-sonnet-4-20250514',
  'claude-sonnet-4-5-20250929',
  'claude-3-7-sonnet-20250219',
  'claude-opus-4-20250514',
  'claude-opus-4-1-20250805',
  'claude-3-5-haiku-20241022',
  'claude-3-haiku-20240307',
];
