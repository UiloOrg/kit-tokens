import {
  Z_LAYER_BASE,
  Z_LAYER_SIZE,
  applyTokens,
  getSystemTheme,
  getTheme,
  resolveTheme,
  setBrand,
  setTheme,
  setTokens,
} from '@uilo/kit-tokens';

import { actionColorLinks, tokenMeta } from '../../src/token-meta';

const output = (id: string): HTMLElement => {
  const element = document.getElementById(id);
  if (!element) throw new Error(`缺少元素 ${id}`);
  return element;
};

const write = (id: string, text: string): void => {
  const element = output(id);
  element.textContent = text;
  element.dataset.state = 'ready';
};

const resetRoot = (): void => {
  const root = document.documentElement;
  delete root.dataset.theme;
  delete root.dataset.themePreference;
  delete root.dataset.brand;
  delete root.dataset.uiloTouch;
  delete root.dataset.uiloMobile;
  root.removeAttribute('style');
};

const runMeta = (): string => {
  resetRoot();
  const root = document.documentElement;
  const light = getComputedStyle(root).getPropertyValue('--uilo-color-action-primary').trim();
  root.dataset.theme = 'dark';
  const dark = getComputedStyle(root).getPropertyValue('--uilo-color-action-primary').trim();

  const probe = document.createElement('div');
  probe.style.fontSize = 'var(--uilo-font-size-13)';
  probe.style.width = 'var(--uilo-control-height-touch)';
  document.body.append(probe);
  const desktopFont = getComputedStyle(probe).fontSize;
  root.dataset.uiloTouch = '';
  const touchFont = getComputedStyle(probe).fontSize;
  const touchHeight = getComputedStyle(probe).width;
  root.dataset.uiloMobile = 'off';
  const mobileOffFont = getComputedStyle(probe).fontSize;
  delete root.dataset.uiloTouch;
  delete root.dataset.uiloMobile;
  probe.remove();
  delete root.dataset.theme;

  const cssChecks = [
    light !== '',
    dark !== '',
    light !== dark,
    desktopFont === '13px',
    touchFont === '14px',
    touchHeight === '44px',
    mobileOffFont === '13px',
  ];
  const focusLink =
    actionColorLinks.find((link) => link.child === '--uilo-color-focus-ring')?.parent ?? '';
  const metaChecks = [
    tokenMeta.length > 0,
    tokenMeta.every(
      (token) => token.labelZh.trim() !== '' && token.defaultValue.trim() !== '',
    ),
    focusLink,
    Z_LAYER_BASE.base,
    Z_LAYER_BASE.floating,
    Z_LAYER_BASE.modal,
    Z_LAYER_BASE.feedback,
    Z_LAYER_SIZE,
  ];
  return `${cssChecks.join('|')}|${metaChecks.join('|')}`;
};

const themePreferenceChecks = (): string => {
  resetRoot();
  const root = document.documentElement;
  const key = 'uilo-e2e-theme';
  localStorage.removeItem(key);
  const changes: string[] = [];
  setTheme('dark', {
    onChange: (theme) => changes.push(theme),
    persistKey: key,
  });
  const darkStored = [
    root.dataset.theme,
    root.dataset.themePreference,
    localStorage.getItem(key),
    changes.join(','),
    getTheme(),
  ].join('|');

  setTheme('light', { onChange: (theme) => changes.push(theme) });
  const lightApplied = [
    root.dataset.theme,
    root.dataset.themePreference,
    changes.join(','),
    getTheme(),
  ].join('|');

  delete root.dataset.themePreference;
  delete root.dataset.theme;
  const fallbackLight = getTheme();
  root.dataset.theme = 'dark';
  const fallbackDark = getTheme();
  localStorage.removeItem(key);
  resetRoot();
  return [darkStored, lightApplied, fallbackLight, fallbackDark].join('|');
};

const brandChecks = (): string => {
  resetRoot();
  const root = document.documentElement;
  const host = document.createElement('div');
  setTheme('dark', { root: host });
  const customRoot = `${host.dataset.theme}|${getTheme(host)}`;
  setBrand('acme', host);
  const brandSet = host.dataset.brand ?? '';
  setBrand(null, host);
  const brandCleared = host.hasAttribute('data-brand');
  setBrand('default-brand');
  const defaultBrand = root.dataset.brand ?? '';
  setBrand(null);
  const defaultBrandCleared = root.hasAttribute('data-brand');
  resetRoot();
  return [customRoot, brandSet, brandCleared, defaultBrand, defaultBrandCleared].join('|');
};

