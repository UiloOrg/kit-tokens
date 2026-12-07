import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

import * as prettier from 'prettier';

const cssUrl = new URL('../src/styles/tokens.css', import.meta.url);
const outUrl = new URL('../src/token-names.ts', import.meta.url);
const metaUrl = new URL('../src/token-meta.ts', import.meta.url);
const zLayersUrl = new URL('../src/z-layers.ts', import.meta.url);
const schemaUrl = new URL('../schema/tokens.schema.json', import.meta.url);
const docsUrl = new URL('../docs/tokens.md', import.meta.url);
const css = readFileSync(cssUrl, 'utf8');

const COMMENT = /^\s*\/\*\s*(.+?)\s*\*\/\s*$/;
const DECLARATION = /^\s*(--uilo-[\w-]+)\s*:\s*([\s\S]+?);\s*$/;

const tokens = new Map();
const darkValues = new Map();
let selector = '';
let pendingComment = '';

const consume = (statement) => {
  const match = DECLARATION.exec(statement);
  if (!match) return;
  const [, name, value] = match;
  if (selector === '.dark' || selector.includes("'dark'")) {
    darkValues.set(name, value.replace(/\s+/g, ' ').trim());
    return;
  }
  if (tokens.has(name)) return;
  tokens.set(name, {
    name,
    description: pendingComment,
    value: value.replace(/\s+/g, ' ').trim(),
  });
};

let buffer = '';
for (const rawLine of css.split('\n')) {
  const line = rawLine.trim();
  if (buffer) {
    buffer += ` ${line}`;
    if (line.includes(';')) {
      consume(buffer);
      buffer = '';
      pendingComment = '';
    }
    continue;
  }
  const comment = COMMENT.exec(line);
  if (comment) {
    pendingComment = comment[1];
    continue;
  }
  if (line.endsWith('{')) {
    selector = line.slice(0, -1).trim();
    pendingComment = '';
    continue;
  }
  if (line === '}' || line === '') {
    pendingComment = '';
    continue;
  }
  if (line.startsWith('--uilo-')) {
    buffer = line;
    if (line.includes(';')) {
      consume(buffer);
      buffer = '';
      pendingComment = '';
    }
    continue;
  }
  pendingComment = '';
}
if (buffer) consume(buffer);

const missing = [...tokens.values()].filter((token) => !token.description);
if (missing.length > 0) {
  console.error('以下 token 缺少说明注释（写在声明上一行）：');
  for (const token of missing) console.error(`  ${token.name}`);
  process.exit(1);
}

const names = [...tokens.keys()].sort();
const bare = names.map((name) => name.replace(/^--uilo-/, ''));
const keys = bare;

const resolveValue = (value, depth = 0) => {
  const reference = /^var\((--uilo-[\w-]+)\)$/.exec(value);
  if (!reference || depth > 8) return value;
  const target = tokens.get(reference[1]) ?? { value: reference[1] };
  return resolveValue(target.value, depth + 1);
};

const types = `/* 自动生成，勿手改；来源 src/styles/tokens.css，运行 pnpm generate:tokens 更新。 */
export type TokenName =
${names.map((name) => `  | '${name}'`).join('\n')};

export type BareTokenName = TokenName extends \`--uilo-\${infer Rest}\` ? Rest : never;

export type TokenKey = TokenName | BareTokenName;
`;

const GROUP_RULES = [
  { test: /^color-brand-/, key: 'brand' },
  { test: /^color-neutral-/, key: 'neutral' },
  { test: /^color-blue-/, key: 'blue' },
  { test: /^color-green-/, key: 'green' },
  { test: /^color-amber-/, key: 'amber' },
  { test: /^color-red-/, key: 'red' },
  { test: /^color-text-/, key: 'text' },
  { test: /^color-bg-/, key: 'background' },
  { test: /^color-border-/, key: 'border' },
  { test: /^color-action-/, key: 'action' },
  { test: /^color-state-/, key: 'state' },
  { test: /^color-scrollbar-|^color-code-bg$/, key: 'scrollbar' },
  { test: /^color-focus-ring$|^focus-ring-/, key: 'focus' },
  { test: /^color-media-|^media-/, key: 'media' },
  { test: /^space-/, key: 'space' },
  { test: /^border-width-|^pixel-offset$/, key: 'border' },
  { test: /^radius-/, key: 'radius' },
  { test: /^font-|^line-height-|^letter-spacing-/, key: 'typography' },
  { test: /^icon-size-/, key: 'icon' },
  { test: /^unit$|^size-\d|^control-height-|^row-height-/, key: 'density' },
  { test: /^shadow-|^gradient-shimmer$/, key: 'shadow' },
  { test: /^duration-|^ease-/, key: 'motion' },
  { test: /^z-/, key: 'z-index' },
  { test: /^popup-width-|^drawer-|^app-|^scrollbar-size$|^scrollbar-radius$/, key: 'component' },
];

