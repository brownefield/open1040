import { describe, it, expect } from 'vitest';
import {
  has1099KOverlapRisk,
  buildMailBody,
  MAIL_BODY_LIMIT,
  MAIL_SHORTENED_NOTE,
} from '@/lib/readiness';

describe('1099-K overlap flag', () => {
  it('flags the same $1,000 receipt entered as an invoice and on a 1099-K', () => {
    expect(
      has1099KOverlapRisk([
        { type: 'Invoice', amount: '1000' },
        { type: '1099-K', amount: '$1,000' },
      ])
    ).toBe(true);
  });

  it('flags a 1099-K next to a 1099-NEC', () => {
    expect(
      has1099KOverlapRisk([
        { type: '1099-NEC', amount: '5000' },
        { type: '1099-K', amount: '5000' },
      ])
    ).toBe(true);
  });

  it('does not flag when there is no 1099-K', () => {
    expect(
      has1099KOverlapRisk([
        { type: 'Invoice', amount: '1000' },
        { type: '1099-NEC', amount: '1000' },
      ])
    ).toBe(false);
  });

  it('does not flag 1099-K entries on their own', () => {
    expect(
      has1099KOverlapRisk([
        { type: '1099-K', amount: '1000' },
        { type: '1099-K', amount: '2000' },
      ])
    ).toBe(false);
  });

  it('ignores entries with no amount', () => {
    expect(
      has1099KOverlapRisk([
        { type: 'Invoice', amount: '' },
        { type: '1099-K', amount: '1000' },
      ])
    ).toBe(false);
  });
});

describe('email draft body', () => {
  it('sends a short summary unchanged', () => {
    expect(buildMailBody('short summary')).toBe('short summary');
  });

  it('never claims an attachment when the summary is shortened', () => {
    const body = buildMailBody('x'.repeat(1801));
    expect(body).not.toMatch(/attached as PDF/i);
    expect(body).toContain('Nothing is attached');
    expect(body.endsWith(MAIL_SHORTENED_NOTE)).toBe(true);
  });

  it('keeps a shortened body within the limit', () => {
    expect(buildMailBody('x'.repeat(5000)).length).toBeLessThanOrEqual(MAIL_BODY_LIMIT);
  });

  it('keeps a body exactly at the limit whole', () => {
    const text = 'y'.repeat(MAIL_BODY_LIMIT);
    expect(buildMailBody(text)).toBe(text);
  });
});