const runTheme = (): string => `${themePreferenceChecks()}|${brandChecks()}`;

const tokenOverrideChecks = (): string => {
  resetRoot();
  const root = document.documentElement;
  root.style.setProperty('--uilo-radius-md', '3px');
  root.style.setProperty('--other-keep', '1px');
  setTokens({
    'color-action-primary': 'red',
    '--uilo-radius-md': '4px',
    'empty-token': '',
  });
  const applied = [
    root.style.getPropertyValue('--uilo-color-action-primary') || 'empty',
    root.style.getPropertyValue('--uilo-radius-md') || 'empty',
    root.style.getPropertyValue('--uilo-empty-token') || 'empty',
  ].join('|');

  setTokens({ 'color-action-primary': null, 'empty-token': undefined });
  const removed = [
    root.style.getPropertyValue('--uilo-color-action-primary') || 'empty',
    root.style.getPropertyValue('--uilo-empty-token') || 'empty',
  ].join('|');

  setTokens({ 'radius-lg': '2px' }, { reset: true });
  const reset = [
    root.style.getPropertyValue('--uilo-radius-md') || 'empty',
    root.style.getPropertyValue('--other-keep') || 'empty',
    root.style.getPropertyValue('--uilo-radius-lg') || 'empty',
  ].join('|');
  return `${applied}|${removed}|${reset}`;
};

const applyTokenChecks = (): string => {
  const root = document.documentElement;
  root.style.setProperty('--uilo-color-action-primary', 'blue');
  const restoreExisting = applyTokens({
    'color-action-primary': 'green',
    'skip-token': undefined,
  });
  const appliedPrimary = root.style.getPropertyValue('--uilo-color-action-primary');
  restoreExisting();
  const restoredExisting = root.style.getPropertyValue('--uilo-color-action-primary');

  const restoreNew = applyTokens({ 'gap-sm': '6px' });
  const appliedNew = root.style.getPropertyValue('--uilo-gap-sm');
  restoreNew();
  const restoredNew = root.style.getPropertyValue('--uilo-gap-sm') || 'empty';
  return `${appliedPrimary}|${restoredExisting}|${appliedNew}|${restoredNew}`;
};

const customTokenChecks = (): string => {
  const host = document.createElement('div');
  setTokens({ 'radius-md': '5px' }, { root: host });
  const customSet = host.style.getPropertyValue('--uilo-radius-md');
  const restoreCustom = applyTokens({ 'radius-md': '7px' }, host);
  restoreCustom();
  const customRestored = host.style.getPropertyValue('--uilo-radius-md') || 'empty';
  resetRoot();
  return `${customSet}|${customRestored}`;
};

const runTokens = (): string =>
  `${tokenOverrideChecks()}|${applyTokenChecks()}|${customTokenChecks()}`;

const systemChanges: string[] = [];
let systemDispose: (() => void) | null = null;

const updateSystemOutput = (): void => {
  write(
    'result-system',
    `${getSystemTheme()}|${resolveTheme('system')}|${systemChanges.join(',')}`,
  );
};

const runSystemTheme = (): void => {
  resetRoot();
  systemChanges.length = 0;
  systemDispose?.();
  systemDispose = setTheme('system', {
    onChange: (theme) => {
      systemChanges.push(theme);
      updateSystemOutput();
    },
  });
  updateSystemOutput();
};

const disposeSystemTheme = (): void => {
  systemDispose?.();
  systemDispose = null;
  write(
    'result-system',
    `${getSystemTheme()}|${resolveTheme('system')}|${systemChanges.join(',')}|disposed`,
  );
};

output('check-meta').addEventListener('click', () => {
  write('result-meta', runMeta());
});
output('run-theme').addEventListener('click', () => {
  write('result-theme', runTheme());
});
output('run-system-theme').addEventListener('click', runSystemTheme);
output('dispose-system-theme').addEventListener('click', disposeSystemTheme);
output('run-tokens').addEventListener('click', () => {
  write('result-tokens', runTokens());
});