const groupOf = (name) => {
  const bare = name.replace(/^--uilo-/, '');
  return GROUP_RULES.find((rule) => rule.test.test(bare))?.key ?? 'other';
};

const readableLabel = (name) =>
  name
    .replace(/^--uilo-/, '')
    .split('-')
    .map((word) => (/^\d+$/.test(word) ? word : word.charAt(0).toUpperCase() + word.slice(1)))
    .join(' ');

const quote = (value) => `'${value.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;

const groupKeys = [...new Set([...tokens.values()].map((token) => groupOf(token.name)))];
if (!groupKeys.includes('other')) groupKeys.push('other');

const ACTION_COLOR_LINKS = [
  { child: '--uilo-color-action-primary', parent: '--uilo-color-brand-700' },
  { child: '--uilo-color-action-primary-hover', parent: '--uilo-color-brand-800' },
  { child: '--uilo-color-action-primary-pressed', parent: '--uilo-color-brand-900' },
  { child: '--uilo-color-action-subtle', parent: '--uilo-color-brand-100' },
  { child: '--uilo-color-action-subtle-fg', parent: '--uilo-color-brand-800' },
  { child: '--uilo-color-focus-ring', parent: '--uilo-color-brand-500' },
];

const missingLinks = [
  ...new Set(
    ACTION_COLOR_LINKS.flatMap((link) => [link.child, link.parent]).filter(
      (name) => !tokens.has(name),
    ),
  ),
];
if (missingLinks.length > 0) {
  console.error('以下联动 token 未在 tokens.css 中定义：');
  for (const name of missingLinks) console.error(`  ${name}`);
  process.exit(1);
}

const metaRaw = `/* 自动生成，勿手改；来源 src/styles/tokens.css，运行 pnpm generate:tokens 更新。 */
import type { TokenName } from './token-names';

export type TokenGroupKey =
${groupKeys.map((key) => `  | '${key}'`).join('\n')};

export interface TokenMeta {
  readonly name: TokenName;
  readonly labelZh: string;
  readonly labelEn: string;
  readonly group: TokenGroupKey;
  readonly isColor: boolean;
  readonly defaultValue: string;
}

export const tokenMeta = [
${[...tokens.values()]
  .map(
    (token) => `  {
    name: ${quote(token.name)},
    labelZh: ${quote(token.description.replace(/\s+/g, ' ').trim())},
    labelEn: ${quote(readableLabel(token.name))},
    group: '${groupOf(token.name)}',
    isColor: ${token.name.startsWith('--uilo-color-')},
    defaultValue: ${quote(token.value)},
  },`,
  )
  .join('\n')}
] as const satisfies readonly TokenMeta[];

export interface ActionColorLink {
  readonly child: TokenName;
  readonly parent: TokenName;
}

export const actionColorLinks = [
${ACTION_COLOR_LINKS.map(
  (link) => `  { child: ${quote(link.child)}, parent: ${quote(link.parent)} },`,
).join('\n')}
] as const satisfies readonly ActionColorLink[];
`;

const metaConfig = await prettier.resolveConfig(fileURLToPath(metaUrl));
const metaTypes = await prettier.format(metaRaw, { ...metaConfig, parser: 'typescript' });

const Z_LAYER_KEYS = ['base', 'floating', 'modal', 'feedback'];
const readIntToken = (name) => {
  const token = tokens.get(name);
  if (!token) {
    console.error(`缺少 z-index token：${name}`);
    process.exit(1);
  }
  const value = Number.parseInt(token.value, 10);
  if (!Number.isInteger(value)) {
    console.error(`z-index token 必须是整数：${name}=${token.value}`);
    process.exit(1);
  }
  return value;
};
const zLayersRaw = `/* 自动生成，勿手改；来源 src/styles/tokens.css，运行 pnpm generate:tokens 更新。 */
export const Z_LAYER_BASE = {
${Z_LAYER_KEYS.map((key) => `  ${key}: ${readIntToken(`--uilo-z-${key}`)},`).join('\n')}
} as const;

