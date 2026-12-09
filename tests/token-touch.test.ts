import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import tokensCss from '../src/styles/tokens.css?raw';

const FONT_TOKENS = ['12', '13', '14'] as const;

let style: HTMLStyleElement;
let probe: HTMLDivElement;

const fontSizeOf = (token: string): string => {
  probe.style.fontSize = `var(--uilo-font-size-${token})`;
  return getComputedStyle(probe).fontSize;
};

const lengthOf = (token: string): string => {
  probe.style.width = `var(${token})`;
  return getComputedStyle(probe).width;
};

beforeEach(() => {
  style = document.createElement('style');
  style.textContent = tokensCss;
  document.head.append(style);
  probe = document.createElement('div');
  document.body.append(probe);
});

afterEach(() => {
  style.remove();
  probe.remove();
  delete document.documentElement.dataset.uiloTouch;
  delete document.documentElement.dataset.uiloMobile;
  document.documentElement.style.removeProperty('font-size');
});

describe('触屏字号刻度', () => {
  it('桌面保持紧凑字号', () => {
    expect(FONT_TOKENS.map(fontSizeOf)).toEqual(['12px', '13px', '14px']);
  });

  it('触屏小字号各提升一档', () => {
    document.documentElement.dataset.uiloTouch = '';
    expect(FONT_TOKENS.map(fontSizeOf)).toEqual(['13px', '14px', '16px']);
  });

  it('关闭移动增强后回到桌面字号', () => {
    document.documentElement.dataset.uiloTouch = '';
    document.documentElement.dataset.uiloMobile = 'off';
    expect(FONT_TOKENS.map(fontSizeOf)).toEqual(['12px', '13px', '14px']);
  });

  it('字号跟随根字号，布局保持 px', () => {
    document.documentElement.dataset.uiloTouch = '';
    document.documentElement.style.fontSize = '20px';
    expect(fontSizeOf('13')).toBe('17.5px');
    expect(lengthOf('--uilo-size-240')).toBe('240px');
  });

  it('触屏控件高度为 44px，输入字号不低于 16px', () => {
    document.documentElement.dataset.uiloTouch = '';
    expect(lengthOf('--uilo-control-height-touch')).toBe('44px');
    expect(fontSizeOf('input-md')).toBe('16px');
  });
});
