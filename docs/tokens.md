# Token 一览

> 自动生成，勿手改；来源 `src/styles/tokens.css`，运行 `pnpm generate:tokens` 更新。
> 每个键都必须有一行说明注释，缺失时生成会失败。

定制方式：`setTokens({ 'color-action-primary': '...' })`、`applyTokens(...)` 或 Provider `config.tokens`；
键可写全名也可省略 `--uilo-` 前缀；编辑器可挂载 `schema/tokens.schema.json` 获得逐键说明与补全。

| Token | 说明 | 浅色默认 | 深色覆盖 |
| --- | --- | --- | --- |
| `--uilo-app-aside-collapsed-width` | 侧栏折叠宽度 | `calc(64 * var(--uilo-unit))` | — |
| `--uilo-app-aside-width` | 侧栏宽度 | `calc(300 * var(--uilo-unit))` | — |
| `--uilo-app-footer-height` | 页脚高度 | `calc(60 * var(--uilo-unit))` | — |
| `--uilo-app-header-height` | 页头高度 | `calc(60 * var(--uilo-unit))` | — |
| `--uilo-border-width-hairline` | 基础边框宽度，1px 描边 | `1px` | — |
| `--uilo-border-width-heavy` | 粗边框宽度，3px 图形描边 | `3px` | — |
| `--uilo-border-width-medium` | 中等边框宽度，1.5px 勾选与细线 | `1.5px` | — |
| `--uilo-border-width-strong` | 强调边框宽度，2px 选中与描边 | `2px` | — |
| `--uilo-color-action-primary` | 主操作色，主按钮与选中态 | `var(--uilo-color-brand-700)` | `var(--uilo-color-brand-400)` |
| `--uilo-color-action-primary-fg` | 主操作前景色，主色背景上的文字 | `var(--uilo-color-white)` | `var(--uilo-color-neutral-950)` |
| `--uilo-color-action-primary-hover` | 主操作悬停色 | `var(--uilo-color-brand-800)` | `var(--uilo-color-brand-300)` |
| `--uilo-color-action-primary-pressed` | 主操作按下色 | `var(--uilo-color-brand-900)` | `var(--uilo-color-brand-200)` |
| `--uilo-color-action-subtle` | 主操作浅底色，次级按钮与标签 | `var(--uilo-color-brand-100)` | `var(--uilo-color-brand-900)` |
| `--uilo-color-action-subtle-fg` | 主操作浅底上的文字色 | `var(--uilo-color-brand-800)` | `var(--uilo-color-brand-200)` |
| `--uilo-color-amber-100` | 警告色 100，浅色警告底 | `oklch(0.962 0.059 95.617)` | — |
| `--uilo-color-amber-300` | 警告色 300，深色警告前景 | `oklch(0.879 0.169 91.605)` | — |
| `--uilo-color-amber-400` | 警告色 400，深色警告主色 | `oklch(0.828 0.189 84.429)` | — |
| `--uilo-color-amber-500` | 警告色 500，警告辅助色 | `oklch(0.769 0.188 70.08)` | — |
| `--uilo-color-amber-600` | 警告色 600，警告主色 | `oklch(0.666 0.179 58.318)` | — |
| `--uilo-color-amber-700` | 警告色 700，警告文字 | `oklch(0.555 0.163 48.998)` | — |
| `--uilo-color-amber-900` | 警告色 900，深色警告底 | `oklch(0.279 0.077 45.635)` | — |
| `--uilo-color-bg-accent` | 强调填充底色 | `var(--uilo-color-neutral-100)` | `var(--uilo-color-neutral-800)` |
| `--uilo-color-bg-canvas` | 页面画布底色 | `var(--uilo-color-neutral-50)` | `var(--uilo-color-neutral-950)` |
| `--uilo-color-bg-overlay` | 遮罩层底色（弹窗背景） | `oklch(0.145 0 0 / 0.5)` | `oklch(0 0 0 / 0.6)` |
| `--uilo-color-bg-raised` | 悬浮表面底色（浮层、弹窗） | `var(--uilo-color-white)` | `var(--uilo-color-neutral-800)` |
| `--uilo-color-bg-skeleton` | 骨架屏填充色 | `var(--uilo-color-neutral-200)` | `var(--uilo-color-neutral-800)` |
| `--uilo-color-bg-skeleton-highlight` | 骨架屏微光高亮 | `var(--uilo-color-neutral-100)` | `var(--uilo-color-neutral-700)` |
| `--uilo-color-bg-subtle` | 次级填充底色 | `var(--uilo-color-neutral-100)` | `var(--uilo-color-neutral-900)` |
| `--uilo-color-bg-surface` | 内容表面底色（卡片、面板） | `var(--uilo-color-white)` | `var(--uilo-color-neutral-900)` |
| `--uilo-color-black` | 纯黑基础色 | `oklch(0 0 0)` | — |
| `--uilo-color-blue-100` | 信息色 100，浅色信息底 | `oklch(0.93 0.034 255)` | — |
| `--uilo-color-blue-200` | 信息色 200，浅色信息描边 | `oklch(0.87 0.065 255)` | — |
| `--uilo-color-blue-300` | 信息色 300，深色信息悬停 | `oklch(0.785 0.115 255)` | — |
| `--uilo-color-blue-400` | 信息色 400，深色信息主色 | `oklch(0.673 0.182 255)` | — |
| `--uilo-color-blue-600` | 信息色 600，信息主色 | `oklch(0.511 0.262 255)` | — |
| `--uilo-color-blue-700` | 信息色 700，信息文字 | `oklch(0.457 0.24 255)` | — |
| `--uilo-color-blue-900` | 信息色 900，深色信息底 | `oklch(0.359 0.144 255)` | — |
| `--uilo-color-border-default` | 默认描边色 | `var(--uilo-color-neutral-200)` | `var(--uilo-color-neutral-800)` |
| `--uilo-color-border-input` | 输入框描边色 | `var(--uilo-color-neutral-300)` | `var(--uilo-color-neutral-700)` |
| `--uilo-color-border-strong` | 强描边色，悬停与强调边界 | `var(--uilo-color-neutral-400)` | `var(--uilo-color-neutral-600)` |
| `--uilo-color-border-subtle` | 次级描边色，分割线 | `var(--uilo-color-neutral-100)` | `var(--uilo-color-neutral-900)` |
| `--uilo-color-brand-100` | 品牌色 100，浅色强调底 | `oklch(0.95 0.03 275)` | — |
| `--uilo-color-brand-200` | 品牌色 200，深色按下 | `oklch(0.9 0.06 275)` | — |
| `--uilo-color-brand-300` | 品牌色 300，深色悬停 | `oklch(0.82 0.1 275)` | — |
| `--uilo-color-brand-400` | 品牌色 400，深色主操作 | `oklch(0.73 0.13 275)` | — |
| `--uilo-color-brand-500` | 品牌色 500，焦点环与辅助强调 | `oklch(0.67 0.15 275)` | — |
| `--uilo-color-brand-600` | 品牌色 600，中深品牌档 | `oklch(0.62 0.16 275)` | — |
| `--uilo-color-brand-700` | 品牌色 700，浅色主操作 | `oklch(0.54 0.15 275)` | — |
| `--uilo-color-brand-800` | 品牌色 800，浅色悬停与浅底文字 | `oklch(0.46 0.13 275)` | — |
| `--uilo-color-brand-900` | 品牌色 900，浅色按下与深色强调底 | `oklch(0.33 0.09 275)` | — |
| `--uilo-color-code-bg` | 代码块背景 | `var(--uilo-color-black)` | — |
| `--uilo-color-focus-ring` | 焦点环颜色 | `var(--uilo-color-brand-600)` | `var(--uilo-color-brand-400)` |
| `--uilo-color-green-100` | 成功色 100，浅色成功底 | `oklch(0.95 0.052 163.051)` | — |
| `--uilo-color-green-300` | 成功色 300，深色成功前景 | `oklch(0.845 0.143 164.978)` | — |
| `--uilo-color-green-400` | 成功色 400，深色成功主色 | `oklch(0.765 0.177 163.223)` | — |
| `--uilo-color-green-500` | 成功色 500，成功辅助色 | `oklch(0.696 0.17 162.48)` | — |
| `--uilo-color-green-600` | 成功色 600，成功主色 | `oklch(0.596 0.145 163.225)` | — |
| `--uilo-color-green-700` | 成功色 700，成功文字 | `oklch(0.508 0.118 165.612)` | — |
| `--uilo-color-green-900` | 成功色 900，深色成功底 | `oklch(0.262 0.051 172.552)` | — |
| `--uilo-color-media-arrow-bg` | 媒体箭头背景色 | `oklch(0 0 0 / 0.32)` | — |
| `--uilo-color-media-backdrop` | 媒体全屏遮罩色 | `oklch(0 0 0 / 0.88)` | — |
| `--uilo-color-media-control-bg` | 媒体控件背景色 | `oklch(1 0 0 / 0.16)` | — |
| `--uilo-color-media-control-bg-hover` | 媒体控件悬停背景色 | `oklch(1 0 0 / 0.28)` | — |
| `--uilo-color-media-control-border` | 媒体控件描边色 | `oklch(1 0 0 / 0.2)` | — |
| `--uilo-color-media-control-border-hover` | 媒体控件悬停描边色 | `oklch(1 0 0 / 0.48)` | — |
| `--uilo-color-media-fg` | 媒体层前景色，图标与文字 | `var(--uilo-color-white)` | — |
| `--uilo-color-media-fg-muted` | 媒体层弱化前景色，未激活指示点 | `oklch(1 0 0 / 0.4)` | — |
| `--uilo-color-media-toolbar-bg` | 媒体工具条背景色 | `oklch(0 0 0 / 0.45)` | — |
| `--uilo-color-neutral-100` | 中性色 100，次级背景 | `oklch(0.97 0 0)` | — |
| `--uilo-color-neutral-200` | 中性色 200，默认描边 | `oklch(0.922 0 0)` | — |
| `--uilo-color-neutral-300` | 中性色 300，输入框描边 | `oklch(0.87 0 0)` | — |
| `--uilo-color-neutral-400` | 中性色 400，禁用文字 | `oklch(0.708 0 0)` | — |
| `--uilo-color-neutral-50` | 中性色 50，最浅一档 | `oklch(0.985 0 0)` | — |
| `--uilo-color-neutral-500` | 中性色 500，弱化文字 | `oklch(0.556 0 0)` | — |
| `--uilo-color-neutral-600` | 中性色 600，深色次级文字 | `oklch(0.439 0 0)` | — |
| `--uilo-color-neutral-700` | 中性色 700，深色正文 | `oklch(0.371 0 0)` | — |
| `--uilo-color-neutral-800` | 中性色 800，深色悬浮层 | `oklch(0.269 0 0)` | — |
| `--uilo-color-neutral-900` | 中性色 900，深色表面 | `oklch(0.205 0 0)` | — |
| `--uilo-color-neutral-950` | 中性色 950，最深底色 | `oklch(0.145 0 0)` | — |
| `--uilo-color-red-100` | 危险色 100，浅色危险底 | `oklch(0.936 0.032 17.717)` | — |
| `--uilo-color-red-300` | 危险色 300，深色危险前景 | `oklch(0.808 0.114 19.571)` | — |
| `--uilo-color-red-400` | 危险色 400，深色危险主色 | `oklch(0.704 0.191 22.216)` | — |
| `--uilo-color-red-500` | 危险色 500，危险辅助色 | `oklch(0.637 0.237 25.331)` | — |
| `--uilo-color-red-600` | 危险色 600，危险主色 | `oklch(0.577 0.245 27.325)` | — |
| `--uilo-color-red-700` | 危险色 700，危险文字 | `oklch(0.505 0.213 27.518)` | — |
| `--uilo-color-red-900` | 危险色 900，深色危险底 | `oklch(0.258 0.092 26.042)` | — |
| `--uilo-color-scrollbar-thumb` | 滚动条滑块颜色 | `var(--uilo-color-neutral-300)` | `var(--uilo-color-neutral-700)` |
| `--uilo-color-scrollbar-thumb-hover` | 滚动条滑块悬停颜色 | `var(--uilo-color-neutral-400)` | `var(--uilo-color-neutral-600)` |
| `--uilo-color-scrollbar-track` | 滚动条轨道颜色 | `transparent` | — |
| `--uilo-color-state-danger` | 危险主色，删除与错误 | `var(--uilo-color-red-600)` | `var(--uilo-color-red-400)` |
| `--uilo-color-state-danger-bg` | 危险浅底，错误提示背景 | `var(--uilo-color-red-100)` | `var(--uilo-color-red-900)` |
| `--uilo-color-state-danger-fg` | 危险文字色，浅底上的文本 | `var(--uilo-color-red-700)` | `var(--uilo-color-red-300)` |
| `--uilo-color-state-info` | 信息主色，提示与说明 | `var(--uilo-color-blue-600)` | `var(--uilo-color-blue-400)` |
| `--uilo-color-state-info-bg` | 信息浅底，提示条背景 | `var(--uilo-color-blue-100)` | `var(--uilo-color-blue-900)` |
| `--uilo-color-state-info-fg` | 信息文字色，浅底上的文本 | `var(--uilo-color-blue-700)` | `var(--uilo-color-blue-300)` |
| `--uilo-color-state-success` | 成功主色，图标与描边 | `var(--uilo-color-green-600)` | `var(--uilo-color-green-400)` |
| `--uilo-color-state-success-bg` | 成功浅底，提示条背景 | `var(--uilo-color-green-100)` | `var(--uilo-color-green-900)` |
| `--uilo-color-state-success-fg` | 成功文字色，浅底上的文本 | `var(--uilo-color-green-700)` | `var(--uilo-color-green-300)` |
| `--uilo-color-state-warning` | 警告主色，图标与描边 | `var(--uilo-color-amber-600)` | `var(--uilo-color-amber-400)` |
| `--uilo-color-state-warning-bg` | 警告浅底，提示条背景 | `var(--uilo-color-amber-100)` | `var(--uilo-color-amber-900)` |
| `--uilo-color-state-warning-fg` | 警告文字色，浅底上的文本 | `var(--uilo-color-amber-700)` | `var(--uilo-color-amber-300)` |
| `--uilo-color-text-disabled` | 禁用文字色 | `var(--uilo-color-neutral-400)` | `var(--uilo-color-neutral-500)` |
| `--uilo-color-text-inverse` | 反色文字，用于主色背景之上 | `var(--uilo-color-white)` | `var(--uilo-color-neutral-950)` |
| `--uilo-color-text-muted` | 弱化文字色，占位与提示 | `var(--uilo-color-neutral-500)` | `var(--uilo-color-neutral-400)` |
| `--uilo-color-text-primary` | 主文字色，正文与标题 | `var(--uilo-color-neutral-900)` | `var(--uilo-color-neutral-50)` |
| `--uilo-color-text-secondary` | 次级文字色，说明与标签 | `var(--uilo-color-neutral-700)` | `var(--uilo-color-neutral-300)` |
| `--uilo-color-white` | 纯白基础色 | `oklch(1 0 0)` | — |
| `--uilo-control-height-lg` | 大控件高度，38px | `calc(38 * var(--uilo-unit))` | — |
| `--uilo-control-height-md` | 中控件高度，34px（默认） | `calc(34 * var(--uilo-unit))` | — |
| `--uilo-control-height-sm` | 小控件高度，30px | `calc(30 * var(--uilo-unit))` | — |
| `--uilo-control-height-touch` | 触控最小高度，44px | `calc(44 * var(--uilo-unit))` | — |
| `--uilo-control-height-touch-min` | 触控最小热区：桌面为 0，触屏提升到 44px | `calc(0 * var(--uilo-unit))` | — |
| `--uilo-drawer-height-lg` | 抽屉大号高度（上下方向） | `calc(400 * var(--uilo-unit))` | — |
| `--uilo-drawer-height-md` | 抽屉中号高度（上下方向） | `calc(320 * var(--uilo-unit))` | — |
| `--uilo-drawer-height-sm` | 抽屉小号高度（上下方向） | `calc(240 * var(--uilo-unit))` | — |
| `--uilo-drawer-width-lg` | 抽屉大号宽度 | `calc(560 * var(--uilo-unit))` | — |
| `--uilo-drawer-width-md` | 抽屉中号宽度 | `calc(420 * var(--uilo-unit))` | — |
| `--uilo-drawer-width-sm` | 抽屉小号宽度 | `calc(320 * var(--uilo-unit))` | — |
| `--uilo-duration-fast` | 快速过渡，150ms | `150ms` | — |
| `--uilo-duration-normal` | 默认过渡，200ms | `200ms` | — |
| `--uilo-duration-slow` | 慢速过渡，250ms（展开与关闭） | `250ms` | — |
| `--uilo-ease-out` | 标准缓出曲线 | `cubic-bezier(0.16, 1, 0.3, 1)` | — |
| `--uilo-focus-ring-offset` | 焦点环与元素间距 | `calc(2 * var(--uilo-unit))` | — |
| `--uilo-focus-ring-width` | 焦点环宽度；默认 0 关闭 outline 焦点环，焦点提示由组件内部状态表达 | `0` | — |
| `--uilo-font-mono` | 等宽字体栈（代码与数字） | `ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace` | — |
| `--uilo-font-sans` | 无衬线字体栈（界面正文） | `system-ui, -apple-system, 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', sans-serif` | — |
| `--uilo-font-size-12` | 字号 12px，辅助说明；触屏提升到 13px | `calc(12 * var(--uilo-font-unit))` | — |
| `--uilo-font-size-13` | 字号 13px，默认正文；触屏提升到 14px | `calc(13 * var(--uilo-font-unit))` | — |
| `--uilo-font-size-14` | 字号 14px，舒适正文；触屏提升到 16px | `calc(14 * var(--uilo-font-unit))` | — |
| `--uilo-font-size-16` | 字号 16px，移动端输入最小字号 | `calc(16 * var(--uilo-font-unit))` | — |
| `--uilo-font-size-18` | 字号 18px，小标题 | `calc(18 * var(--uilo-font-unit))` | — |
| `--uilo-font-size-20` | 字号 20px，区块标题 | `calc(20 * var(--uilo-font-unit))` | — |
| `--uilo-font-size-24` | 字号 24px，页面标题 | `calc(24 * var(--uilo-font-unit))` | — |
| `--uilo-font-size-32` | 字号 32px，大号展示标题 | `calc(32 * var(--uilo-font-unit))` | — |
| `--uilo-font-size-body` | 正文默认字号，引用 13px | `var(--uilo-font-size-13)` | — |
| `--uilo-font-size-input-lg` | 输入控件大号字号：桌面 14px，触屏 ≥16px | `var(--uilo-font-size-14)` | — |
| `--uilo-font-size-input-md` | 输入控件中号字号：桌面 13px，触屏 ≥16px | `var(--uilo-font-size-13)` | — |
| `--uilo-font-size-input-sm` | 输入控件小号字号：桌面 12px，触屏 ≥16px | `var(--uilo-font-size-12)` | — |
| `--uilo-font-unit` | 字号单位：默认 16px 根字号下为 1px，随用户字体设置缩放 | `0.0625rem` | — |
| `--uilo-font-weight-medium` | 中等字重 500，强调与按钮 | `500` | — |
| `--uilo-font-weight-regular` | 常规字重 400 | `400` | — |
| `--uilo-font-weight-semibold` | 半粗字重 600，标题 | `600` | — |
| `--uilo-gradient-shimmer` | 骨架屏微光渐变 | `linear-gradient( 90deg, var(--uilo-color-bg-skeleton) 25%, var(--uilo-color-bg-skeleton-highlight) 50%, var(--uilo-color-bg-skeleton) 75% )` | — |
| `--uilo-icon-size-16` | 小图标尺寸，16px | `calc(16 * var(--uilo-unit))` | — |
| `--uilo-icon-size-20` | 默认图标尺寸，20px | `calc(20 * var(--uilo-unit))` | — |
| `--uilo-icon-size-24` | 大图标尺寸，24px | `calc(24 * var(--uilo-unit))` | — |
| `--uilo-letter-spacing-tight` | 紧凑字距 -0.01em，大字号标题 | `-0.01em` | — |
| `--uilo-line-height-body` | 行高 1.45，正文 | `1.45` | — |
| `--uilo-line-height-none` | 行高 1，单行居中元素 | `1` | — |
| `--uilo-line-height-normal` | 行高 1.5，默认段落 | `1.5` | — |
| `--uilo-line-height-relaxed` | 行高 1.6，长文阅读 | `1.6` | — |
| `--uilo-line-height-snug` | 行高 1.35，表单控件 | `1.35` | — |
| `--uilo-line-height-tight` | 行高 1.4，紧凑排版 | `1.4` | — |
| `--uilo-media-control-size` | 媒体工具条按钮尺寸 | `calc(40 * var(--uilo-unit))` | — |
| `--uilo-media-control-size-sm` | 媒体工具条按钮小屏尺寸 | `calc(36 * var(--uilo-unit))` | — |
| `--uilo-media-dot-size` | 媒体指示点尺寸 | `calc(6 * var(--uilo-unit))` | — |
| `--uilo-media-image-max-width` | 媒体图片最大展示宽度 | `calc(1280 * var(--uilo-unit))` | — |
| `--uilo-pixel-offset` | 1px 像素对齐偏移，用于负边距与位置微调 | `1px` | — |
| `--uilo-popup-width-lg` | 浮层大号宽度 | `calc(640 * var(--uilo-unit))` | — |
| `--uilo-popup-width-md` | 浮层中号宽度 | `calc(480 * var(--uilo-unit))` | — |
| `--uilo-popup-width-sm` | 浮层小号宽度 | `calc(360 * var(--uilo-unit))` | — |
| `--uilo-radius-full` | 胶囊圆角，9999px | `9999px` | — |
| `--uilo-radius-lg` | 大圆角，10px | `calc(10 * var(--uilo-unit))` | — |
| `--uilo-radius-md` | 中圆角，8px | `calc(8 * var(--uilo-unit))` | — |
| `--uilo-radius-sm` | 小圆角，6px | `calc(6 * var(--uilo-unit))` | — |
| `--uilo-radius-xl` | 超大圆角，14px | `calc(14 * var(--uilo-unit))` | — |
| `--uilo-radius-xs` | 微圆角，4px，复选框等小控件 | `calc(4 * var(--uilo-unit))` | — |
| `--uilo-row-height-compact` | 紧凑表格行高，36px | `calc(36 * var(--uilo-unit))` | — |
| `--uilo-row-height-default` | 默认表格行高，40px | `calc(40 * var(--uilo-unit))` | — |
| `--uilo-safe-area-bottom` | 底部安全区，适配 iPhone 刘海与 Home Indicator；非安全区为 0 | `env(safe-area-inset-bottom, 0px)` | — |
| `--uilo-safe-area-top` | 顶部安全区，适配 iPhone 刘海；非安全区为 0 | `env(safe-area-inset-top, 0px)` | — |
| `--uilo-scrollbar-radius` | 滚动条圆角 | `var(--uilo-radius-full)` | — |
| `--uilo-scrollbar-size` | 可选细滚动条宽度；默认不接管滚动条，避免影响滚动容器布局 | `6px` | — |
| `--uilo-shadow-lg` | 大阴影，模态框 | `0 2px 8px oklch(0.2 0.02 260 / 0.06), 0 16px 40px oklch(0.2 0.02 260 / 0.14)` | `0 2px 8px oklch(0 0 0 / 0.4), 0 16px 40px oklch(0 0 0 / 0.55)` |
| `--uilo-shadow-md` | 中阴影，下拉与弹层 | `0 2px 6px oklch(0.2 0.02 260 / 0.05), 0 8px 24px oklch(0.2 0.02 260 / 0.1)` | `0 2px 6px oklch(0 0 0 / 0.35), 0 8px 24px oklch(0 0 0 / 0.45)` |
| `--uilo-shadow-sm` | 小阴影，卡片与输入 | `0 1px 2px oklch(0.2 0.02 260 / 0.05), 0 1px 3px oklch(0.2 0.02 260 / 0.08)` | `0 1px 2px oklch(0 0 0 / 0.4)` |
| `--uilo-size-1` | 组件内在尺寸档位：桌面为设计 px，触屏按单位换算为 rem | `calc(1 * var(--uilo-unit))` | — |
| `--uilo-size-1-5` | 尺寸 1.5 | `calc(1.5 * var(--uilo-unit))` | — |
| `--uilo-size-10` | 尺寸 10 | `calc(10 * var(--uilo-unit))` | — |
| `--uilo-size-12` | 尺寸 12 | `calc(12 * var(--uilo-unit))` | — |
| `--uilo-size-120` | 尺寸 120 | `calc(120 * var(--uilo-unit))` | — |
| `--uilo-size-132` | 尺寸 132 | `calc(132 * var(--uilo-unit))` | — |
| `--uilo-size-14` | 尺寸 14 | `calc(14 * var(--uilo-unit))` | — |
| `--uilo-size-16` | 尺寸 16 | `calc(16 * var(--uilo-unit))` | — |
| `--uilo-size-160` | 尺寸 160 | `calc(160 * var(--uilo-unit))` | — |
| `--uilo-size-18` | 尺寸 18 | `calc(18 * var(--uilo-unit))` | — |
| `--uilo-size-2` | 尺寸 2 | `calc(2 * var(--uilo-unit))` | — |
| `--uilo-size-20` | 尺寸 20 | `calc(20 * var(--uilo-unit))` | — |
| `--uilo-size-22` | 尺寸 22 | `calc(22 * var(--uilo-unit))` | — |
| `--uilo-size-220` | 尺寸 220 | `calc(220 * var(--uilo-unit))` | — |
| `--uilo-size-24` | 尺寸 24 | `calc(24 * var(--uilo-unit))` | — |
| `--uilo-size-240` | 尺寸 240 | `calc(240 * var(--uilo-unit))` | — |
| `--uilo-size-26` | 尺寸 26 | `calc(26 * var(--uilo-unit))` | — |
| `--uilo-size-28` | 尺寸 28 | `calc(28 * var(--uilo-unit))` | — |
| `--uilo-size-280` | 尺寸 280 | `calc(280 * var(--uilo-unit))` | — |
| `--uilo-size-3` | 尺寸 3 | `calc(3 * var(--uilo-unit))` | — |
| `--uilo-size-32` | 尺寸 32 | `calc(32 * var(--uilo-unit))` | — |
| `--uilo-size-320` | 尺寸 320 | `calc(320 * var(--uilo-unit))` | — |
| `--uilo-size-34` | 尺寸 34 | `calc(34 * var(--uilo-unit))` | — |
| `--uilo-size-360` | 尺寸 360 | `calc(360 * var(--uilo-unit))` | — |
| `--uilo-size-4` | 尺寸 4 | `calc(4 * var(--uilo-unit))` | — |
| `--uilo-size-40` | 尺寸 40 | `calc(40 * var(--uilo-unit))` | — |
| `--uilo-size-420` | 尺寸 420 | `calc(420 * var(--uilo-unit))` | — |
| `--uilo-size-44` | 尺寸 44 | `calc(44 * var(--uilo-unit))` | — |
| `--uilo-size-48` | 尺寸 48 | `calc(48 * var(--uilo-unit))` | — |
| `--uilo-size-480` | 尺寸 480 | `calc(480 * var(--uilo-unit))` | — |
| `--uilo-size-6` | 尺寸 6 | `calc(6 * var(--uilo-unit))` | — |
| `--uilo-size-640` | 尺寸 640 | `calc(640 * var(--uilo-unit))` | — |
| `--uilo-size-72` | 尺寸 72 | `calc(72 * var(--uilo-unit))` | — |
| `--uilo-size-8` | 尺寸 8 | `calc(8 * var(--uilo-unit))` | — |
| `--uilo-size-96` | 尺寸 96 | `calc(96 * var(--uilo-unit))` | — |
| `--uilo-space-1` | 间距 1 档，4px | `calc(4 * var(--uilo-unit))` | — |
| `--uilo-space-10` | 间距 10 档，40px | `calc(40 * var(--uilo-unit))` | — |
| `--uilo-space-12` | 间距 12 档，48px | `calc(48 * var(--uilo-unit))` | — |
| `--uilo-space-16` | 间距 16 档，64px | `calc(64 * var(--uilo-unit))` | — |
| `--uilo-space-2` | 间距 2 档，8px | `calc(8 * var(--uilo-unit))` | — |
| `--uilo-space-3` | 间距 3 档，12px | `calc(12 * var(--uilo-unit))` | — |
| `--uilo-space-4` | 间距 4 档，16px | `calc(16 * var(--uilo-unit))` | — |
| `--uilo-space-6` | 间距 6 档，24px | `calc(24 * var(--uilo-unit))` | — |
| `--uilo-space-8` | 间距 8 档，32px | `calc(32 * var(--uilo-unit))` | — |
| `--uilo-unit` | 设计像素单位：布局专用，桌面与触屏都保持 1px | `1px` | — |
| `--uilo-z-base` | 页面固定层：导航、Tabbar、Sticky、固定操作 | `1000` | — |
| `--uilo-z-feedback` | 全局反馈层：Toast、Tooltip、Loading；同层从 4000 起按 1 递增 | `4000` | — |
| `--uilo-z-floating` | 非模态浮层：下拉、Popover、Select 面板 | `2000` | — |
| `--uilo-z-layer-size` | 每层可用槽位数量，同层从基数起按 1 递增，超出即视为该层耗尽 | `1000` | — |
| `--uilo-z-modal` | 模态层：遮罩与面板同属一层，保证后开模态的遮罩能盖住前一个面板 | `3000` | — |
