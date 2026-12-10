import { useState, type ReactNode } from 'react';
import { ChevronDown, ChevronLeft, ChevronRight, ChevronUp } from 'lucide-react';

/* ------------------------------------------------------------ 横向导航 */
export interface TabItem {
  key: string;
  label?: ReactNode;
  icon?: ReactNode;
}
export interface HorizontalTabsProps {
  items: readonly TabItem[];
  value?: string;
  defaultValue?: string;
  onChange?: (key: string) => void;
  /** text 纯文本 · icon-lg 大图标 96×61 · icon-sm 小图标 44×47 */
  variant?: 'text' | 'icon-lg' | 'icon-sm';
  className?: string;
}
export function HorizontalTabs({
  items,
  value,
  defaultValue,
  onChange,
  variant = 'text',
  className = '',
}: HorizontalTabsProps) {
  const [inner, setInner] = useState(defaultValue ?? items[0]?.key);
  const current = value ?? inner;
  return (
    <nav className={`g-tabs ${className}`} role="tablist">
      {items.map((it) => (
        <button
          key={it.key}
          type="button"
          role="tab"
          aria-selected={current === it.key}
          className={`g-tab ${variant === 'icon-lg' ? 'g-tab--icon-lg' : variant === 'icon-sm' ? 'g-tab--icon-sm' : ''}`}
          onClick={() => {
            setInner(it.key);
            onChange?.(it.key);
          }}
        >
          {it.icon}
          {it.label}
        </button>
      ))}
    </nav>
  );
}

/* -------------------------------------------------------- 全屏一级导航 */
export interface NavItem extends TabItem {}
export interface PrimaryNavProps {
  items: readonly NavItem[];
  value?: string;
  defaultValue?: string;
  onChange?: (key: string) => void;
  /** 纯图标 / 图标+文本 / 小圆点+文本 —— 由 item 是否带 icon 决定；两者都无则为纯图标占位 */
  className?: string;
}
export function PrimaryNav({ items, value, defaultValue, onChange, className = '' }: PrimaryNavProps) {
  const [inner, setInner] = useState(defaultValue ?? items[0]?.key);
  const current = value ?? inner;
  return (
    <nav className={`g-nav1 ${className}`}>
      {items.map((it) => (
        <button
          key={it.key}
          type="button"
          aria-selected={current === it.key}
          className="g-nav1__item"
          onClick={() => {
            setInner(it.key);
            onChange?.(it.key);
          }}
        >
          {it.icon}
          {it.label}
        </button>
      ))}
    </nav>
  );
}

/** 小圆点 + 文本 样式 */
export function NavDot() {
  return <span className="g-nav1__dot" aria-hidden />;
}

/* -------------------------------------------------------- 全屏二级导航 */
export interface SecondaryNavItem extends TabItem {
  /** 母页签 */
  parent?: boolean;
  /** 子页签 */
  child?: boolean;
  /** 母页签右侧箭头 */
  arrow?: 'up' | 'down';
}
export interface SecondaryNavProps {
  items: readonly SecondaryNavItem[];
  value?: string;
  defaultValue?: string;
  onChange?: (key: string) => void;
  className?: string;
}
export function SecondaryNav({ items, value, defaultValue, onChange, className = '' }: SecondaryNavProps) {
  const [inner, setInner] = useState(defaultValue ?? items[0]?.key);
  const current = value ?? inner;
  return (
    <nav className={`g-nav2 ${className}`}>
      {items.map((it) => (
        <button
          key={it.key}
          type="button"
          aria-selected={current === it.key}
          className={`g-nav2__item ${it.child ? 'g-nav2__item--sub' : ''}`}
          onClick={() => {
            setInner(it.key);
            onChange?.(it.key);
          }}
        >
          {it.label}
          {it.arrow === 'up' && <CollapseArrow direction="up" glow />}
          {it.arrow === 'down' && <CollapseArrow direction="down" />}
        </button>
      ))}
    </nav>
  );
}

/* ------------------------------------------------------ 特殊全屏导航 */
export interface SpecialNavProps {
  icon: ReactNode;
  selected?: boolean;
  onClick?: () => void;
  className?: string;
}
export function SpecialNav({ icon, selected = false, onClick, className = '' }: SpecialNavProps) {
  return (
    <button type="button" className={`g-special-nav ${className}`} aria-selected={selected} onClick={onClick}>
      <span className="g-special-nav__icon">{icon}</span>
      <span className="g-special-nav__bar" aria-hidden />
    </button>
  );
}

