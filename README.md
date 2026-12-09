<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/uilo-kit-lockup-dark.svg" />
    <img src="./assets/uilo-kit-lockup.svg" alt="Uilo Kit" width="168" />
  </picture>
</p>

# @uilo/kit-tokens

English | [简体中文](https://github.com/UiloOrg/kit-tokens/blob/main/README.zh-CN.md)

Uilo design tokens: colors, spacing, typography, radii, shadows, and theme variables exposed as CSS custom properties (`--uilo-*`).

- Documentation: [uilo.dev/components/theme-customize](https://uilo.dev/components/theme-customize)

## Install

```bash
pnpm add @uilo/kit-tokens
```

## Usage

Import once in the application entry:

```ts
import '@uilo/kit-tokens/style.css';
```

Components and pages consume variables only; never hardcode colors, spacing, or font sizes:

```css
.panel {
  padding: var(--uilo-space-4);
  color: var(--uilo-color-text-primary);
  background: var(--uilo-color-bg-surface);
  border-radius: var(--uilo-radius-lg);
}
```

## Custom themes

### Light, dark, and system

Apply a preference with `setTheme`; `system` follows the OS and updates on change:

```ts
import { setTheme } from '@uilo/kit-tokens';

const dispose = setTheme('system', { persistKey: 'uilo-theme' });
setTheme('dark');
dispose();
```

Prevent the first-paint flash by setting the theme inline before the app script:

```html
<script>
  const saved = localStorage.getItem('uilo-theme');
  const dark = matchMedia('(prefers-color-scheme: dark)').matches;
  document.documentElement.dataset.theme =
    saved === 'system' || !saved ? (dark ? 'dark' : 'light') : saved;
</script>
```

### Scoped themes

`data-theme` can be placed on any container: components inside render with that theme while the rest of the page keeps its own, which is useful for side-by-side comparisons or local regions:

```html
<section data-theme="dark">...</section>
```

### Brand themes

Brands override semantic tokens only; do not touch primitives or target component selectors:

```css
[data-brand='acme'] {
  --uilo-color-action-primary: oklch(0.55 0.21 262);
  --uilo-color-action-primary-hover: oklch(0.5 0.21 262);
  --uilo-color-action-primary-pressed: oklch(0.45 0.21 262);
}
```

```ts
import { setBrand } from '@uilo/kit-tokens';

setBrand('acme');
setBrand(null);
```

The brand scale has one downstream target: action colors. Light `action-primary` / `hover` / `pressed` use `brand-700` / `800` / `900`, and `action-subtle-fg` uses `brand-800`; dark mode uses `brand-400` / `300` / `200`. Info colors are independent state colors (`brandInfo: none`) and do not follow the brand; enable `down` only when a product requires it, keeping at least a 10° hue offset. Success / warning / danger states never follow the brand. The theme customizer follows the project-level relations in `docs/.vitepress/components/theme-customizer/relations.ts`; relations are not user-configurable.

### Scoped overrides

Override variables on a container to affect only that subtree:

```css
.sidebar-accent {
  --uilo-color-action-primary: var(--uilo-color-blue-700);
}
```

For temporary overrides in JS, use `applyTokens`, which returns a restore function:

```ts
import { applyTokens } from '@uilo/kit-tokens';

const restore = applyTokens({
  'color-action-primary': 'oklch(0.5 0.2 260)',
  'radius-lg': '10px',
});
restore();
```

Keys accept full variable names (`--uilo-*`) or names without the `--uilo-` prefix.

### Unified per-token customization

Use `setTokens` for application-level customization; it writes a group of overrides and does not return a restore function. A `null` value removes the override:

```ts
import { setTokens } from '@uilo/kit-tokens';

setTokens({
  'color-action-primary': '#2563eb',
  'radius-md': '6px',
});

// Scoped to one container
setTokens({ 'color-action-primary': '#0ea5e9' }, { root: panelElement });

// Remove the override
setTokens({ 'color-action-primary': null });
```

Declarative configuration through the provider's `config.tokens`, suitable for the application root:

```vue
<UiloConfigProvider :config="{ tokens: { 'color-action-primary': '#2563eb' } }">
  <App />
</UiloConfigProvider>
```

`applyTokens` fits temporary overrides that need paired restoration; `setTokens` fits unified application-level theming.

### Per-token descriptions and editor completion

Every token carries a Chinese description and its current light default; see `docs/tokens.md` for the full list.

Attach the JSON Schema to a token config file for per-key descriptions, completion, and value validation:

```json
{
  "$schema": "./node_modules/@uilo/kit-tokens/schema/tokens.schema.json",
  "color-action-primary": "#2563eb",
  "radius-md": "6px"
}
```

```ts
import schema from '@uilo/kit-tokens/schema/tokens.schema.json';
```

### Token metadata

`pnpm generate:tokens` also emits `src/token-meta.ts`: labels (zh/en), group, color flag, default value, and action-to-brand links for every token. The theme customizer consumes this file for its token list, groups, and sync suggestions; do not edit it by hand. Change tokens in `tokens.css` only, and update the generator's `GROUP_RULES` / `ACTION_COLOR_LINKS` when a new group or link is needed.

### Conventions

- Only atomic variables and theme mappings; no component styles or layout.
- Add the semantic layer first, then map light/dark values.
- Name variables `--uilo-<category>-<semantic>`, e.g. `--uilo-color-bg-surface`.
- Every new variable needs a one-line Chinese description above its declaration; `pnpm generate:tokens` fails when it is missing.
- Brand and scoped overrides only replace semantic tokens, never primitives.
- Verify contrast and layout stability for every theme × brand combination.
