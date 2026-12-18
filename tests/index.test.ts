import { describe, expect, it } from 'vitest';

import * as tokens from '../src';

describe('入口导出', () => {
  it('导出主题与 token API 及 z-index 常量', () => {
    expect(typeof tokens.setTheme).toBe('function');
    expect(typeof tokens.setBrand).toBe('function');
    expect(typeof tokens.setTokens).toBe('function');
    expect(typeof tokens.applyTokens).toBe('function');
    expect(typeof tokens.getTheme).toBe('function');
    expect(typeof tokens.getSystemTheme).toBe('function');
    expect(typeof tokens.resolveTheme).toBe('function');
    expect(tokens.Z_LAYER_BASE.modal).toBe(3000);
    expect(tokens.Z_LAYER_SIZE).toBe(1000);
  });
});
