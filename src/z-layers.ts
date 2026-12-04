/* 自动生成，勿手改；来源 src/styles/tokens.css，运行 pnpm generate:tokens 更新。 */
export const Z_LAYER_BASE = {
  base: 1000,
  floating: 2000,
  modal: 3000,
  feedback: 4000,
} as const;

export const Z_LAYER_SIZE = 1000;

export type ZLayerKey = keyof typeof Z_LAYER_BASE;
