import type { TokenKey } from './token-names';

/** 主题偏好：跟随系统或固定深浅色。 */
export type ThemePreference = 'light' | 'dark' | 'system';

/** 解析后的实际主题。 */
export type ResolvedTheme = 'light' | 'dark';

const SYSTEM_QUERY = '(prefers-color-scheme: dark)';
const isBrowser = (): boolean => typeof window !== 'undefined' && typeof document !== 'undefined';

/** 读取系统当前深浅色。 */
export const getSystemTheme = (): ResolvedTheme =>
  isBrowser() && window.matchMedia?.(SYSTEM_QUERY).matches ? 'dark' : 'light';

/** 把偏好解析成实际主题。 */
export const resolveTheme = (preference: ThemePreference): ResolvedTheme =>
  preference === 'system' ? getSystemTheme() : preference;

export interface SetThemeOptions {
  /** 承载 `data-theme` 的根元素，默认 `<html>`。 */
  root?: HTMLElement;
  /** 主题解析后回调，便于同步应用自身状态。 */
  onChange?: (theme: ResolvedTheme) => void;
  /** 传入时把偏好写入 localStorage。 */
  persistKey?: string;
}

/**
 * 应用主题偏好：写入 `data-theme` 与 `data-theme-preference`。
 * `system` 模式下监听系统变化，返回取消监听的函数。
 */
export const setTheme = (
  preference: ThemePreference,
  options: SetThemeOptions = {},
): (() => void) => {
  if (!isBrowser()) return () => undefined;
  const root = options.root ?? document.documentElement;
  const apply = (): void => {
    const theme = resolveTheme(preference);
    root.dataset.theme = theme;
    root.dataset.themePreference = preference;
    options.onChange?.(theme);
  };
  apply();
  if (options.persistKey) window.localStorage.setItem(options.persistKey, preference);
  const media = window.matchMedia?.(SYSTEM_QUERY);
  if (preference !== 'system' || !media) return () => undefined;
  media.addEventListener('change', apply);
  return () => media.removeEventListener('change', apply);
};

/** 读取当前实际主题。 */
export const getTheme = (root?: HTMLElement): ResolvedTheme => {
  if (!isBrowser()) return 'light';
  const element = root ?? document.documentElement;
  const preference = element.dataset.themePreference as ThemePreference | undefined;
  if (preference) return resolveTheme(preference);
  return (element.dataset.theme as ResolvedTheme | undefined) ?? 'light';
};

/** 切换品牌主题：写入 `data-brand`，`null` 恢复默认。 */
export const setBrand = (brand: string | null, root?: HTMLElement): void => {
  if (!isBrowser()) return;
  const element = root ?? document.documentElement;
  if (brand) element.dataset.brand = brand;
  else delete element.dataset.brand;
};

/**
 * 便捷覆盖 token：键可写完整变量名（`--uilo-color-action-primary`）或省略前缀（`color-action-primary`）。
 * 返回恢复函数，适合局部或品牌覆盖。
 */
/** token 覆盖对象：已知 token 提供补全，同时允许自定义键。 */
export type TokenOverrides = Partial<Record<TokenKey, string>> & Record<string, string | undefined>;

/** setTokens 的覆盖对象；值为 null 时移除覆盖。 */
export type SetTokenOverrides = Partial<Record<TokenKey, string | null>> &
  Record<string, string | null | undefined>;

/** 统一 token 定制选项。 */
export interface SetTokensOptions {
  /** 覆盖目标；默认 `document.documentElement`。 */
  root?: HTMLElement;
  /** 为 true 时先清除该目标上已有的 `--uilo-*` 内联覆盖。 */
  reset?: boolean;
}

/**
 * 统一设置多个 token：键可写完整变量名或省略 `--uilo-` 前缀；值为空时移除该覆盖。
 * 与 `applyTokens` 的区别是不返回恢复函数，用于应用级统一主题定制。
 */
const tokenProperty = (name: string): string => (name.startsWith('--') ? name : `--uilo-${name}`);

const clearTokens = (element: HTMLElement): void => {
  for (const name of [...element.style]) {
    if (name.startsWith('--uilo-')) element.style.removeProperty(name);
  }
};

const writeToken = (element: HTMLElement, name: string, value: string | null | undefined): void => {
  const property = tokenProperty(name);
  if (value === undefined || value === null || value === '') {
    element.style.removeProperty(property);
    return;
  }
  element.style.setProperty(property, value);
};

export const setTokens = (tokens: SetTokenOverrides, options: SetTokensOptions = {}): void => {
  const element =
    options.root ?? (typeof document === 'undefined' ? null : document.documentElement);
  if (!element) return;
  if (options.reset) clearTokens(element);
  for (const [name, value] of Object.entries(tokens)) writeToken(element, name, value);
};

export const applyTokens = (tokens: TokenOverrides, root?: HTMLElement): (() => void) => {
  if (!isBrowser()) return () => undefined;
  const element = root ?? document.documentElement;
  const previous = new Map<string, string>();
  for (const [name, value] of Object.entries(tokens)) {
    if (value === undefined) continue;
    const property = tokenProperty(name);
    previous.set(property, element.style.getPropertyValue(property));
    element.style.setProperty(property, value);
  }
  return () => {
    for (const [property, value] of previous) {
      if (value) element.style.setProperty(property, value);
      else element.style.removeProperty(property);
    }
  };
};
