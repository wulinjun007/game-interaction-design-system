#!/usr/bin/env node
/**
 * 生成 AI 可读文件（单一事实来源：src/data/catalog.json + tokens.json）
 *   public/llms.txt           精简版规范（给 AI 直接粘贴 / 读取）
 *   public/llms-full.txt      完整版规范（全部变体 + 待补充）
 *   public/ai/manifest.json   结构化组件清单
 *   public/ai/tokens.json     Design Token
 *   public/ai/tokens.css      Design Token 的 CSS 变量版本
 *   public/ai/figma-spec.json Figma 节点级规格
 *   public/ai/sampled-colors.json 切图采样色
 */
import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => readFileSync(join(root, p), 'utf8');
const write = (p, s) => {
  mkdirSync(dirname(join(root, p)), { recursive: true });
  writeFileSync(join(root, p), s);
};

const catalog = JSON.parse(read('src/data/catalog.json'));
const tokens = JSON.parse(read('src/data/tokens.json'));
const pkg = JSON.parse(read('package.json'));
const version = pkg.version;
const site = 'https://wulinjun007.github.io/game-interaction-design-system/';
const fmtSize = (s) => (s ? `${s.w ?? '自适应'}×${s.h ?? '自适应'}` : '未导出');
const statusText = { done: '已还原', partial: '部分还原', placeholder: '待补充' };

/* ---------------------------------------------------------------- 全局约束 */
const globalRules = `# 游戏交互组件规范（Game Interaction Design System）v${version}

> 来源：Figma《交互组件》组件库（73 个组件集 / ${catalog.items.length} 个文档条目）逐个还原。
> 用途：让 AI 按本规范直接生成 MOBA 游戏 UI 的交互原型稿（React + 纯 CSS）。
> 站点：${site} · 完整规范：${site}llms-full.txt · 结构化清单：${site}ai/manifest.json

## 全局约束（必须遵守）
1. 设计分辨率 1280×720（窄屏）；宽屏 1560×720 仅左右各扩展 140px；所有尺寸单位 px，不使用 rem / 响应式断点。
2. 组件从 "@/components/game-ui" 导入（源码：src/components/game-ui/），样式文件 game-ui.css；根节点 className="g-root"，整屏容器用 <Screen>。
3. 颜色只能使用 Token（CSS 变量 --g-*）：
   背景 #0D0E2C(bg-screen) / #14142D(panel) / #241E4B(panel-2) / #0D1027(input) / #0C0D2A(dialog)
   主色蓝 #4A4AFF(500) / #4D67F3(450) / #4A5CFD(pay) / #3856FD(nav-glow)
   文字 白(primary) / #A3BBFF(secondary) / #808CCD(tertiary) / #838591(muted) / #5B84FB(link)
   金色 #CDB047(500) / #CDAD48(400) / #D1C39C(300) / #FFD553(glow)
   语义 成功 #55E591 · 使用中 #7797D2 · 危险 #AD2E2C / #F4526C · 强调 #B3FFFA
   禁用 #838591 / #797A89 / #918E83 / #7A7B8A
4. 字体：中文 FZYouHei_GBK 509R(500) / 512B(700)（Web 回退 PingFang SC / Noto Sans SC），数字 Bebas。
   字号：显示 48/44/38/36/34 · 标题 32/30/28 · 一级按钮 26/700 · 正文 24/20 · 副标题 22 · 说明 18 · 数字 24/22。
   文字阴影 0 4px 4px rgba(0,0,0,.25) 用于一级按钮、弹窗标题、道具数量。
5. 圆角：标签 2 · 道具 2.25 · 控件 4 · 选项 5 · 小胶囊 12/16 · 中胶囊 20 · 大胶囊 24 · 胶囊 100px / 圆 9999px。
6. 间距：2 / 4 / 8 / 12 / 16 / 25 / 33。投影：0 4px 4px .25 · 0 3px 10px .22 · 0 8px 24px .35。
7. 弹窗：S 786×403 / M 786×518（窄屏位置 247,101），L 1154×630（位置 63,45）；新手教学 1057×657（位置 112,32）；Toast 宽 1137 居中。
8. 遮罩：linear-gradient(180deg,#1C1A42,#201F4A 55%,#322F61)。

## 已知限制（生成时必须保留 TODO）
- 切图纹理未还原（按钮高光、弹窗底板、导航选中光效、提示背景），当前为渐变 / 纯色近似。
- 品质色（白 #F2F1FA / 绿 #00F71D / 蓝 #0E90ED / 紫 #8400FF / 红 #FF0000）为推断值。
- Figma 未定义 Hover / Pressed / 弹窗出入场动效；代码里的交互反馈为默认补充。
- 美术类组件（头像 / 头像框 / 段位框 / 召唤师技能 / 卡面 / 铭牌 / 底板 / 货币图标 / 空状态插图 / 奖励展示等）为占位。
- 标注「待补充」的细节请按占位处理，并在 JSX 中写 {/* TODO: ... */}。

## 组件状态
- 已还原：尺寸、圆角、颜色、字重均来自 Figma 导出数据，可直接使用。
- 部分还原：结构与尺寸已还原，部分子样式为推断，以「待补充」为准。
- 待补充：Figma 中只有切图或未导出内部结构，仅为按真实尺寸的占位。
`;

