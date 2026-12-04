import { describe, expect, it } from 'vitest';

import { tokenMeta } from '../src/token-meta';
import { Z_LAYER_BASE, Z_LAYER_SIZE } from '../src/z-layers';

describe('z-index 生成常量', () => {
  it('与 tokens.css 元数据一致', () => {
    for (const [layer, base] of Object.entries(Z_LAYER_BASE)) {
      expect(tokenMeta.find((token) => token.name === `--uilo-z-${layer}`)?.defaultValue).toBe(
        String(base),
      );
    }
    expect(tokenMeta.find((token) => token.name === '--uilo-z-layer-size')?.defaultValue).toBe(
      String(Z_LAYER_SIZE),
    );
  });
});
