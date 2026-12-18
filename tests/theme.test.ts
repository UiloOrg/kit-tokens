import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { applyTokens, getTheme, resolveTheme, setBrand, setTheme, setTokens } from '../src/theme';

const listeners: (() => void)[] = [];
const media = {
  matches: false,
  addEventListener: (_: string, listener: () => void) => listeners.push(listener),
  removeEventListener: (_: string, listener: () => void) => {
    const index = listeners.indexOf(listener);
    if (index >= 0) listeners.splice(index, 1);
  },
};

beforeEach(() => {
  listeners.length = 0;
  media.matches = false;
  vi.stubGlobal('matchMedia', () => media);
});

afterEach(() => {
  vi.unstubAllGlobals();
  delete document.documentElement.dataset.theme;
  delete document.documentElement.dataset.themePreference;
  delete document.documentElement.dataset.brand;
  document.documentElement.removeAttribute('style');
});

describe('主题工具', () => {
  it('system 跟随系统深浅色', () => {
    expect(resolveTheme('system')).toBe('light');
    media.matches = true;
    expect(resolveTheme('system')).toBe('dark');
    expect(resolveTheme('light')).toBe('light');
  });

  it('setTheme 写入 data-theme 与偏好', () => {
    const changes: string[] = [];
    setTheme('dark', { onChange: (theme) => changes.push(theme) });
    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(document.documentElement.dataset.themePreference).toBe('dark');
    expect(changes).toEqual(['dark']);
    expect(getTheme()).toBe('dark');
  });

  it('system 模式监听系统变化并可取消', () => {
    const dispose = setTheme('system');
    expect(listeners).toHaveLength(1);
    media.matches = true;
    listeners[0]?.();
    expect(document.documentElement.dataset.theme).toBe('dark');
    dispose();
    expect(listeners).toHaveLength(0);
  });

  it('setBrand 设置与清除品牌', () => {
    setBrand('acme');
    expect(document.documentElement.dataset.brand).toBe('acme');
    setBrand(null);
    expect(document.documentElement.dataset.brand).toBeUndefined();
  });

  it('setTokens 支持逐项覆盖、reset 与移除', () => {
    setTokens({ 'color-action-primary': 'red', '--uilo-radius-md': '4px' });
    expect(document.documentElement.style.getPropertyValue('--uilo-color-action-primary')).toBe(
      'red',
    );
    expect(document.documentElement.style.getPropertyValue('--uilo-radius-md')).toBe('4px');
    setTokens({ 'color-action-primary': null });
    expect(document.documentElement.style.getPropertyValue('--uilo-color-action-primary')).toBe('');
    setTokens({ 'radius-lg': '2px' }, { reset: true });
    expect(document.documentElement.style.getPropertyValue('--uilo-radius-md')).toBe('');
    expect(document.documentElement.style.getPropertyValue('--uilo-radius-lg')).toBe('2px');
  });

  it('applyTokens 支持省略前缀并恢复', () => {
    const restore = applyTokens({ 'color-action-primary': 'oklch(0.5 0.2 260)' });
    expect(document.documentElement.style.getPropertyValue('--uilo-color-action-primary')).toBe(
      'oklch(0.5 0.2 260)',
    );
    restore();
    expect(document.documentElement.style.getPropertyValue('--uilo-color-action-primary')).toBe('');
  });

  it('getTheme 无偏好时读取 data-theme，未设置回退 light', () => {
    expect(getTheme()).toBe('light');
    document.documentElement.dataset.theme = 'dark';
    expect(getTheme()).toBe('dark');
  });
});
