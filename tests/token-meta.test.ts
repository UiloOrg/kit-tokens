import { describe, expect, it } from 'vitest';

import tokensCss from '../src/styles/tokens.css?raw';
import { tokenMeta } from '../src/token-meta';

const darkIndex = tokensCss.indexOf("[data-theme='dark']");
const light = tokensCss.slice(0, darkIndex === -1 ? tokensCss.length : darkIndex);
const defined = new Set(
  [...light.matchAll(/^\s*(--uilo-[\w-]+)\s*:/gm)]
    .map((match) => match[1])
    .filter((name): name is string => Boolean(name)),
);

describe('token 元数据', () => {
  it('与 tokens.css 定义一致', () => {
    const names = tokenMeta.map((token) => token.name);
    expect(new Set(names).size).toBe(names.length);
    expect([...names].sort()).toEqual([...defined].sort());
  });

  it('每个 token 都有标签、默认值与分组', () => {
    for (const token of tokenMeta) {
      expect(token.labelZh.trim()).not.toBe('');
      expect(token.defaultValue.trim()).not.toBe('');
      expect(token.group.trim()).not.toBe('');
      expect(token.isColor).toBe(token.name.startsWith('--uilo-color-'));
    }
  });
});
