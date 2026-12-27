import { describe, it, expect } from 'vitest';
import { readFileSync } from 'fs';
import path from 'path';
import { ENHANCED_READER_MODEL, RETIRED_MODELS } from '@/services/ocr/model';

describe('Enhanced Reader model', () => {
  it('is not a model Anthropic has retired', () => {
    expect(RETIRED_MODELS).not.toContain(ENHANCED_READER_MODEL);
  });

  it('is the only model named in the API route', () => {
    const route = readFileSync(path.resolve(__dirname, '../../../src/app/api/ocr/extract/route.ts'), 'utf8');
    expect(route).toContain('ENHANCED_READER_MODEL');
    expect(route).not.toMatch(/model:\s*['"]claude-/);
  });
});
