import { describe, expect, it } from 'vitest';

import tokensCss from '../src/styles/tokens.css?raw';
import { actionColorLinks } from '../src/token-meta';

type Theme = 'light' | 'dark';

interface Oklch {
  l: number;
  c: number;
  h: number;
}

const darkIndex = tokensCss.indexOf("[data-theme='dark']");
const lightCss = tokensCss.slice(0, darkIndex);
const darkCss = tokensCss.slice(darkIndex);
const DECLARATION = /(--uilo-[\w-]+)\s*:\s*([^;]+);/g;

const parseDeclarations = (css: string): Map<string, string> => {
  const declarations = new Map<string, string>();
  for (const match of css.matchAll(DECLARATION)) {
    const name = match[1];
    const value = match[2];
    if (!name || !value || declarations.has(name)) continue;
    declarations.set(name, value.replace(/\s+/g, ' ').trim());
  }
  return declarations;
};

const declarations: Record<Theme, Map<string, string>> = {
  light: parseDeclarations(lightCss),
  dark: parseDeclarations(darkCss),
};

const declaredValue = (name: string, theme: Theme): string =>
  declarations[theme].get(name) ?? declarations.light.get(name) ?? '';

const resolveToken = (name: string, theme: Theme): string => {
  const seen = new Set<string>();
  let current = name;
  for (;;) {
    if (seen.has(current)) throw new Error(`token 循环引用：${name}`);
    seen.add(current);
    const value = declarations[theme].get(current) ?? declarations.light.get(current);
    if (!value) throw new Error(`未定义的 token：${current}`);
    const reference = /^var\((--uilo-[\w-]+)\)$/.exec(value);
    if (!reference) return value;
    current = reference[1] ?? '';
  }
};

const parseOklch = (value: string): Oklch => {
  const match = /^oklch\(\s*([\d.]+)\s+([\d.]+)\s+([\d.]+)\s*\)$/.exec(value);
  if (!match) throw new Error(`不是 OKLCH 色值：${value}`);
  const [, l = '', c = '', h = ''] = match;
  return { l: Number(l), c: Number(c), h: Number(h) };
};

const toLinear = ({ l, c, h }: Oklch): [number, number, number] => {
  const radians = (h * Math.PI) / 180;
  const a = c * Math.cos(radians);
  const b = c * Math.sin(radians);
  const lCube = (l + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const mCube = (l - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const sCube = (l - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    Math.max(0, Math.min(1, 4.0767416621 * lCube - 3.3077115913 * mCube + 0.2309699292 * sCube)),
    Math.max(0, Math.min(1, -1.2684380046 * lCube + 2.6097574011 * mCube - 0.3413193965 * sCube)),
    Math.max(0, Math.min(1, -0.0041960863 * lCube - 0.7034186147 * mCube + 1.707614701 * sCube)),
  ];
};

const luminance = (color: Oklch): number => {
  const [red, green, blue] = toLinear(color);
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
};

const contrastRatio = (foreground: string, background: string, theme: Theme): number => {
  const first = luminance(parseOklch(resolveToken(foreground, theme)));
  const second = luminance(parseOklch(resolveToken(background, theme)));
  const lighter = Math.max(first, second);
  const darker = Math.min(first, second);
  return (lighter + 0.05) / (darker + 0.05);
};

const CONTRAST_PAIRS: readonly [Theme, string, string][] = [
  ['light', '--uilo-color-action-primary-fg', '--uilo-color-action-primary'],
  ['dark', '--uilo-color-action-primary-fg', '--uilo-color-action-primary'],
  ['light', '--uilo-color-action-subtle-fg', '--uilo-color-action-subtle'],
  ['dark', '--uilo-color-action-subtle-fg', '--uilo-color-action-subtle'],
  ['light', '--uilo-color-state-success-fg', '--uilo-color-state-success-bg'],
  ['dark', '--uilo-color-state-success-fg', '--uilo-color-state-success-bg'],
  ['light', '--uilo-color-state-warning-fg', '--uilo-color-state-warning-bg'],
  ['dark', '--uilo-color-state-warning-fg', '--uilo-color-state-warning-bg'],
  ['light', '--uilo-color-state-danger-fg', '--uilo-color-state-danger-bg'],
  ['dark', '--uilo-color-state-danger-fg', '--uilo-color-state-danger-bg'],
  ['light', '--uilo-color-state-info-fg', '--uilo-color-state-info-bg'],
  ['dark', '--uilo-color-state-info-fg', '--uilo-color-state-info-bg'],
  ['light', '--uilo-color-text-primary', '--uilo-color-bg-surface'],
  ['dark', '--uilo-color-text-primary', '--uilo-color-bg-surface'],
];

describe('默认主题对比度', () => {
  for (const [theme, foreground, background] of CONTRAST_PAIRS) {
    it(`${theme} 模式 ${foreground} 对 ${background} 不低于 4.5:1`, () => {
      expect(contrastRatio(foreground, background, theme)).toBeGreaterThanOrEqual(4.5);
    });
  }
});

describe('操作色与品牌色关系', () => {
  it('浅色操作色映射到品牌 700/800/900 档', () => {
    expect(declaredValue('--uilo-color-action-primary', 'light')).toBe(
      'var(--uilo-color-brand-700)',
    );
    expect(declaredValue('--uilo-color-action-primary-hover', 'light')).toBe(
      'var(--uilo-color-brand-800)',
    );
    expect(declaredValue('--uilo-color-action-primary-pressed', 'light')).toBe(
      'var(--uilo-color-brand-900)',
    );
    expect(declaredValue('--uilo-color-action-subtle-fg', 'light')).toBe(
      'var(--uilo-color-brand-800)',
    );
  });

  it('深色操作色映射到品牌 400/300/200 档', () => {
    expect(declaredValue('--uilo-color-action-primary', 'dark')).toBe(
      'var(--uilo-color-brand-400)',
    );
    expect(declaredValue('--uilo-color-action-primary-hover', 'dark')).toBe(
      'var(--uilo-color-brand-300)',
    );
    expect(declaredValue('--uilo-color-action-primary-pressed', 'dark')).toBe(
      'var(--uilo-color-brand-200)',
    );
    expect(declaredValue('--uilo-color-action-subtle-fg', 'dark')).toBe(
      'var(--uilo-color-brand-200)',
    );
  });

  it('联动元数据与浅色声明一致', () => {
    for (const link of actionColorLinks) {
      expect(declaredValue(link.child, 'light')).toBe(`var(${link.parent})`);
    }
  });

  it('状态色不引用品牌色', () => {
    for (const theme of ['light', 'dark'] as const) {
      for (const [name, value] of declarations[theme]) {
        if (name.startsWith('--uilo-color-state-')) expect(value).not.toContain('brand');
      }
    }
  });

  it('信息色与品牌色色相分离', () => {
    const brand = parseOklch(resolveToken('--uilo-color-brand-600', 'light'));
    const info = parseOklch(resolveToken('--uilo-color-blue-600', 'light'));
    expect(Math.abs(brand.h - info.h)).toBeGreaterThanOrEqual(10);
  });
});