/* -------------------------------------------------- 小导航 / 顶部分类 */
export interface IconToggleProps {
  icon: ReactNode;
  selected?: boolean;
  onClick?: () => void;
  label: string;
  className?: string;
}
export function MiniNav({ icon, selected = false, onClick, label, className = '' }: IconToggleProps) {
  return (
    <button type="button" className={`g-mini-nav ${className}`} aria-selected={selected} aria-label={label} onClick={onClick}>
      {icon}
    </button>
  );
}
export function TopCategory({ icon, selected = false, onClick, label, className = '' }: IconToggleProps) {
  return (
    <button type="button" className={`g-top-category ${className}`} aria-selected={selected} aria-label={label} onClick={onClick}>
      {icon}
    </button>
  );
}
export function Lane({ icon, selected = false, onClick, label, className = '' }: IconToggleProps) {
  return (
    <button type="button" className={`g-lane ${className}`} aria-selected={selected} aria-label={label} onClick={onClick}>
      {icon}
    </button>
  );
}
export function NavIcon({ selected = false, icon, label, className = '' }: { selected?: boolean; icon?: ReactNode; label: string; className?: string }) {
  return (
    <span className={`g-nav-icon ${className}`} aria-selected={selected} role="img" aria-label={label}>
      {icon}
    </span>
  );
}

/* -------------------------------------------------------- 底部导航按钮 */
export interface BottomNavButtonProps {
  icon: ReactNode;
  label: ReactNode;
  state?: 'default' | 'selected' | 'disabled';
  onClick?: () => void;
  className?: string;
}
export function BottomNavButton({ icon, label, state = 'default', onClick, className = '' }: BottomNavButtonProps) {
  return (
    <button type="button" className={`g-bottom-nav ${className}`} data-state={state} disabled={state === 'disabled'} onClick={onClick}>
      <span className="g-bottom-nav__circle" aria-hidden />
      <span className="g-bottom-nav__slot">{icon}</span>
      <span className="g-bottom-nav__label">{label}</span>
    </button>
  );
}

/* ---------------------------------------------------------- 返回+标题 */
export interface BackTitleProps {
  title: ReactNode;
  /** 返回带按钮 */
  withButton?: boolean;
  onBack?: () => void;
  /** 标题右侧按钮区 */
  actions?: ReactNode;
  className?: string;
}
export function BackTitle({ title, withButton, onBack, actions, className = '' }: BackTitleProps) {
  return (
    <div className={`g-back-title ${className}`}>
      <button type="button" className="g-back-title__back" onClick={onBack} aria-label="返回">
        <ChevronLeft size={30} strokeWidth={3} />
      </button>
      <div className="g-back-title__row">
        {title}
        {withButton && actions}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------- 展开收起 */
export function CollapseArrow({ direction = 'down', glow = false, className = '' }: { direction?: 'up' | 'down'; glow?: boolean; className?: string }) {
  const Icon = direction === 'up' ? ChevronUp : ChevronDown;
  return (
    <span className={`g-collapse ${glow ? 'g-collapse--glow' : ''} ${className}`} aria-hidden>
      <Icon size={28} strokeWidth={5} />
    </span>
  );
}

/* --------------------------------------------------------------- 箭头 */
export function Arrow({
  type = 'tutorial',
  direction = 'left',
  className = '',
}: {
  /** side 侧屏浮窗展开箭头 23×43 · tutorial 新手教学弹窗左右切换箭头 30×63 */
  type?: 'side' | 'tutorial';
  direction?: 'left' | 'right';
  className?: string;
}) {
  const Icon = direction === 'left' ? ChevronLeft : ChevronRight;
  return (
    <span className={`g-arrow g-arrow--${type} ${className}`} aria-hidden>
      <Icon size={type === 'tutorial' ? 40 : 28} strokeWidth={5} />
    </span>
  );
}

/* -------------------------------------------------------- 页面指示器 */
export function PageIndicator({ count, current = 0, className = '' }: { count: number; current?: number; className?: string }) {
  return (
    <span className={`g-page-indicator ${className}`} role="tablist" aria-label="页面指示器">
      {Array.from({ length: count }, (_, i) => (
        <i key={i} aria-current={i === current} />
      ))}
    </span>
  );
}
