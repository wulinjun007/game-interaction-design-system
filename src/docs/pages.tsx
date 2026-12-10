import { Sparkles } from 'lucide-react';
import tokens from '@/data/tokens.json';
import {
  BackTitle,
  BottomNavButton,
  Checkbox,
  CurrencyBar,
  Dialog,
  GameButton,
  HorizontalButton,
  HorizontalTabs,
  ItemIcon,
  Mask,
  PrimaryNav,
  Screen,
  Switch,
  TitleButton,
  Toast,
} from '@/components/game-ui';
import { Bell, Crown, Gift, Home as HomeIcon, Settings, Shield, Star, Swords, Trophy, Zap } from 'lucide-react';
import { Fit, Stage } from '@/docs/stage';
import { Callout, CodeBlock, Table, statusLabel } from '@/docs/primitives';
import { Page } from '@/docs/ComponentDoc';
import { items, modules } from '@/docs/primitives';
import type { ItemStatus } from '@/data/types';

/* ------------------------------------------------------------------ 首页 */
export function Home() {
  const count = (s: ItemStatus) => items.filter((i) => i.status === s).length;
  const compModules = modules.filter((m) => m.id !== 'getting-started' && m.id !== 'foundations');
  const figmaSets = new Set(items.flatMap((i) => i.figmaSetIds)).size;
  return (
    <article>
      <h1 className="h1">游戏交互组件规范</h1>
      <p className="lead" style={{ maxWidth: 820 }}>
        基于 Figma《交互组件》库逐个还原的 MOBA 游戏 UI 规范：{figmaSets} 个组件集 → {items.length} 个可复用 React 组件 + CSS Token，并附带 AI 可读的 <a href="./llms.txt" target="_blank" rel="noreferrer">llms.txt</a> / <a href="./ai/manifest.json" target="_blank" rel="noreferrer">manifest.json</a>，用于让 AI 直接按规范输出交互原型稿。标注为「待补充」的地方需要你提供素材或确认。
      </p>
      <div className="hero">
        <div className="hero__stage">
          <Fit label="1280 × 720">
            <Showcase />
          </Fit>
        </div>
        <div className="hero__cards">
          <div className="stat"><b>{figmaSets}</b><span>Figma 组件集</span></div>
          <div className="stat"><b>{items.length}</b><span>文档条目</span></div>
          <div className="stat"><b style={{ color: 'var(--done)' }}>{count('done')}</b><span>{statusLabel.done}</span></div>
          <div className="stat"><b style={{ color: 'var(--partial)' }}>{count('partial')}</b><span>{statusLabel.partial}</span></div>
          <div className="stat"><b style={{ color: 'var(--placeholder)' }}>{count('placeholder')}</b><span>{statusLabel.placeholder}</span></div>
          <a className="stat" href="#/todo" style={{ color: 'var(--accent-2)', textDecoration: 'none' }}>
            <b><Sparkles size={22} /></b>
            <span>查看待补充清单 →</span>
          </a>
        </div>
      </div>

      <h2 className="h2">快速入口</h2>
      <div className="grid">
        <a className="card" href="#/getting-started"><h4>快速开始</h4><p>如何把组件与样式用到你的原型项目里，以及 3 分钟跑通本地预览。</p></a>
        <a className="card" href="#/ai-guide"><h4>AI 使用指南</h4><p>llms.txt / manifest.json / tokens 的用途与提示词模板，让 AI 按规范生成页面。</p></a>
        <a className="card" href="#/foundations"><h4>基础规范</h4><p>颜色、字体、圆角、间距、阴影与屏幕布局，全部来自 Figma 导出数据。</p></a>
        <a className="card" href="#/todo"><h4>待补充清单</h4><p>素材、未导出的结构、需要确认的颜色与状态，按组件汇总。</p></a>
      </div>

      <h2 className="h2">组件模块</h2>
      <div className="grid">
        {compModules.map((m) => (
          <a key={m.id} className="card" href={`#/module/${m.id}`}>
            <h4>{m.title}</h4>
            <p>{m.subtitle}</p>
            <div className="card__foot">
              <span className="small">{items.filter((i) => i.module === m.id).length} 个组件</span>
              <span className="small">进入 →</span>
            </div>
          </a>
        ))}
      </div>
    </article>
  );
}