/* ------------------------------------------------------------ 组件条目文本 */
function itemBlock(i, full) {
  const lines = [];
  lines.push(`### ${i.name} · <${i.component} />  [${statusText[i.status]}]`);
  lines.push(i.summary);
  lines.push(`- 尺寸：${fmtSize(i.size)}${i.size ? ' px' : ''}`);
  lines.push(`- 导入：${i.import}`);
  lines.push('- 用法：');
  lines.push(...i.usage.split('\n').map((l) => '  ' + l));
  lines.push(`- CSS：${i.cssClass}`);
  if (i.tokens.length) lines.push(`- Token：${i.tokens.join(' ')}`);
  const vp = Object.entries(i.variantProps);
  if (vp.length) {
    lines.push('- 变体属性：');
    for (const [k, v] of vp) lines.push(`  - ${k}：${v.join(' / ')}`);
  }
  if (full && i.variants.length) {
    lines.push(`- Figma 变体（${i.variants.length}）：`);
    for (const v of i.variants) lines.push(`  - ${v.id} ${v.name}`);
    lines.push(`- Figma：${i.figmaUrl}`);
  }
  if (i.todo.length) {
    lines.push('- 待补充：');
    for (const t of i.todo) lines.push(`  - TODO ${t}`);
  }
  return lines.join('\n');
}

const moduleTitle = Object.fromEntries(catalog.modules.map((m) => [m.id, m.title]));
const compModules = catalog.modules.filter((m) => m.id !== 'getting-started' && m.id !== 'foundations');

/* --------------------------------------------------------------- llms.txt */
const short = [
  globalRules.trimEnd(),
  '',
  `## 组件清单（${catalog.items.length}）`,
  ...compModules.map((m) => {
    const list = catalog.items.filter((i) => i.module === m.id);
    return `\n## ${m.title.replace(/ [A-Za-z]+$/, '')}（${m.id}）\n\n${list.map((i) => itemBlock(i, false)).join('\n\n')}`;
  }),
  '',
  '## 输出要求',
  '1. 先给出页面结构（区域 → 组件 → 位置尺寸），再给出完整 JSX。',
  '2. 所有组件从 "@/components/game-ui" 导入；尺寸不要写死为规范以外的数值。',
  '3. 涉及待补充项的地方写 {/* TODO: ... */} 注释，不要自行发挥。',
  '',
].join('\n');
write('public/llms.txt', short);

/* ---------------------------------------------------------- llms-full.txt */
const tokenSection = Object.entries(tokens.color)
  .map(([g, vals]) => `### ${g}\n${Object.entries(vals).filter(([k]) => !k.startsWith('_')).map(([k, v]) => `- ${g}.${k}: ${v}`).join('\n')}`)
  .join('\n');
const full = [
  globalRules.trimEnd(),
  '',
  '## Design Token（完整）',
  '### color',
  tokenSection,
  '### font.scale',
  Object.entries(tokens.font.scale)
    .map(([k, v]) => `- ${k}: ${v.size}px / ${v.weight}${v.family ? ' / ' + v.family : ''} — ${v.usage}`)
    .join('\n'),
  `### font.effect\n- text-shadow: ${tokens.font.effect?.['text-shadow'] ?? '0 4px 4px rgba(0,0,0,.25)'}`,
  '### radius',
  Object.entries(tokens.radius).map(([k, v]) => `- ${k}: ${v}`).join('\n'),
  '### space',
  Object.entries(tokens.space).map(([k, v]) => `- ${k}: ${v}`).join('\n'),
  '### padding',
  Object.entries(tokens.pad ?? {}).map(([k, v]) => `- ${k}: ${v}`).join('\n'),
  '### effect',
  Object.entries(tokens.effect).map(([k, v]) => `- ${k}: ${v}`).join('\n'),
  '### size',
  Object.entries(tokens.size).map(([k, v]) => `- ${k}: ${JSON.stringify(v)}`).join('\n'),
  '',
  `## 组件（完整）`,
  ...compModules.map((m) => {
    const list = catalog.items.filter((i) => i.module === m.id);
    return `\n## ${m.title}（${m.id}）\n${m.subtitle}\n\n${list.map((i) => itemBlock(i, true)).join('\n\n')}`;
  }),
  '',
  '## 待补充总表',
  ...catalog.items.filter((i) => i.todo.length).flatMap((i) => i.todo.map((t) => `- ${i.name}（${i.component}）：${t}`)),
  '',
].join('\n');
write('public/llms-full.txt', full);

