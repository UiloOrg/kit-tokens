<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/uilo-kit-lockup-dark.svg" />
    <img src="./assets/uilo-kit-lockup.svg" alt="Uilo Kit" width="168" />
  </picture>
</p>

# @uilo/kit-tokens

[English](https://github.com/UiloOrg/kit-tokens/blob/main/README.md) | 简体中文

Uilo 的 design tokens：颜色、间距、字号、圆角、阴影与主题变量，统一以 CSS 自定义属性 `--uilo-*` 暴露。

- 文档：[uilo.dev/zh-CN/components/theme-customize](https://uilo.dev/zh-CN/components/theme-customize)

## 安装

```bash
pnpm add @uilo/kit-tokens
```

## 使用

在应用入口引入一次：

```ts
import '@uilo/kit-tokens/style.css';
```

组件与页面只消费变量，不硬编码颜色、间距、字号：

```css
.panel {
  padding: var(--uilo-space-4);
  color: var(--uilo-color-text-primary);
  background: var(--uilo-color-bg-surface);
  border-radius: var(--uilo-radius-lg);
}
```

## 自定义主题

### 深浅色与系统跟随

运行时用 `setTheme` 写入 `data-theme`；`system` 会跟随系统并在系统切换时自动更新：

```ts
import { setTheme } from '@uilo/kit-tokens';

const dispose = setTheme('system', { persistKey: 'uilo-theme' });
// 用户选择固定主题
setTheme('dark');
// 组件卸载时停止监听
dispose();
```

首屏防闪烁：在应用脚本之前内联设置主题，避免加载后再切换：

```html
<script>
  const saved = localStorage.getItem('uilo-theme');
  const dark = matchMedia('(prefers-color-scheme: dark)').matches;
  document.documentElement.dataset.theme =
    saved === 'system' || !saved ? (dark ? 'dark' : 'light') : saved;
</script>
```

### 局部主题

`data-theme` 可以挂在任意容器上：容器内的组件按该主题渲染，容器外的页面主题不受影响，适合并排对比或局部区域：

```html
<section data-theme="dark">...</section>
```

### 品牌主题

品牌只覆盖 semantic token，不改 primitive、不写组件选择器：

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
setBrand(null); // 恢复默认
```

品牌色下游只有操作色。操作色浅色 `action-primary` / `hover` / `pressed` 取 `brand-700` / `800` / `900`，`action-subtle-fg` 取 `brand-800`；深色取 `brand-400` / `300` / `200`。信息色属于状态语义，默认独立（`brandInfo: none`），不随品牌变化；产品明确要求跟随时才改为 `down`，并保持色相与品牌至少相差 10°。成功 / 警告 / 危险状态色不跟随品牌。主题定制表单按项目配置文件 `docs/.vitepress/components/theme-customizer/relations.ts` 的联动关系自动提示与填充，不向最终用户开放配置。

### 局部覆盖

只影响某个容器时，直接在该容器上覆盖变量，无需新增主题：

```css
.sidebar-accent {
  --uilo-color-action-primary: var(--uilo-color-blue-700);
}
```

需要在 JS 中临时覆盖时用 `applyTokens`，返回恢复函数：

```ts
import { applyTokens } from '@uilo/kit-tokens';

const restore = applyTokens({
  'color-action-primary': 'oklch(0.5 0.2 260)',
  'radius-lg': '10px',
});
restore();
```

键名可写完整变量（`--uilo-*`），也可省略 `--uilo-` 前缀。

### 统一逐项定制

应用级统一调整任意单个 token 时用 `setTokens`；它一次写入一组覆盖，不返回恢复函数，值为 `null` 时移除该覆盖：

```ts
import { setTokens } from '@uilo/kit-tokens';

setTokens({
  'color-action-primary': '#2563eb',
  'radius-md': '6px',
});

// 只影响某个容器
setTokens({ 'color-action-primary': '#0ea5e9' }, { root: panelElement });

// 移除覆盖
setTokens({ 'color-action-primary': null });
```

声明式统一配置通过 Provider 的 `config.tokens`，适合在应用根部一次性指定：

```vue
<UiloConfigProvider :config="{ tokens: { 'color-action-primary': '#2563eb' } }">
  <App />
</UiloConfigProvider>
```

`applyTokens` 适合需要成对恢复的临时覆盖；`setTokens` 适合应用级统一主题配置。

### 逐键说明与编辑器补全

每个 token 都带中文说明与当前浅色默认值，完整清单见包内 `docs/tokens.md`。

在 token 配置文件里挂载 JSON Schema，可获得逐键说明、补全与取值校验：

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

### Token 元数据

`pnpm generate:tokens` 同时生成 `src/token-meta.ts`：每个 token 的中英文标签、分组、是否颜色、默认值，以及操作色到品牌色的联动关系。主题定制表单直接消费这份元数据来渲染列表、分组与联动建议，不要手改。新增或修改 token 只改 `tokens.css`；需要新分组或联动时再改生成器的 `GROUP_RULES` / `ACTION_COLOR_LINKS`。

### 约定

- 只放原子变量与主题映射，不放组件样式或布局。
- 新增变量先补语义层，再补 light/dark 映射。
- 变量命名统一 `--uilo-<类别>-<语义>`，例如 `--uilo-color-bg-surface`。
- 每个新增变量必须在声明上一行写一行中文说明，缺失时 `pnpm generate:tokens` 直接失败。
- 品牌与局部覆盖都只覆盖 semantic token，不修改 primitive。
- 每个主题 × 品牌组合都要验证对比度与切换无位移。