function Showcase() {
  return (
    <Screen>
      <div style={{ position: 'absolute', left: 40, top: 22 }}>
        <BackTitle title="活动中心" withButton actions={<TitleButton icon={<Settings size={24} />} label="设置" showDot />} />
      </div>
      <div style={{ position: 'absolute', right: 32, top: 34, display: 'flex', gap: 12 }}>
        <CurrencyBar type="coupon" value="9,999" withPlus />
        <CurrencyBar type="gem" value="88" withPlus dot />
      </div>
      <div style={{ position: 'absolute', left: 40, top: 118 }}>
        <HorizontalTabs items={[{ key: 'a', label: '推荐' }, { key: 'b', label: '全部活动' }, { key: 'c', label: '限时' }]} value="b" />
      </div>
      <div style={{ position: 'absolute', left: 40, top: 228, display: 'flex', gap: 18 }}>
        <PrimaryNav value="daily" items={[{ key: 'daily', label: '每日任务', icon: <Star size={40} /> }, { key: 'rank', label: '赛季挑战', icon: <Trophy size={40} /> }, { key: 'guild', label: '公会', icon: <Shield size={40} /> }]} />
        <div style={{ display: 'flex', gap: 16, marginLeft: 20 }}>
          <ItemIcon quality="purple" count={999} art={<Crown size={44} />} />
          <ItemIcon quality="blue" count={5} art={<Zap size={44} />} />
          <ItemIcon quality="green" count={1} art={<Gift size={44} />} />
          <ItemIcon size="small" quality="red" name="限定皮肤" count={1} art={<Swords size={32} />} />
        </div>
      </div>
      <div style={{ position: 'absolute', right: 40, top: 236, display: 'flex', flexDirection: 'column', gap: 14, alignItems: 'flex-end' }}>
        <GameButton level={1} color="yellow">立即参与</GameButton>
        <GameButton level={2}>查看规则</GameButton>
        <HorizontalButton hasNewContent dot icon={<Bell size={18} />}>有新任务</HorizontalButton>
        <div style={{ display: 'flex', gap: 18, alignItems: 'center' }}>
          <Switch checked />
          <Checkbox checked />
        </div>
      </div>
      <div style={{ position: 'absolute', left: 40, bottom: 22, display: 'flex', gap: 12 }}>
        <BottomNavButton icon={<HomeIcon size={24} />} label="Home" />
        <BottomNavButton icon={<Swords size={24} />} label="Peak" state="selected" />
        <BottomNavButton icon={<Trophy size={24} />} label="Rank" />
      </div>
      <div style={{ position: 'absolute', left: 440, bottom: 28 }}>
        <Toast style={{ width: 760, minHeight: 72, padding: '20px 28px' }}>资源优先下载中，下载成功后方可查看</Toast>
      </div>
      <Mask />
      <div style={{ position: 'absolute', left: 247, top: 101 }}>
        <Dialog size="s" title="领取奖励" footer={<><GameButton level={2}>取消</GameButton><GameButton level={2} color="yellow">确定</GameButton></>}>
          确认领取「赛季挑战」奖励吗？领取后将直接发放到邮箱。
        </Dialog>
      </div>
    </Screen>
  );
}