/* ----------------------------------------------------------- manifest.json */
const manifest = {
  name: 'game-interaction-design-system',
  version,
  description: pkg.description,
  site,
  llms: `${site}llms.txt`,
  llmsFull: `${site}llms-full.txt`,
  source: tokens.meta.source,
  designResolution: tokens.meta.designResolution,
  importPath: '@/components/game-ui',
  cssFile: 'src/components/game-ui/game-ui.css',
  fontFamily: tokens.font.family,
  statusLabel: catalog.statusLabel,
  moduleTitle,
  modules: compModules.map((m) => ({ id: m.id, title: m.title, subtitle: m.subtitle, items: catalog.items.filter((i) => i.module === m.id).map((i) => i.id) })),
  tokens: `${site}ai/tokens.json`,
  tokensCss: `${site}ai/tokens.css`,
  figmaSpec: `${site}ai/figma-spec.json`,
  sampledColors: `${site}ai/sampled-colors.json`,
  globalRules: [
    '设计分辨率 1280×720，所有尺寸单位 px',
    '颜色只用 --g-* Token',
    '根节点 className="g-root"，整屏容器 <Screen>',
    '待补充项按占位处理并写 TODO 注释',
    '弹窗 S/M 位置 247,101；L 位置 63,45；新手教学 位置 112,32',
  ],
  components: catalog.items.map((i) => ({ ...i, statusText: statusText[i.status], sizeText: fmtSize(i.size) })),
};
write('public/ai/manifest.json', JSON.stringify(manifest, null, 2) + '\n');

/* --------------------------------------------------------- tokens / css */
write('public/ai/tokens.json', JSON.stringify(tokens, null, 2) + '\n');

const toKebab = (s) => s;
const cssLines = [`/* 自动生成：npm run gen:ai — 与 src/components/game-ui/game-ui.css 的 :root 保持一致 */`, ':root {'];
for (const [g, vals] of Object.entries(tokens.color)) {
  for (const [k, v] of Object.entries(vals)) {
    if (k.startsWith('_')) continue;
    const prefix = { bg: 'bg', border: 'border', primary: 'primary', text: 'text', gold: 'gold', semantic: 'semantic', quality: 'quality', disabled: 'disabled' }[g];
    cssLines.push(`  --g-${prefix}-${toKebab(k)}: ${v.toLowerCase()};`);
  }
}
cssLines.push(`  --g-font-cn: ${(tokens.font.family.cn || '').replace(/"/g, '"')};`);
cssLines.push(`  --g-font-num: ${tokens.font.family.num};`);
cssLines.push(`  --g-font-latin: ${tokens.font.family.latin};`);
for (const [k, v] of Object.entries(tokens.radius)) cssLines.push(`  --g-radius-${k}: ${v};`);
for (const [k, v] of Object.entries(tokens.space)) cssLines.push(`  --g-space-${k}: ${v};`);
for (const [k, v] of Object.entries(tokens.effect)) {
  const name = k === 'glow-ring' ? 'glow-ring' : k === 'h-btn-new' ? 'shadow-hbtn-new' : k;
  cssLines.push(`  --g-${name}: ${v};`);
}
cssLines.push('}', '');
write('public/ai/tokens.css', cssLines.join('\n'));

/* -------------------------------------------------------- figma 原始规格 */
copyFileSync(join(root, 'src/data/figma-spec.json'), join(root, 'public/ai/figma-spec.json'));
copyFileSync(join(root, 'src/data/sampled-colors.json'), join(root, 'public/ai/sampled-colors.json'));

const sizes = ['public/llms.txt', 'public/llms-full.txt', 'public/ai/manifest.json', 'public/ai/tokens.json', 'public/ai/tokens.css']
  .map((p) => `${p} ${(read(p).length / 1024).toFixed(1)}KB`)
  .join(' · ');
console.log(`[gen-ai-docs] ${catalog.items.length} components · ${sizes}`);
