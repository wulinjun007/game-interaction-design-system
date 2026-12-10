import { useMemo, useState, type ReactNode } from 'react';
import { ExternalLink } from 'lucide-react';
import type { CatalogItem } from '@/data/types';
import { demos } from '@/demos';
import { Fit, Stage } from './stage';
import { Callout, CodeBlock, StatusBadge, Table, Tabs, fmtSize } from './primitives';
import { items, byId, moduleOf } from './primitives';

const sources = import.meta.glob('@/components/game-ui/*.{tsx,css}', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
const sourceOf = (path: string) => sources[`/src/components/game-ui/${path.split('/').pop()}`] ?? '';

/* ---------------------------------------------------------- AI 提示词 */
export function buildPrompt(item: CatalogItem): string {
  const lines: string[] = [];
  lines.push('你在为一个 MOBA 游戏生成交互原型稿（React + 纯 CSS）。设计分辨率 1280×720（窄屏），所有尺寸单位 px。');
  lines.push('请严格使用下面的组件规范，不要发明新的颜色、圆角或字号；标注「待补充」的部分按占位处理，不要自行发挥。');
  lines.push('');
  lines.push('## 全局约束');
  lines.push('- 根节点 className="g-root"，引入 src/components/game-ui/game-ui.css');
  lines.push('- 中文 FZYouHei_GBK（回退 PingFang SC），数字 Bebas；一级文字 26/700，正文 20/500，副标题 22/500，说明 18/500');
  lines.push('- 背景 #0D0E2C / 面板 #14142D / 面板-2 #241E4B；主色蓝 #4A4AFF；金色 #CDB047；文字 白 / #A3BBFF / #808CCD');
  lines.push('- 通用弹窗 S 786×403、M 786×518、L 1154×630；S 级在窄屏中的位置 (247,101)');
  lines.push('');
  lines.push(`## 组件：${item.name}（<${item.component} />）`);
  lines.push(item.summary);
  lines.push(`- 尺寸：${fmtSize(item.size)}${item.size ? '（设计稿 px）' : ''}`);
  lines.push(`- 导入：${item.import}`);
  lines.push('- 用法：');
  lines.push(item.usage);
  lines.push(`- CSS 类：${item.cssClass}`);
  if (item.tokens.length) lines.push(`- 依赖 token：${item.tokens.join(' ')}`);
  const vp = Object.entries(item.variantProps);
  if (vp.length) {
    lines.push('- 变体属性：');
    for (const [k, v] of vp) lines.push(`  - ${k}：${v.join(' / ')}`);
  }
  lines.push(`- 还原状态：${item.status}${item.status === 'done' ? '（已还原）' : item.status === 'partial' ? '（部分还原）' : '（待补充，仅为占位）'}`);
  if (item.todo.length) {
    lines.push('- 待补充（生成时请用占位并保留 TODO 注释）：');
    for (const t of item.todo) lines.push(`  - TODO ${t}`);
  }
  lines.push('');
  lines.push('## 输出要求');
  lines.push('1. 先给出页面结构（哪些区域用了哪些组件），再给出完整 JSX。');
  lines.push('2. 所有组件从 "@/components/game-ui" 导入，尺寸不要写死为其它数值。');
  lines.push('3. 涉及待补充项的地方写 {/* TODO: ... */} 注释。');
  return lines.join('\n');
}

/* ------------------------------------------------------------ 缺省占位 */
function FallbackDemo({ item }: { item: CatalogItem }) {
  return (
    <Stage>
      <div className="demo g-root">
        <span className="item item--placeholder">
          <span className="g-card" style={{ width: item.size?.w ?? 160, height: item.size?.h ?? 120 }}>
            {item.component}
          </span>
          <span className="item__cap">{item.component} · 演示待补充</span>
        </span>
      </div>
    </Stage>
  );
}

/* ------------------------------------------------------------ 组件文档页 */
export function ComponentDoc({ id }: { id: string }) {
  const item = byId[id];
  const [tab, setTab] = useState('preview');
  if (!item) return <p className="lead">未找到组件：{id}</p>;
  const Demo = demos[id];
  const mod = moduleOf(item.module);
  const idx = items.findIndex((i) => i.id === id);
  const prev = items[idx - 1];
  const next = items[idx + 1];
  const code = `${item.import}\n\n${item.usage}`;
  const prompt = useMemo(() => buildPrompt(item), [item]);
  const src = sourceOf(item.source);
  const css = sourceOf('src/components/game-ui/game-ui.css');
  const cssPart = useMemo(() => {
    if (!css) return '';
    const key = item.cssClass.split(' ')[0].replace(/^\./, '');
    const blocks = css.split('\n\n').filter((b) => b.includes(`.${key}`));
    return blocks.join('\n\n') || css;
  }, [css, item.cssClass]);

  return (
    <article>
      <div className="doc-head">
        <div>
          <h1 className="h1">
            {item.name} <span className="small" style={{ fontSize: 15, fontWeight: 500 }}>{item.enName}</span>
          </h1>
          <div className="doc-head__meta">
            <StatusBadge status={item.status} />
            <span className="tag">{mod?.title}</span>
            <span className="tag">{fmtSize(item.size)}</span>
            <span className="tag">{item.component}</span>
            <a className="chip-btn" href={item.figmaUrl} target="_blank" rel="noreferrer">
              <ExternalLink size={13} /> 在 Figma 中查看
            </a>
          </div>
        </div>
      </div>
      <p className="lead">{item.summary}</p>

      <Tabs tabs={[{ key: 'preview', label: '预览' }, { key: 'code', label: '代码' }, { key: 'spec', label: '规格' }, { key: 'ai', label: 'AI 提示词' }]} value={tab} onChange={setTab} />

      {tab === 'preview' && (
        <>
          <Stage>
            <div className="g-root">{Demo ? <Demo /> : <FallbackDemo item={item} />}</div>
          </Stage>
          {item.todo.length > 0 && (
            <Callout kind="todo" title={`待补充 ${item.todo.length} 项`}>
              <ul>
                {item.todo.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </Callout>
          )}
        </>
      )}

      {tab === 'code' && (
        <>
          <h3 className="h3">基本用法</h3>
          <CodeBlock code={code} lang="tsx" title="用法" />
          <h3 className="h3">组件源码 · {item.source}</h3>
          <CodeBlock code={src} lang="tsx" title={item.source} />
          <h3 className="h3">相关样式 · game-ui.css</h3>
          <CodeBlock code={cssPart} lang="css" title={`${item.cssClass} 相关规则`} />
        </>
      )}

      {tab === 'spec' && (
        <>
          <div className="spec-grid">
            <div className="kv"><span>尺寸（设计稿）</span><b>{fmtSize(item.size)}</b></div>
            <div className="kv"><span>React 组件</span><b>{item.component}</b></div>
            <div className="kv"><span>CSS 类</span><b className="mono">{item.cssClass}</b></div>
            <div className="kv"><span>Figma 节点</span><b className="mono">{item.figmaNodeId}</b></div>
          </div>
          <h3 className="h3">变体属性</h3>
          <Table head={['属性', '取值']} rows={Object.entries(item.variantProps).map(([k, v]) => [k, v.join(' / ')])} />
          <h3 className="h3">Figma 变体（{item.variants.length}）</h3>
          <Table head={['节点', '变体名']} rows={item.variants.map((v) => [<code>{v.id}</code>, v.name])} />
          <h3 className="h3">依赖 Token</h3>
          <div className="tokens">{item.tokens.length ? item.tokens.map((t) => <span key={t} className="tag">{t}</span>) : <span className="small">未记录</span>}</div>
          {item.todo.length > 0 && (
            <>
              <h3 className="h3">待补充</h3>
              <Callout kind="todo" title="需要你确认或补充的内容">
                <ul>{item.todo.map((t) => <li key={t}>{t}</li>)}</ul>
              </Callout>
            </>
          )}
        </>
      )}

      {tab === 'ai' && (
        <>
          <p className="p">把下面这段提示词整段交给 AI（Claude / GPT / Gemini / GLM 等），即可让它按本规范生成包含该组件的原型页面。配合 <a href="./llms.txt" target="_blank" rel="noreferrer">llms.txt</a> / <a href="./llms-full.txt" target="_blank" rel="noreferrer">llms-full.txt</a> 一起使用效果更好。</p>
          <CodeBlock code={prompt} lang="markdown" title={`提示词 · ${item.name}`} />
        </>
      )}

      <div className="prevnext">
        {prev ? <a href={`#/components/${prev.id}`}><span className="small">← 上一项</span><b>{prev.name}</b></a> : <span />}
        {next ? <a href={`#/components/${next.id}`}><span className="small">下一项 →</span><b>{next.name}</b></a> : <span />}
      </div>
    </article>
  );
}

/* -------------------------------------------------------------- 通用外壳 */
export function Page({ title, lead, children }: { title: string; lead?: ReactNode; children: ReactNode }) {
  return (
    <article>
      <h1 className="h1">{title}</h1>
      {lead && <p className="lead">{lead}</p>}
      {children}
    </article>
  );
}
export { Fit, Stage };
