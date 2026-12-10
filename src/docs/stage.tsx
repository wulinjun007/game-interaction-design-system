import { useState, useLayoutEffect, useRef, type CSSProperties, type ReactNode } from 'react';

/* ------------------------------------------------------------------ Fit
   把「设计稿原始尺寸」的内容等比缩放到容器宽度，并在右上角显示缩放比例。
   用于 1280×720 整屏、弹窗、1137 宽 Toast 等超出文档栏宽度的组件。 */
export function Fit({ children, label, className = '' }: { children: ReactNode; label?: string; className?: string }) {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [height, setHeight] = useState(0);
  useLayoutEffect(() => {
    const o = outer.current;
    const i = inner.current;
    if (!o || !i) return;
    const update = () => {
      const w = i.offsetWidth || 1;
      const k = Math.min(1, o.clientWidth / w);
      setScale(k);
      setHeight(i.offsetHeight * k);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(o);
    ro.observe(i);
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={outer} className={`fit ${className}`} style={{ height }}>
      <div ref={inner} className="fit__inner" style={{ transform: `scale(${scale})` }}>
        {children}
      </div>
      <span className="fit__scale">
        {label ? `${label} · ` : ''}
        {Math.round(scale * 100)}%
      </span>
    </div>
  );
}

/* ------------------------------------------------------------- 舞台与标注 */
export function Stage({ children, className = '', style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  return <div className={`stage ${className}`} style={style}>{children}</div>;
}

/** 单个示例 + 图注 */
export function Item({ label, children, placeholder }: { label?: ReactNode; children: ReactNode; placeholder?: boolean }) {
  return (
    <span className={`item g-root ${placeholder ? 'item--placeholder' : ''}`}>
      {children}
      {label && <span className="item__cap">{label}</span>}
    </span>
  );
}
/** 一组带标题的示例 */
export function Group({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <span className="demo-group">
      {title && <span className="demo-group__title">{title}</span>}
      <span className="demo-row g-root">{children}</span>
    </span>
  );
}