/* -------------------------------------------------------------- 快速开始 */
export function GettingStarted() {
  return (
    <Page title="快速开始" lead="本规范不是 npm 包：组件是纯 React + 纯 CSS 文件，直接复制到任意 Vite / Next / CDN 项目即可使用。">
      <h2 className="h2">1. 复制组件与样式</h2>
      <p className="p">把下面两个目录复制进你的项目（任意位置均可，建议 <span className="mono">src/components/game-ui/</span>）：</p>
      <CodeBlock lang="text" title="目录" code={`src/components/game-ui/
├── index.ts          # 统一入口（会自动引入 game-ui.css）
├── game-ui.css       # 全部样式 + CSS 变量 Token（:root 下 --g-*）
├── buttons.tsx       # 按钮 / 确认取消 / 付费按钮 / 图标按钮 / 横向按钮
├── selection.tsx     # 复选 / 单选 / 开关 / 切换按钮 / 步进器
├── inputs.tsx        # 输入框 / 搜索框 / 搜索按钮 / 下拉选择器
├── navigation.tsx    # 页签 / 全屏导航 / 返回标题 / 箭头 / 指示器
├── display.tsx       # 货币 / 价格 / 标签 / 黄点 / 道具图标 / 品质条
├── feedback.tsx      # Toast / Tip / Loading / 空状态 / 关闭
├── overlays.tsx      # 屏幕 / 遮罩 / 通用弹窗 / 规则 / 剧情 / 奖励
└── placeholders.tsx  # 美术类占位：卡面 / 头像框 / 段位框 / 底板…`} />
      <p className="p small">依赖：<span className="mono">react ≥ 18</span>、<span className="mono">lucide-react</span>（仅用于图标占位，可替换为美术切图）。</p>

      <h2 className="h2">2. 包一层 g-root 并开始使用</h2>
      <CodeBlock lang="tsx" title="App.tsx" code={`import { Screen, GameButton, Dialog, CurrencyBar } from '@/components/game-ui';

export default function App() {
  return (
    <Screen>                                   {/* 1280×720 设计分辨率容器 */}
      <div className="g-root" />
      <CurrencyBar type="coupon" value={9999} withPlus />
      <GameButton level={1} color="yellow">立即参与</GameButton>
      <Dialog size="s" title="提示" footer={<GameButton level={2}>确定</GameButton>}>
        正文内容
      </Dialog>
    </Screen>
  );
}`} />
      <Callout kind="info" title="为什么要 .g-root">
        组件样式全部以 <span className="mono">.g-*</span> 命名并依赖 <span className="mono">--g-*</span> CSS 变量；<span className="mono">.g-root</span> 负责设置游戏字体栈、白色文字与 <span className="mono">box-sizing</span>，避免被业务页面的全局样式污染。
      </Callout>

      <h2 className="h2">3. 设计分辨率与缩放</h2>
      <p className="p">所有尺寸按窄屏 1280×720 设计稿 1:1 输出（宽屏 1560×720 仅左右各扩展 140px）。在非 1280 宽的容器中展示时，请对整个 <span className="mono">&lt;Screen&gt;</span> 做 <span className="mono">transform: scale()</span> 等比缩放，不要单独改组件尺寸。</p>

      <h2 className="h2">4. 组件状态说明</h2>
      <Table head={['状态', '含义', '使用建议']} rows={[
        [<span className="badge badge--done">已还原</span>, '尺寸、圆角、颜色、字重均来自 Figma 导出数据，可直接作为规范使用。', '可放心使用'],
        [<span className="badge badge--partial">部分还原</span>, '结构与尺寸已还原，但切图纹理、部分子样式或 Hover 态为推断。', '可用；细节以 Figma 为准，按「待补充」逐项确认'],
        [<span className="badge badge--placeholder">待补充</span>, 'Figma 中只有切图或未导出内部结构，当前仅为按真实尺寸的占位。', '请提供素材或说明后再作为规范使用'],
      ]} />

      <h2 className="h2">5. 本地运行文档站</h2>
      <CodeBlock lang="bash" title="终端" code={`git clone https://github.com/wulinjun007/game-interaction-design-system.git
cd game-interaction-design-system
npm install
npm run dev          # http://localhost:5188
npm run build        # 构建前会自动重新生成 llms.txt / manifest.json / tokens`} />
    </Page>
  );
}

