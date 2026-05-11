import { describe, expect, it } from 'vitest';
import { safeStringify } from './utils';

describe('safeStringify', () => {
  it('preserves repeated object references in different branches', () => {
    const output = { result: 3 };
    const value = {
      context: {
        step: {
          output,
        },
      },
      result: output,
    };

    expect(JSON.parse(safeStringify(value))).toEqual({
      context: {
        step: {
          output: { result: 3 },
        },
      },
      result: { result: 3 },
    });
  });

  it('removes circular references', () => {
    const value: Record<string, unknown> = { id: 'root' };
    value.self = value;

    expect(JSON.parse(safeStringify(value))).toEqual({ id: 'root' });
  });
});
