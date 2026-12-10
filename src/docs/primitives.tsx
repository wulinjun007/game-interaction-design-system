import { useState, type ReactNode } from 'react';
import type { CatalogItem, ItemStatus } from '@/data/types';
import catalog from '@/data/catalog.json';

export const statusLabel: Record<ItemStatus, string> = catalog.statusLabel as Record<ItemStatus, string>;
export const modules = catalog.modules;
export const items = catalog.items as unknown as CatalogItem[];
export const byId = Object.fromEntries(items.map((i) => [i.id, i])) as Record<string, CatalogItem>;
export const moduleOf = (id: string) => modules.find((m) => m.id === id);

export function StatusBadge({ status }: { status: ItemStatus }) {
  return <span className={`badge badge--${status}`}>{statusLabel[status]}</span>;
}

export function Callout({ kind = 'info', title, children }: { kind?: 'info' | 'warn' | 'todo'; title: string; children: ReactNode }) {
  return (
    <div className={`callout callout--${kind}`}>
      <b>{title}</b>
      {children}
    </div>
  );
}

export function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <table className="table">
      <thead>
        <tr>
          {head.map((h) => (
            <th key={h}>{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r, i) => (
          <tr key={i}>
            {r.map((c, j) => (
              <td key={j}>{c}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/* ------------------------------------------------------------- 代码高亮 */
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
/** 极简 JSX 高亮：仅处理注释 / 字符串 / 标签名，够看即可 */
export function highlight(code: string): string {
  const out: string[] = [];
  let i = 0;
  const n = code.length;
  while (i < n) {
    const rest = code.slice(i);
    let m = /^\{\/\*[\s\S]*?\*\/\}|^\/\/[^\n]*|^\/\*[\s\S]*?\*\//.exec(rest);
    if (m) { out.push(`<span class="tok-c">${esc(m[0])}</span>`); i += m[0].length; continue; }
    m = /^"(?:[^"\\\n]|\\.)*"|^'(?:[^'\\\n]|\\.)*'|^`(?:[^`\\]|\\.)*`/.exec(rest);
    if (m) { out.push(`<span class="tok-s">${esc(m[0])}</span>`); i += m[0].length; continue; }
    m = /^(?:<\/?)[A-Za-z][\w.]*/.exec(rest);
    if (m) { out.push(`<span class="tok-t">${esc(m[0])}</span>`); i += m[0].length; continue; }
    m = /^\b[A-Za-z_$][\w$]*(?==)/.exec(rest);
    if (m) { out.push(`<span class="tok-k">${esc(m[0])}</span>`); i += m[0].length; continue; }
    m = /^\b\d+(?:\.\d+)?\b/.exec(rest);
    if (m) { out.push(`<span class="tok-n">${esc(m[0])}</span>`); i += m[0].length; continue; }
    const ch = code[i];
    out.push(esc(ch));
    i += 1;
  }
  return out.join('');
}

export function CodeBlock({ code, title, lang }: { code: string; title?: string; lang?: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    } catch {
      setCopied(false);
    }
  };
  return (
    <div className="code">
      <div className="code__head">
        <span>{title ?? (lang ? `${lang} 代码` : '代码')}</span>
        <button type="button" className="code__copy" onClick={copy}>
          {copied ? '已复制' : '复制'}
        </button>
      </div>
      <pre dangerouslySetInnerHTML={{ __html: highlight(code) }} />
    </div>
  );
}

export function Tabs({ tabs, value, onChange }: { tabs: { key: string; label: string }[]; value: string; onChange: (k: string) => void }) {
  return (
    <div className="tabs" role="tablist">
      {tabs.map((t) => (
        <button key={t.key} type="button" role="tab" aria-selected={value === t.key} onClick={() => onChange(t.key)}>
          {t.label}
        </button>
      ))}
    </div>
  );
}

export const fmtSize = (s: CatalogItem['size']) => (s ? (s.w ?? '自适应') + ' × ' + (s.h ?? '自适应') : '未导出');