/* ------------------------------------------------------------ AI 使用指南 */
export function AiGuide() {
  return (
    <Page title="AI 使用指南" lead="让 AI（Claude / GPT / Gemini / GLM 等）读取本规范并按规范输出交互原型稿，而不是凭想象画游戏 UI。">
      <h2 className="h2">AI 可读文件</h2>
      <Table head={['文件', '内容', '怎么用']} rows={[
        [<a href="./llms.txt" target="_blank" rel="noreferrer">llms.txt</a>, '精简版索引：全局约束 + 每个组件一段（尺寸 / 导入 / 用法 / Token / 待补充）。约 1 万 token。', '粘贴到对话，或让支持 URL 的 AI 直接读取'],
        [<a href="./llms-full.txt" target="_blank" rel="noreferrer">llms-full.txt</a>, '完整版：全部 Token、全部变体属性、全部变体清单、待补充项。', '需要逐变体还原时使用'],
        [<a href="./ai/manifest.json" target="_blank" rel="noreferrer">ai/manifest.json</a>, '结构化组件清单（JSON），与 <span className="mono">src/data/catalog.json</span> 同源。', '脚本 / Agent / 低代码平台读取'],
        [<a href="./ai/tokens.json" target="_blank" rel="noreferrer">ai/tokens.json</a>, 'Design Token（颜色 / 字体 / 圆角 / 间距 / 阴影 / 尺寸）。', '生成主题文件、Figma Token Studio 导入'],
        [<a href="./ai/tokens.css" target="_blank" rel="noreferrer">ai/tokens.css</a>, '同上的 CSS 变量版本（--g-*）。', '直接引入项目'],
        [<a href="./ai/figma-spec.json" target="_blank" rel="noreferrer">ai/figma-spec.json</a>, '从 Figma 解析出的节点级规格（每个变体的图层 / 尺寸 / 填充 / 描边 / 效果）。', '需要查某一层为什么会是这个颜色时使用'],
      ]} />

      <h2 className="h2">通用提示词模板</h2>
      <CodeBlock lang="markdown" title="system / 首条消息" code={`你是一个游戏 UI 前端工程师。请严格按照《游戏交互组件规范》生成 React + 纯 CSS 的交互原型稿。

规则：
1. 设计分辨率 1280×720，所有尺寸单位 px；不使用 rem / em / 响应式断点。
2. 只使用规范中列出的组件（从 "@/components/game-ui" 导入）与 Token（--g-*），不要发明新颜色、圆角或字号。
3. 组件从 "@/components/game-ui" 导入；根节点 className="g-root"，容器使用 <Screen>。
4. 规范中标注「待补充」的部分：按占位处理，并在 JSX 中写 {/* TODO: 待补充说明 */}。
5. 输出顺序：先列页面结构（区域 → 组件 → 尺寸位置），再给完整 JSX，最后列出你做了哪些推断。

规范内容如下：
（粘贴 ./llms.txt 全文）`} />
      <CodeBlock lang="markdown" title="单个组件提示词" code={`请阅读 https://wulinjun007.github.io/game-interaction-design-system/llms.txt 与 ./ai/manifest.json，
然后生成「商城 - 皮肤详情」页：顶部返回+标题，右侧货币栏，中间道具图标 ×3，底部一级黄色按钮「购买」与二级蓝色按钮「赠送」，
点击购买弹出 S 级通用弹窗（位置 247,101），弹窗内用付费按钮。所有组件尺寸以规范为准。`} />
      <p className="p small">每个组件页的「AI 提示词」Tab 里还有针对该组件的现成提示词，可直接复制。</p>

      <h2 className="h2">给 AI 的硬性约束（已写入 llms.txt）</h2>
      <ul className="p" style={{ paddingLeft: 18 }}>
        <li>字体：中文 FZYouHei_GBK（商业字体，Web 端回退 PingFang SC / Noto Sans SC），数字 Bebas；</li>
        <li>颜色只允许使用 Token；品质色（白 / 绿 / 蓝 / 紫 / 红）为推断值，使用时必须标 TODO；</li>
        <li>切图纹理（按钮高光、弹窗底纹、导航光效）未还原，当前为渐变近似；</li>
        <li>Figma 未定义 Hover / Pressed / Focus 态，代码中的交互反馈为默认补充，需确认；</li>
        <li>美术类组件（头像框、段位框、召唤师技能、卡面、底板、货币图标、空状态插图等）为占位，需提供素材。</li>
      </ul>

      <h2 className="h2">推荐工作流</h2>
      <Table head={['步骤', '做什么', '产出']} rows={[
        ['1', '在文档站找到要用的组件，复制「AI 提示词」', '提示词'],
        ['2', '把 llms.txt + 组件提示词交给 AI，描述页面区域与跳转关系', '页面结构 + JSX'],
        ['3', '在 1280×720 容器中运行，与 Figma 一比一对照', '原型稿'],
        ['4', '把差异点反馈回文档站（catalog.json 的 todo 字段）', '规范迭代'],
      ]} />
    </Page>
  );
}

