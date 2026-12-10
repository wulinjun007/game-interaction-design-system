import { useEffect, useState, type ReactElement, type ReactNode } from 'react';
import { ExternalLink, FileText } from 'lucide-react';
import { ComponentDoc } from '@/docs/ComponentDoc';
import {
  AiGuide,
  AllComponents,
  Colors,
  Effects,
  Fonts,
  FoundationsIndex,
  GettingStarted,
  Home,
  ModulePage,
  ScreenLayout,
  TodoList,
  RadiusSpace,
} from '@/docs/pages';
import { items, modules, statusLabel } from '@/docs/primitives';
import type { ItemStatus } from '@/data/types';

export const REPO_URL = 'https://github.com/wulinjun007/game-interaction-design-system';
const SITE = 'https://wulinjun007.github.io/game-interaction-design-system/';

type Route = { view: 'page'; page: string } | { view: 'module'; id: string } | { view: 'component'; id: string };

function parse(hash: string): Route {
  const path = hash.replace(/^#\/?/, '').replace(/\/$/, '');
  const seg = path.split('/');
  if (seg[0] === 'components' && seg[1]) return { view: 'component', id: seg[1] };
  if (seg[0] === 'module' && seg[1]) return { view: 'module', id: seg[1] };
  return { view: 'page', page: path || 'home' };
}

const staticPages: Record<string, { title: string; el: () => ReactElement }> = {
  home: { title: '介绍', el: Home },
  'getting-started': { title: '快速开始', el: GettingStarted },
  'ai-guide': { title: 'AI 使用指南', el: AiGuide },
  todo: { title: '待补充清单', el: TodoList },
  all: { title: '全部组件', el: AllComponents },
  foundations: { title: '基础规范', el: FoundationsIndex },
  'foundations/color': { title: '颜色', el: Colors },
  'foundations/font': { title: '字体', el: Fonts },
  'foundations/radius-space': { title: '圆角与间距', el: RadiusSpace },
  'foundations/effects': { title: '效果与层级', el: Effects },
  'foundations/screen': { title: '屏幕布局', el: ScreenLayout },
};

function useHash() {
  const [hash, setHash] = useState(() => window.location.hash);
  useEffect(() => {
    const on = () => setHash(window.location.hash);
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return hash;
}

function NavLink({ href, active, children, status }: { href: string; active: string; children: ReactNode; status?: ItemStatus }) {
  return (
    <a className={`nav-item ${active === href ? 'active' : ''}`} href={href}>
      {children}
      {status && <span className={`dot dot--${status}`} />}
    </a>
  );
}

function Sidebar({ current }: { current: string }) {
  const compModules = modules.filter((m) => m.id !== 'getting-started' && m.id !== 'foundations');
  const byStatus = (s: ItemStatus) => items.filter((i) => i.status === s).length;
  return (
    <aside className="sidebar">
      <a className="brand" href="#/">
        <span className="brand__logo">G</span>
        <span>
          <span className="brand__name">游戏交互组件规范</span>
          <br />
          <span className="brand__sub">Game Interaction DS · v0.1</span>
        </span>
      </a>
      <div className="nav-group">快速开始</div>
      <NavLink href="#/" active={current}>介绍</NavLink>
      <NavLink href="#/getting-started" active={current}>快速开始</NavLink>
      <NavLink href="#/ai-guide" active={current}>AI 使用指南</NavLink>
      <NavLink href="#/todo" active={current}>待补充清单</NavLink>
      <NavLink href="#/all" active={current}>全部组件</NavLink>
      <div className="nav-group">基础规范</div>
      <NavLink href="#/foundations" active={current}>概览</NavLink>
      <NavLink href="#/foundations/color" active={current}>颜色</NavLink>
      <NavLink href="#/foundations/font" active={current}>字体</NavLink>
      <NavLink href="#/foundations/radius-space" active={current}>圆角与间距</NavLink>
      <NavLink href="#/foundations/effects" active={current}>效果与层级</NavLink>
      <NavLink href="#/foundations/screen" active={current}>屏幕布局</NavLink>
      {compModules.map((m) => {
        const list = items.filter((i) => i.module === m.id);
        return (
          <div key={m.id}>
            <div className="nav-group">
              {m.title.replace(/ [A-Za-z]+$/, '')}
              <span className="count">{list.length}</span>
            </div>
            {list.map((i) => (
              <NavLink key={i.id} href={`#/components/${i.id}`} active={current} status={i.status}>
                {i.name.replace(/^[A-Z]+(-[A-Z0-9]+)+\s+/, '')}
              </NavLink>
            ))}
          </div>
        );
      })}
      <div className="nav-group" style={{ marginTop: 18 }}>还原状态</div>
      <div style={{ padding: '4px 10px', display: 'flex', flexWrap: 'wrap', gap: 6 }}>
        {(Object.keys(statusLabel) as ItemStatus[]).map((s) => (
          <span key={s} className={`badge badge--${s}`}>{statusLabel[s]} {byStatus(s)}</span>
        ))}
      </div>
    </aside>
  );
}

export default function App() {
  const hash = useHash();
  const route = parse(hash);
  const current = hash.replace(/^#/, '') || '#/';
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [hash]);

  let body: ReactNode;
  let title = '';
  let crumb: ReactNode = null;
  if (route.view === 'component') {
    const item = items.find((i) => i.id === route.id);
    const mod = modules.find((m) => m.id === item?.module);
    title = item?.name ?? '组件';
    crumb = (
      <span className="crumbs">
        <a href={`#/module/${mod?.id}`}>{mod?.title}</a>
        <i>/</i>
        <b>{item?.name ?? route.id}</b>
      </span>
    );
    body = <ComponentDoc id={route.id} />;
  } else if (route.view === 'module') {
    const mod = modules.find((m) => m.id === route.id);
    title = mod?.title ?? '模块';
    crumb = (
      <span className="crumbs">
        <a href="#/all">全部组件</a>
        <i>/</i>
        <b>{mod?.title}</b>
      </span>
    );
    body = <ModulePage id={route.id} />;
  } else {
    const page = staticPages[route.page] ?? staticPages.home;
    title = page.title;
    crumb = (
      <span className="crumbs">
        <b>{page.title}</b>
      </span>
    );
    body = <page.el />;
  }
  useEffect(() => {
    document.title = `${title} · 游戏交互组件规范`;
  }, [title]);

  return (
    <div className="app">
      <Sidebar current={current} />
      <div className="main">
        <header className="topbar">
          {crumb}
          <div className="topbar__actions">
            <a className="chip-btn" href="./llms.txt" target="_blank" rel="noreferrer"><FileText size={13} /> llms.txt</a>
            <a className="chip-btn" href={`${SITE}ai/manifest.json`} target="_blank" rel="noreferrer">manifest.json</a>
            <a className="chip-btn" href={REPO_URL} target="_blank" rel="noreferrer"><ExternalLink size={13} /> GitHub</a>
          </div>
        </header>
        <main className="content">{body}</main>
      </div>
    </div>
  );
}
