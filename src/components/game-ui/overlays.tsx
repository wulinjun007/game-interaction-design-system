import type { CSSProperties, ReactNode } from 'react';
import { CloseButton } from './feedback';
import { HorizontalTabs, PageIndicator, SecondaryNav, type TabItem } from './navigation';
import { Arrow } from './navigation';
import { GameButton } from './buttons';

/* ------------------------------------------------------------------ 屏幕 */
export interface ScreenProps {
  /** 窄屏 1280×720 · 宽屏 1560×720 */
  width?: number;
  height?: number;
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
  onClick?: () => void;
}
export function Screen({ width = 1280, height = 720, children, className = '', style, onClick }: ScreenProps) {
  return (
    <div className={`g-screen ${className}`} style={{ width, height, ...style }} onClick={onClick}>
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ 遮罩 */
export interface MaskProps {
  /** 覆盖在最近 position:relative 的父级上 */
  className?: string;
}
export function Mask({ className = '' }: MaskProps) {
  return <div className={`g-mask ${className}`} aria-hidden />;
}

/* -------------------------------------------------------------- 通用弹窗 */
export type DialogSize = 's' | 'm' | 'l';
export interface DialogProps {
  /** s 786×403 · m 786×518 · l 1154×630 */
  size?: DialogSize;
  title?: ReactNode;
  children?: ReactNode;
  footer?: ReactNode;
  /** 右上角关闭按钮 */
  closable?: boolean;
  onClose?: () => void;
  /** L 级：有侧栏 / 顶部有横向导航 */
  layout?: 'plain' | 'sidebar' | 'tabs';
  sidebar?: readonly TabItem[];
  tabs?: readonly TabItem[];
  className?: string;
}
export function Dialog({
  size = 'm',
  title,
  children,
  footer,
  closable = true,
  onClose,
  layout = 'plain',
  sidebar,
  tabs,
  className = '',
}: DialogProps) {
  const isRow = size === 'l' && layout === 'sidebar';
  return (
    <section className={`g-dialog g-dialog--${size} ${isRow ? 'g-dialog--row' : ''} ${className}`} role="dialog" aria-modal="true" aria-label={typeof title === 'string' ? title : undefined}>
      {closable && (
        <span className="g-dialog__close">
          <CloseButton size={size === 'l' ? 'large' : 'small'} onClick={onClose} />
        </span>
      )}
      {isRow && sidebar && (
        <div className="g-dialog__side">
          <SecondaryNav items={sidebar} />
        </div>
      )}
      <div className="g-dialog__main">
        {title && <h2 className="g-dialog__title">{title}</h2>}
        {size === 'l' && layout === 'tabs' && tabs && (
          <div className="g-dialog__topnav">
            <HorizontalTabs items={tabs} />
          </div>
        )}
        <div className="g-dialog__body">{children}</div>
        {footer && <div className="g-dialog__footer">{footer}</div>}
      </div>
    </section>
  );
}

/* -------------------------------------------------------- 三级通用弹窗 S */
export type DialogSVariant = 'two-buttons' | 'single-with-check' | 'type-5';
export interface DialogSProps {
  variant?: DialogSVariant;
  title?: ReactNode;
  children?: ReactNode;
  onConfirm?: () => void;
  onCancel?: () => void;
}
/** ⚠ 「弹窗常用类型 5」内容未导出，type-5 目前按单按钮展示 */
export function DialogS({ variant = 'two-buttons', title, children, onConfirm, onCancel }: DialogSProps) {
  const two = variant === 'two-buttons';
  return (
    <Dialog size="s" title={title} closable={two} onClose={onCancel} footer={two ? <><GameButton level={2} color="blue" onClick={onCancel}>取消</GameButton><GameButton level={2} color="yellow" onClick={onConfirm}>确定</GameButton></> : <GameButton level={1} color="yellow" onClick={onConfirm}>确定</GameButton>}>
      {children}
      {variant === 'single-with-check' && (
        <label className="g-dialog__check">
          <input type="checkbox" /> 不再提示
        </label>
      )}
    </Dialog>
  );
}

/* -------------------------------------------------------- 二级通用弹窗 M */
export type DialogMVariant = 'single' | 'two-buttons' | 'purchase' | 'rules';
export interface DialogMProps {
  variant?: DialogMVariant;
  title?: ReactNode;
  children?: ReactNode;
  onConfirm?: () => void;
  onCancel?: () => void;
}
/** ⚠ 「购买道具」布局未导出，purchase 目前按「内容 + 付费按钮」展示 */
export function DialogM({ variant = 'two-buttons', title, children, onConfirm, onCancel }: DialogMProps) {
  const footer =
    variant === 'two-buttons' ? (
      <>
        <GameButton level={2} color="blue" onClick={onCancel}>取消</GameButton>
        <GameButton level={2} color="yellow" onClick={onConfirm}>确定</GameButton>
      </>
    ) : variant === 'purchase' ? (
      <GameButton level={1} color="yellow" onClick={onConfirm}>购买</GameButton>
    ) : (
      <GameButton level={1} color="yellow" onClick={onConfirm}>确定</GameButton>
    );
  return (
    <Dialog size="m" title={title} footer={footer} onClose={onCancel}>
      {children}
    </Dialog>
  );
}

/* -------------------------------------------------------- 一级通用弹窗 L */
export type DialogLLayout = 'sidebar' | 'tabs';
export interface DialogLProps {
  layout?: DialogLLayout;
  title?: ReactNode;
  sidebar?: readonly TabItem[];
  tabs?: readonly TabItem[];
  children?: ReactNode;
  onClose?: () => void;
}
export function DialogL({ layout = 'sidebar', title, sidebar, tabs, children, onClose }: DialogLProps) {
  return (
    <Dialog size="l" title={title} layout={layout} sidebar={sidebar} tabs={tabs} onClose={onClose}>
      {children}
    </Dialog>
  );
}

/* -------------------------------------------------------------- 规则弹窗 */
export interface RulesDialogProps {
  tabs?: readonly string[];
  active?: string;
  children?: ReactNode;
  onClose?: () => void;
}
/** 规则弹窗：M 底板 + 顶部双页签（规则 / 教程） */
export function RulesDialog({ tabs = ['规则', '教程'], active = '规则', children, onClose }: RulesDialogProps) {
  return (
    <section className="g-rules" role="dialog" aria-modal="true" aria-label="规则">
      <span className="g-dialog__close">
        <CloseButton size="small" onClick={onClose} />
      </span>
      <HorizontalTabs items={tabs.map((t) => ({ key: t, label: t }))} value={active} />
      <div className="g-rules__body">{children}</div>
    </section>
  );
}

/* -------------------------------------------------------- 通屏弹窗（占位） */
/** ⚠ 占位：内部结构未导出，当前为「标题 + 两个按钮」的推断布局 */
export function FullDialog({ title = '标题', onConfirm, onCancel }: { title?: ReactNode; onConfirm?: () => void; onCancel?: () => void }) {
  return (
    <Screen className="g-full-dialog">
      <Mask />
      <h2 className="g-full-dialog__title" style={{ position: 'relative' }}>{title}</h2>
      <div style={{ position: 'relative', display: 'flex', gap: 24 }}>
        <GameButton level={1} color="blue" onClick={onCancel}>取消</GameButton>
        <GameButton level={1} color="yellow" onClick={onConfirm}>确定</GameButton>
      </div>
    </Screen>
  );
}

/* ---------------------------------------------------- 活动专属弹窗（占位） */
/** ⚠ 占位：内部结构未导出 */
export function ActivityDialog({ section = 'rules', children }: { section?: 'rules' | 'tutorial'; children?: ReactNode }) {
  return (
    <Screen className="g-activity-dialog">
      <Mask />
      <div style={{ position: 'relative', margin: 'auto', textAlign: 'center' }}>
        <h2 className="g-t-title-32">{section === 'rules' ? '活动规则' : '活动教学'}</h2>
        <p className="g-t-body-20" style={{ color: 'var(--g-text-secondary)', marginTop: 12 }}>{children ?? '（待补充内容）'}</p>
      </div>
    </Screen>
  );
}

/* -------------------------------------------------------- 新手教学弹窗 */
export interface TutorialDialogProps {
  children?: ReactNode;
  page?: number;
  total?: number;
  onPageChange?: (page: number) => void;
  onClose?: () => void;
}
/** ⚠ 插图区未导出，当前为推断布局：内容 + 左右切换箭头 + 分页指示器 */
export function TutorialDialog({ children, page = 0, total = 3, onPageChange, onClose }: TutorialDialogProps) {
  return (
    <section className="g-tutorial" role="dialog" aria-modal="true" aria-label="新手教学">
      <span className="g-dialog__close">
        <CloseButton size="small" onClick={onClose} />
      </span>
      <span className="g-tutorial__arrow" style={{ left: 48 }}>
        <button type="button" className="g-arrow-btn" onClick={() => onPageChange?.(Math.max(0, page - 1))} aria-label="上一页">
          <Arrow type="tutorial" direction="left" />
        </button>
      </span>
      <span className="g-tutorial__arrow" style={{ right: 48 }}>
        <button type="button" className="g-arrow-btn" onClick={() => onPageChange?.(Math.min(total - 1, page + 1))} aria-label="下一页">
          <Arrow type="tutorial" direction="right" />
        </button>
      </span>
      <div className="g-tutorial__content">{children}</div>
      <PageIndicator count={total} current={page} />
    </section>
  );
}

/* -------------------------------------------------------------- 分享（占位） */
/** ⚠ 占位：分享按钮、标题、底板均为切图且未导出 */
export function Share({ variant = 'system', children }: { variant?: 'system' | 'activity'; children?: ReactNode }) {
  return (
    <Screen className="g-share">
      <Mask />
      <div className="g-share__panel" style={{ position: 'relative' }}>
        {children ?? (
          <>
            {Array.from({ length: variant === 'system' ? 5 : 3 }, (_, i) => (
              <span key={i} className="g-share__slot" />
            ))}
          </>
        )}
      </div>
    </Screen>
  );
}

/* ---------------------------------------------------------- 剧情对话浮层 */
export type StoryLayout = 'single' | 'double-left' | 'double-right';
export interface StoryOverlayProps {
  layout?: StoryLayout;
  speaker?: ReactNode;
  text?: ReactNode;
  /** 人物立绘（美术资源） */
  figure?: ReactNode;
  className?: string;
}
export function StoryOverlay({ layout = 'single', speaker, text, figure, className = '' }: StoryOverlayProps) {
  const bubble = (
    <StoryBubble side={layout === 'double-right' ? 'left' : 'left'} speaker={speaker}>
      {text}
    </StoryBubble>
  );
  return (
    <Screen className={`g-story g-story--${layout} ${className}`}>
      {layout === 'double-left' && <span className="g-story__figure">{figure ?? '立绘 A'}</span>}
      {layout === 'double-right' && (
        <>
          {bubble}
          <span className="g-story__figure">{figure ?? '立绘 B'}</span>
        </>
      )}
      {layout !== 'double-right' && bubble}
    </Screen>
  );
}

/* ---------------------------------------------------------- 剧情对话气泡 */
export interface StoryBubbleProps {
  side?: 'left' | 'right';
  speaker?: ReactNode;
  children?: ReactNode;
  className?: string;
}
export function StoryBubble({ side = 'left', speaker, children, className = '' }: StoryBubbleProps) {
  return (
    <div className={`g-story-bubble ${side === 'right' ? 'g-story-bubble--right' : ''} ${className}`}>
      {speaker && <span className="g-story-bubble__name">{speaker}</span>}
      <span className="g-story-bubble__text">{children}</span>
    </div>
  );
}

/* ---------------------------------------------------------- 恭喜获得 */
export interface RewardDialogProps {
  /** 奖励数量：1 个 / 10 个 */
  count?: number;
  /** 点击空白处继续（无按钮） */
  continueOnClick?: boolean;
  onContinue?: () => void;
  items?: ReactNode;
}
/** ⚠ 背景与奖励展示区为切图 / 美术资源，未还原 */
export function RewardDialog({ count = 1, continueOnClick = false, onContinue, items }: RewardDialogProps) {
  return (
    <Screen className="g-reward" onClick={() => continueOnClick && onContinue?.()}>
      <span className="g-reward__title">恭喜获得</span>
      <div className="g-reward__items">{items ?? Array.from({ length: count }, (_, i) => <RewardItem key={i} name={i === 0 ? '英雄' : '奖励'} />)}</div>
      <span className="g-reward__count">共获得 {count} 个奖励</span>
      {!continueOnClick && <GameButton level={1} color="yellow" onClick={onContinue}>继续</GameButton>}
      {continueOnClick && <span className="g-reward__hint">点击空白处继续</span>}
    </Screen>
  );
}

/* ------------------------------------------------------ 恭喜获得奖励（占位） */
/** ⚠ 美术资源，占位 */
export function RewardItem({ name = '奖励', className = '' }: { name?: ReactNode; className?: string }) {
  return <span className={`g-reward-item ${className}`}>{name}</span>;
}

/* ---------------------------------------------------------- 标题-按钮 */
export interface TitleButtonProps {
  icon?: ReactNode;
  label?: ReactNode;
  /** 是否显示黄点 */
  showDot?: boolean;
  onClick?: () => void;
  className?: string;
}
/** 标题右侧小按钮 46×26：图标 24 + 气泡 40×28 */
export function TitleButton({ icon, label, showDot, onClick, className = '' }: TitleButtonProps) {
  return (
    <button type="button" className={`g-title-button ${className}`} onClick={onClick} aria-label={typeof label === 'string' ? label : undefined}>
      {icon}
      {label && <span className="g-title-button__bubble">{label}</span>}
      {showDot && <span className="g-title-button__dot" aria-label="有新内容" />}
    </button>
  );
}