/* ------------------------------------------------------------ 待补充清单 */
export function TodoList() {
  const withTodo = items.filter((i) => i.todo.length > 0 || i.status === 'placeholder');
  const total = withTodo.reduce((n, i) => n + i.todo.length, 0);
  const asset = withTodo.filter((i) => i.todo.some((t) => /切图|素材|美术|图标|插图|立绘/.test(t)));
  const structure = withTodo.filter((i) => i.todo.some((t) => /未导出|结构|布局|样式未|字号|颜色未|需定义/.test(t)));
  const confirm = withTodo.filter((i) => i.todo.some((t) => /确认|核对|推断|近似|Hover|动效|补充说明/.test(t)));
  const group = (list: typeof items, title: string) => (
    <>
      <h2 className="h2">{title}<span className="small" style={{ marginLeft: 8 }}>{list.length} 个组件</span></h2>
      <Table head={['组件', '状态', '需要你补充 / 确认']} rows={list.map((i) => [
        <a href={`#/components/${i.id}`}>{i.name}</a>,
        <span className={`badge badge--${i.status}`}>{statusLabel[i.status]}</span>,
        <ul style={{ margin: 0, paddingLeft: 16 }}>{i.todo.map((t) => <li key={t}>{t}</li>)}</ul>,
      ])} />
    </>
  );
  return (
    <Page title="待补充清单" lead={`共 ${withTodo.length} 个组件、${total} 条待补充项。Figma 中只有切图、或未导出内部结构的部分，我都按真实尺寸做了占位，等你提供素材或说明后再替换。`}>
      <Callout kind="todo" title="最高优先级（影响大部分页面）">
        <ul>
          <li><b>字体文件</b>：FZYouHei_GBK 509R / 512B 与 Bebas 的 Web 字体授权与文件，当前用系统字体回退，字形与 Figma 有差异。</li>
          <li><b>通用弹窗底板 CMP-BASEPLATE</b> 的切图与九宫格参数：影响所有弹窗的边框、底纹、角标。</li>
          <li><b>一、二级按钮与导航选中态的底图</b>：当前用渐变近似，若要完全一致请提供切图。</li>
          <li><b>品质色</b>：目前只有「紫色」一个 Figma 变体，其余四色为推断。</li>
          <li><b>Hover / Pressed / 弹窗出入场动效</b>：Figma 未定义，代码中的默认反馈需要你确认或删除。</li>
        </ul>
      </Callout>
      {group(asset, 'A. 需要提供素材（切图 / 图标 / 插图）')}
      {group(structure, 'B. 内部结构未导出，需要补充说明')}
      {group(confirm, 'C. 颜色 / 样式为推断，需要确认')}
      <p className="small">同一个组件可能同时出现在多个分组里。点击组件名可进入详情页查看当前占位效果。</p>
    </Page>
  );
}

/* -------------------------------------------------------------- 基础规范 */
const colorGroupLabel: Record<string, string> = {
  bg: '背景 Background',
  border: '描边 Border',
  primary: '主色（蓝）Primary',
  text: '文字 Text',
  gold: '金色 Gold',
  semantic: '语义色 Semantic',
  quality: '品质色 Quality（推断，待确认）',
  disabled: '禁用 Disabled',
};
type Loose = Record<string, any>;
const T = tokens as Loose;
const colorEntries = (g: string) => Object.entries((T.color as Record<string, Record<string, string>>)[g]).filter(([k]) => !k.startsWith('_'));