export const Z_LAYER_SIZE = ${readIntToken('--uilo-z-layer-size')};

export type ZLayerKey = keyof typeof Z_LAYER_BASE;
`;
const zLayers = await prettier.format(zLayersRaw, { ...metaConfig, parser: 'typescript' });

const valueSchema = (key) => {
  const token = tokens.get(key.startsWith('--uilo-') ? key : `--uilo-${key}`);
  if (!token) return { type: ['string', 'null'] };
  return {
    type: ['string', 'null'],
    description: token.description,
    examples: [resolveValue(token.value)],
  };
};

const schema = {
  $schema: 'http://json-schema.org/draft-07/schema#',
  $id: 'https://uilo.dev/schemas/tokens.schema.json',
  title: 'Uilo token overrides',
  description:
    '每个已知 token 都带中文说明与当前浅色默认值，便于在 setTokens / Provider config.tokens 中定制；also accepts custom keys matching the token naming pattern.',
  type: 'object',
  properties: Object.fromEntries(keys.map((key) => [key, valueSchema(key)])),
  patternProperties: {
    '^--uilo-[a-z0-9-]+$': {
      type: ['string', 'null'],
      description: '自定义 token，使用 --uilo- 前缀；不会获得类型补全。',
    },
    '^[a-z][a-z0-9-]*$': {
      type: ['string', 'null'],
      description: '自定义 token，省略 --uilo- 前缀；不会获得类型补全。',
    },
  },
  additionalProperties: false,
};
const schemaText = `${JSON.stringify(schema, null, 2)}\n`;

const escapeCell = (text) => text.replace(/\|/g, '\\|');
const rows = names.map((name) => {
  const token = tokens.get(name);
  const dark = darkValues.get(name);
  return `| \`${name}\` | ${escapeCell(token.description)} | \`${escapeCell(token.value)}\` | ${
    dark ? `\`${escapeCell(dark)}\`` : '—'
  } |`;
});
const docs = `# Token 一览

> 自动生成，勿手改；来源 \`src/styles/tokens.css\`，运行 \`pnpm generate:tokens\` 更新。
> 每个键都必须有一行说明注释，缺失时生成会失败。

定制方式：\`setTokens({ 'color-action-primary': '...' })\`、\`applyTokens(...)\` 或 Provider \`config.tokens\`；
键可写全名也可省略 \`--uilo-\` 前缀；编辑器可挂载 \`schema/tokens.schema.json\` 获得逐键说明与补全。

| Token | 说明 | 浅色默认 | 深色覆盖 |
| --- | --- | --- | --- |
${rows.join('\n')}
`;

if (process.argv.includes('--check')) {
  const typeCurrent = readFileSync(outUrl, 'utf8');
  const metaCurrent = readFileSync(metaUrl, 'utf8');
  const zLayersCurrent = readFileSync(zLayersUrl, 'utf8');
  const schemaCurrent = readFileSync(schemaUrl, 'utf8');
  const docsCurrent = readFileSync(docsUrl, 'utf8');
  if (
    typeCurrent !== types ||
    metaCurrent !== metaTypes ||
    zLayersCurrent !== zLayers ||
    schemaCurrent !== schemaText ||
    docsCurrent !== docs
  ) {
    console.error(
      'token 类型、元数据、z-index 常量、schema 或文档与 tokens.css 不同步；运行 pnpm generate:tokens 更新',
    );
    process.exit(1);
  }
  console.log(`token 类型、元数据、z-index 常量、schema 与文档已同步：${keys.length} 个键`);
  process.exit(0);
}

writeFileSync(outUrl, types);
writeFileSync(metaUrl, metaTypes);
writeFileSync(zLayersUrl, zLayers);
mkdirSync(new URL('../schema/', import.meta.url), { recursive: true });
mkdirSync(new URL('../docs/', import.meta.url), { recursive: true });
writeFileSync(schemaUrl, schemaText);
writeFileSync(docsUrl, docs);
console.log(`生成 token 类型、元数据、schema 与文档：${keys.length} 个键`);
