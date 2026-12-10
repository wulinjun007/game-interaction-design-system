# 游戏交互组件规范 · Game Interaction Design System

基于 Figma《交互组件》库（73 个组件集）逐个还原的 MOBA 游戏 UI 规范：Design Token、React + 纯 CSS 组件、AI 可读规范文件，以及深色文档站。

**线上地址**：https://wulinjun007.github.io/game-interaction-design-system/

| 状态 | 含义 | 数量 |
| --- | --- | --- |
| 已还原 | 尺寸 / 圆角 / 颜色 / 字重均来自 Figma 导出数据 | 5 |
| 部分还原 | 结构与尺寸已还原，切图纹理与部分子样式为近似 | 41 |
| 待补充 | Figma 中只有切图或未导出结构，按真实尺寸占位 | 26 |

## AI 可读文件
- `public/llms.txt` — 精简规范（全局约束 + 每个组件的尺寸 / 导入 / 用法 / Token / 待补充）
- `public/llms-full.txt` — 完整规范（全部变体）
- `public/ai/manifest.json` — 结构化组件清单
- `public/ai/tokens.json` / `tokens.css` — Design Token
- `public/ai/figma-spec.json` — Figma 节点级规格
- `public/ai/sampled-colors.json` — 切图采样色

## 开发
```bash
npm install
npm run dev       # http://localhost:5188
npm run build     # 自动重新生成 AI 文件后构建
npm run typecheck
```

## 使用组件
组件在 `src/components/game-ui/`，直接复制到任意 React 项目；根节点加 `className="g-root"`。

## 已知限制
- 切图纹理未还原（按钮高光、弹窗底板、导航光效），当前为渐变近似
- 品质色除紫色外为推断值；Hover / 动效未定义
- 美术类组件（头像框、段位框、召唤师技能、卡面、底板等）为占位
- FZYouHei / Bebas 为商业字体，Web 端使用系统字体回退

详见线上「待补充清单」页。