function Swatch({ name, value, group }: { name: string; value: string; group: string }) {
  return (
    <div className="swatch">
      <div className="swatch__color" style={{ background: value, backgroundImage: typeof value === 'string' && value.startsWith('linear') ? value : undefined }} />
      <div className="swatch__meta">
        <b title={name}>--g-{group === 'bg' ? 'bg' : group === 'border' ? 'border' : group}-{name}</b>
        <span>{value.length > 22 ? value.slice(0, 20) + '…' : value}</span>
      </div>
    </div>
  );
}

export function FoundationsIndex() {
  return (
    <Page title="基础规范 Foundations" lead="所有数值来自 Figma《交互组件》导出数据；切图底色由切图采样得到（取均值），纹理未还原。">
      <div className="grid">
        <a className="card" href="#/foundations/color"><h4>颜色</h4><p>背景 / 描边 / 主色 / 文字 / 金色 / 语义色 / 品质色 / 禁用，共 70+ Token。</p></a>
        <a className="card" href="#/foundations/font"><h4>字体</h4><p>FZYouHei_GBK 509R / 512B 与 Bebas 数字字体，16 档字号与文字阴影。</p></a>
        <a className="card" href="#/foundations/radius-space"><h4>圆角与间距</h4><p>11 档圆角、8 档间距与常用内边距。</p></a>
        <a className="card" href="#/foundations/effects"><h4>效果与层级</h4><p>投影、发光与遮罩；弹窗层级与出现位置。</p></a>
        <a className="card" href="#/foundations/screen"><h4>屏幕布局</h4><p>窄屏 1280×720 / 宽屏 1560×720 / 通用背景画板 1660×1024。</p></a>
      </div>
      <h2 className="h2">设计原则</h2>
      <Table head={['原则', '说明']} rows={[
        ['尺寸即规范', '所有组件按 1280×720 设计稿 px 输出，不做响应式缩放；需要适配时整体 scale。'],
        ['颜色只用 Token', '组件样式全部引用 --g-* 变量；换肤只改变量。'],
        ['占位而非猜测', 'Figma 未导出的内容按真实尺寸做虚线占位并标注，不编造细节。'],
        ['AI 可读', 'catalog.json 是单一事实来源，文档站与 llms.txt / manifest.json 均由它生成。'],
      ]} />
    </Page>
  );
}

export function Colors() {
  return (
    <Page title="颜色" lead="点击色块上的变量名即可在 game-ui.css 中搜索对应 Token。品质色为推断值。">
      {(Object.keys(colorGroupLabel)).map((g) => (
        <div key={g}>
          <h2 className="h2">{colorGroupLabel[g]}</h2>
          <div className="swatches">
            {colorEntries(g).map(([k, v]) => (
              <Swatch key={k} name={k} value={v} group={g} />
            ))}
          </div>
        </div>
      ))}
    </Page>
  );
}

export function Fonts() {
  const f = T.font;
  return (
    <Page title="字体" lead="Figma 字体 FZYouHei_GBK（方正优黑，商业字体）与 Bebas；Web 端按回退栈渲染，字形有差异，需你确认是否提供授权的 Web 字体文件。">
      <h2 className="h2">字体族</h2>
      <Table head={['用途', 'Figma 字体', 'Web 回退']} rows={[
        ['中文 / 按钮 / 正文', 'FZYouHei_GBK 509R（500）/ 512B（700）', <span className="mono">{(f.family as Record<string, string>).cn}</span>],
        ['数字', 'Bebas', <span className="mono">{(f.family as Record<string, string>).num}</span>],
        ['英文 / 搜索', '—', <span className="mono">{(f.family as Record<string, string>).latin}</span>],
      ]} />
      <h2 className="h2">字号阶梯</h2>
      <Table head={['Token', '字号 / 字重', '用途', '示例']} rows={Object.entries(f.scale as Record<string, { weight: number; size: number; usage: string; family?: string }>).map(([k, v]) => [
        <span className="mono">g-t-{k}</span>,
        `${v.size}px / ${v.weight}${v.family ? ` · ${v.family}` : ''}`,
        v.usage,
        <span className={`g-root g-t-${k}`} style={v.size >= 30 ? { fontSize: 28 } : undefined}>游戏交互 Aa 123</span>,
      ])} />
      <h2 className="h2">文字阴影</h2>
      <p className="p"><span className="mono">{String(f.effect?.['text-shadow'] ?? f.textShadow?.['text-shadow'] ?? '0 4px 4px rgba(0,0,0,.25)')}</span>：用于一级按钮、弹窗标题、道具数量等叠在底图上的文字。</p>
    </Page>
  );
}

export function RadiusSpace() {
  return (
    <Page title="圆角与间距" lead="圆角 11 档、间距 8 档、内边距按组件记录。">
      <h2 className="h2">圆角</h2>
      <div className="swatches">
        {Object.entries(T.radius as Record<string, string>).map(([k, v]) => (
          <div key={k} className="swatch">
            <div className="swatch__color" style={{ background: 'linear-gradient(135deg,#4a4aff,#2a2f7a)', borderRadius: k.includes('circle') || k === 'pill' ? '50%' : v, margin: 8, height: 40 }} />
            <div className="swatch__meta"><b>--g-radius-{k}</b><span>{v}</span></div>
          </div>
        ))}
      </div>
      <h2 className="h2">间距</h2>
      <Table head={['Token', '值', '刻度']} rows={Object.entries(T.space as Record<string, string>).map(([k, v]) => [
        <span className="mono">--g-space-{k}</span>, v,
        <span style={{ display: 'inline-block', width: parseFloat(v) * 4, height: 10, background: 'var(--accent)', borderRadius: 2 }} />,
      ])} />
      <h2 className="h2">内边距</h2>
      <Table head={['Token', '值']} rows={Object.entries((T.pad ?? {}) as Record<string, string>).map(([k, v]) => [<span className="mono">--g-pad-{k}</span>, v])} />
    </Page>
  );
}

export function Effects() {
  return (
    <Page title="效果与层级" lead="投影、发光与遮罩；以及弹窗在屏幕中的出现位置。">
      <h2 className="h2">投影与发光</h2>
      <Table head={['Token', '值', '示例']} rows={Object.entries(T.effect as Record<string, string>).map(([k, v]) => [
        <span className="mono">--g-{k.includes('glow') ? 'glow-ring' : k === 'h-btn-new' ? 'shadow-hbtn-new' : k}</span>, v,
        <span style={{ display: 'inline-block', width: 56, height: 28, background: '#14142d', borderRadius: 6, boxShadow: v }} />,
      ])} />
      <h2 className="h2">遮罩</h2>
      <div className="g-root">
        <Stage>
          <Fit>
            <Screen>
              <div style={{ position: 'absolute', left: 40, top: 40, color: '#fff', display: 'flex', gap: 12 }}>
                <GameButton level={2}>遮罩下层</GameButton>
                <CurrencyBar type="coupon" value={9999} />
              </div>
              <Mask />
              <div style={{ position: 'absolute', left: 247, top: 101 }}>
                <Dialog size="s" title="遮罩上层" footer={<GameButton level={2} color="yellow">确定</GameButton>}>--g-bg-overlay</Dialog>
              </div>
            </Screen>
          </Fit>
        </Stage>
      </div>
      <h2 className="h2">层级与位置</h2>
      <Table head={['层级', '组件', '位置 / 尺寸']} rows={[
        ['0', 'Screen', '1280×720，背景 #0D0E2C'],
        ['1', '页面内容', 'BackTitle 页头、HorizontalTabs 页签、内容区'],
        ['2', 'Mask 遮罩', '全覆盖，linear-gradient(180deg,#1C1A42,#322F61)'],
        ['3', 'Dialog S / M', '786×403 / 786×518，窄屏左上角 (247,101)'],
        ['4', 'Dialog L', '1154×630，窄屏左上角 (63,45)'],
        ['5', 'Toast', '1137 宽，居中显示，自动消失'],
        ['6', 'TutorialDialog', '1057×657，窄屏左上角 (112,32)'],
      ]} />
    </Page>
  );
}

export function ScreenLayout() {
  return (
    <Page title="屏幕布局" lead="窄屏 1280×720 为主设计稿；宽屏 1560×720 仅左右各扩展 140px；通用背景画板 1660×1024 在窄屏下居中溢出裁切（偏移 -211,-152）。">
      <div className="g-root">
        <Stage className="stage--screen">
          <Fit label="窄屏 1280 × 720">
            <Screen>
              <Guides />
              <div style={{ position: 'absolute', left: 247, top: 101, opacity: 0.9 }}>
                <Dialog size="s" title="S 弹窗 (247,101)" footer={null}>786×403</Dialog>
              </div>
              <div style={{ position: 'absolute', left: 63, top: 45, opacity: 0.35 }}>
                <Dialog size="l" title="L 弹窗 (63,45)" footer={null}>1154×630</Dialog>
              </div>
            </Screen>
          </Fit>
        </Stage>
        <Stage className="stage--screen" style={{ marginTop: 12 }}>
          <Fit label="宽屏 1560 × 720">
            <Screen width={1560} height={720}>
              <Guides />
              <div style={{ position: 'absolute', left: 387, top: 101, opacity: 0.9 }}>
                <Dialog size="s" title="S 弹窗（居中）" footer={null}>786×403</Dialog>
              </div>
            </Screen>
          </Fit>
        </Stage>
      </div>
      <Callout kind="todo" title="待补充">
        <ul><li>Figma 中提到「界面布局的 4 种尺寸」，目前只导出 1280×720 与 1560×720 两种，其余 2 种需你补充。</li></ul>
      </Callout>
      <h2 className="h2">基础布局与底板</h2>
      <div className="g-root">
        <Stage>
          <Fit><BaseLayoutPreview /></Fit>
        </Stage>
      </div>
      <p className="small">BaseLayout（通用背景）与 BasePlate（弹窗底板）为整图切图，当前为纯色占位，需你提供素材。</p>
    </Page>
  );
}
function Guides() {
  return (
    <>
      <div style={{ position: 'absolute', inset: '0 140px', borderLeft: '1px dashed #4b62e1', borderRight: '1px dashed #4b62e1' }} />
      <span style={{ position: 'absolute', left: 12, top: 6, color: '#6f79a8', fontSize: 12 }}>窄屏安全区 1280</span>
    </>
  );
}
function BaseLayoutPreview() {
  return <span className="g-base-layout">BaseLayout 1278×720 · 通用背景 1660×1024（待补充素材）</span>;
}

/* ------------------------------------------------------------ 模块概览 */
export function ModulePage({ id }: { id: string }) {
  const mod = modules.find((m) => m.id === id);
  const list = items.filter((i) => i.module === id);
  if (!mod) return <p className="lead">未找到模块：{id}</p>;
  return (
    <Page title={mod.title} lead={mod.subtitle}>
      <div className="grid">
        {list.map((i) => (
          <a key={i.id} className="card" href={`#/components/${i.id}`}>
            <h4>
              <span className={`badge badge--${i.status}`}>{statusLabel[i.status]}</span>
              {i.name}
            </h4>
            <p>{i.summary}</p>
            <div className="card__foot">
              <span className="small mono">{i.component}</span>
              <span className="small">{i.size ? `${i.size.w ?? '自适应'}×${i.size.h ?? '自适应'}` : '尺寸未导出'}</span>
            </div>
          </a>
        ))}
      </div>
    </Page>
  );
}

export function AllComponents() {
  return (
    <Page title="全部组件" lead={`${items.length} 个条目，按模块分组。`}>
      {modules.filter((m) => m.id !== 'getting-started' && m.id !== 'foundations').map((m) => (
        <div key={m.id}>
          <h2 className="h2">{m.title}</h2>
          <div className="grid">
            {items.filter((i) => i.module === m.id).map((i) => (
              <a key={i.id} className="card" href={`#/components/${i.id}`}>
                <h4>
                  <span className={`badge badge--${i.status}`}>{statusLabel[i.status]}</span>
                  {i.name}
                </h4>
                <p>{i.summary}</p>
              </a>
            ))}
          </div>
        </div>
      ))}
    </Page>
  );
}
