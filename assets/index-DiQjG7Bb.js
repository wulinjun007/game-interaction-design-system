import{C as e,D as t,E as n,O as r,S as i,T as a,_ as o,a as s,b as c,c as l,d as u,f as d,g as f,h as p,i as m,l as h,m as ee,n as te,o as ne,p as re,r as g,s as ie,t as ae,u as oe,v as se,w as ce,x as le,y as ue}from"./icons-C7Pj_cEG.js";import{n as de,t as fe}from"./react-DlgpZcun.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var _=r(),pe=de(),me=`import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Check, Plus, X } from 'lucide-react';
import { CurrencyIcon, type CurrencyType } from './display';

/* ------------------------------------------------------------------ 按钮 */
export type GameButtonLevel = 1 | 2 | 3 | 4 | 5;
export type GameButtonColor = 'blue' | 'yellow';
/** default 默认 / disabled 置灰 / highlight 高亮 / progress 进行中 / inuse 使用中 */
export type GameButtonState = 'default' | 'disabled' | 'highlight' | 'progress' | 'inuse';

export interface GameButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** 1=一级 54px · 2=二级 46px · 3=三级 40px 胶囊 · 4=四级 36px · 5=五级 32px */
  level?: GameButtonLevel;
  color?: GameButtonColor;
  state?: GameButtonState;
}

export function GameButton({
  level = 2,
  color = 'blue',
  state = 'default',
  className = '',
  disabled,
  children,
  ...rest
}: GameButtonProps) {
  const cls = [
    'g-btn',
    \`g-btn--l\${level}\`,
    \`g-btn--\${color}\`,
    state === 'highlight' && 'g-btn--highlight',
    state === 'progress' && 'g-btn--state-progress',
    state === 'inuse' && 'g-btn--state-inuse',
    className,
  ]
    .filter(Boolean)
    .join(' ');
  return (
    <button className={cls} disabled={disabled || state === 'disabled'} {...rest}>
      {children}
    </button>
  );
}

/* ------------------------------------------------------------ 确认取消 */
export interface ConfirmCancelProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'type'> {
  type: 'confirm' | 'cancel';
  disabled?: boolean;
}
export function ConfirmCancel({ type, className = '', ...rest }: ConfirmCancelProps) {
  return (
    <button className={\`g-confirm \${className}\`} aria-label={type === 'confirm' ? '确认' : '取消'} {...rest}>
      {type === 'confirm' ? <Check size={24} strokeWidth={4} /> : <X size={21} strokeWidth={3} />}
    </button>
  );
}

/* ------------------------------------------------------------ 付费按钮 */
export interface PayButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  level?: 1 | 2;
  color?: 'yellow' | 'blue';
  currency?: CurrencyType;
  price?: number | string;
  /** 划线原价（「打折」样式） */
  originalPrice?: number | string;
  /** 显示货币图标 */
  icon?: boolean;
  disabled?: boolean;
  children?: ReactNode;
}
export function PayButton({
  level = 1,
  color = 'yellow',
  currency,
  price,
  originalPrice,
  icon,
  disabled,
  className = '',
  children,
  ...rest
}: PayButtonProps) {
  return (
    <button
      className={\`g-pay g-pay--\${level} g-pay--\${color} \${className}\`}
      disabled={disabled}
      aria-disabled={disabled}
      {...rest}
    >
      {currency ? (
        <span className="g-pay__cur">
          <CurrencyIcon type={currency} size={level === 1 ? 24 : 20} />
          {price}
        </span>
      ) : (
        (icon || children) && (
          <>
            {icon && <Plus className="g-pay__icon" />}
            {children}
          </>
        )
      )}
      {originalPrice !== undefined && <span className="g-pay__original">{originalPrice}</span>}
    </button>
  );
}

/* ------------------------------------------------------------ 图标按钮 */
export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  size?: 'large' | 'medium' | 'small';
  icon: ReactNode;
  label?: ReactNode;
}
export function IconButton({ size = 'medium', icon, label, className = '', ...rest }: IconButtonProps) {
  return (
    <button className={\`g-icon-btn g-icon-btn--\${size} \${className}\`} {...rest} aria-label={typeof label === 'string' ? label : undefined}>
      <span className="g-icon-btn__icon">{icon}</span>
      {size !== 'small' && label && <span>{label}</span>}
    </button>
  );
}

/* ---------------------------------------------------------- 横向按钮 */
export interface HorizontalButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** 有新内容：渐变描边 + 投影 */
  hasNewContent?: boolean;
  icon?: ReactNode;
  /** 新内容小黄点 */
  dot?: boolean;
}
export function HorizontalButton({ hasNewContent, icon, dot, className = '', children, ...rest }: HorizontalButtonProps) {
  return (
    <button className={\`g-hbtn \${hasNewContent ? 'g-hbtn--new' : ''} \${className}\`} {...rest}>
      {dot && <span className="g-hbtn__dot" aria-hidden />}
      {icon}
      {children}
    </button>
  );
}

/* -------------------------------------------------- 横向顶部按钮（占位） */
export interface TopHorizontalButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label?: ReactNode;
  icon?: ReactNode;
  /** Status=Unseen 未读 */
  unseen?: boolean;
}
/** ⚠ 占位实现：Figma 未导出内部结构，尺寸与配色均为推断。 */
export function TopHorizontalButton({ label, icon, unseen, className = '', ...rest }: TopHorizontalButtonProps) {
  return (
    <button className={\`g-top-btn \${className}\`} {...rest}>
      {icon}
      {label}
      {unseen && <span className="g-top-btn__unseen" aria-label="未读" />}
    </button>
  );
}
`,he=`import type { CSSProperties, ReactNode } from 'react';
import { Download, Lock } from 'lucide-react';

export type CurrencyType = 'gem' | 'gold' | 'coupon' | 'token' | 'aoyi';
export type Quality = 'white' | 'green' | 'blue' | 'purple' | 'red';

/* ---------------------------------------------------------- 货币图标 */
/** ⚠ 简笔占位图形：真实图标为美术切图，拿到素材后替换此处即可 */
export function CurrencyIcon({ type, size = 22 }: { type: CurrencyType; size?: number }) {
  const cls: Record<CurrencyType, string> = { gem: 'g-ci--gem', gold: 'g-ci--gold', coupon: 'g-ci--coupon', token: 'g-ci--token', aoyi: 'g-ci--aoyi' };
  return (
    <span className="g-currency-icon" style={{ width: size, height: size }} role="img" aria-label={type}>
      <span className={\`g-ci \${cls[type]}\`} />
    </span>
  );
}

export interface CurrencyBarProps {
  type: CurrencyType;
  value: ReactNode;
  withPlus?: boolean;
  dot?: boolean;
  className?: string;
}
export function CurrencyBar({ type, value, withPlus, dot, className = '' }: CurrencyBarProps) {
  return (
    <span className={\`g-currency-bar \${className}\`}>
      <CurrencyIcon type={type} size={22} />
      {value}
      {withPlus && (
        <span className="g-currency-bar__plus" role="button" aria-label="充值">
          +
        </span>
      )}
      {dot && <span className="g-hbtn__dot" aria-label="有新内容" />}
    </span>
  );
}

/* --------------------------------------------------------------- 价格 */
export function Price({ value, original, currency, className = '' }: { value: ReactNode; original?: ReactNode; currency?: CurrencyType; className?: string }) {
  return (
    <span className={\`g-price \${className}\`}>
      {currency && <CurrencyIcon type={currency} size={22} />}
      {value}
      {original !== undefined && <span className="g-price__original">{original}</span>}
    </span>
  );
}

/* ------------------------------------------------------------ 商城标签 */
export type MallTagType = 'new' | 'countdown' | 'hot' | 'discount';
export function MallTag({ type, text, className = '' }: { type: MallTagType; text?: ReactNode; className?: string }) {
  const fallback: Record<MallTagType, string> = { new: '新', countdown: '倒计时', hot: '热卖', discount: '折扣' };
  return <span className={\`g-mall-tag g-mall-tag--\${type} \${className}\`}>{text ?? fallback[type]}</span>;
}

/* --------------------------------------------------------------- 角标 */
export function CornerTag({ label = '热卖', countdown, className = '' }: { label?: ReactNode; countdown?: ReactNode; className?: string }) {
  return (
    <span className={\`g-corner-tag \${className}\`}>
      <span className="g-corner-tag__hot">{label}</span>
      {countdown && <CountdownTag>{countdown}</CountdownTag>}
    </span>
  );
}
/** 倒计时标签：传入 days 显示「剩余 N 天」，或直接传入文本 */
export function CountdownTag({ days, children, className = '' }: { days?: number; children?: ReactNode; className?: string }) {
  return <span className={\`g-countdown-tag \${className}\`}>{children ?? (days !== undefined ? \`剩余\${days}天\` : '')}</span>;
}

/* ------------------------------------------------------------- 黄点 */
export type YellowDotType = 'system' | 'activity' | 'chest' | 'bulb' | 'new' | 'number';
export function YellowDot({ type = 'system', count, className = '' }: { type?: YellowDotType; count?: number; className?: string }) {
  const icon =
    type === 'chest' ? (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M3 10h18v10H3zM2 7h20v3H2zM10 7v4" />
      </svg>
    ) : type === 'bulb' ? (
      <svg width="24" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.6.6 1 1.4 1 2.5h6c0-1.1.4-1.9 1-2.5A6 6 0 0 0 12 3z" />
      </svg>
    ) : null;
  return (
    <span className={\`g-dot g-dot--\${type} \${className}\`} role="img" aria-label={type === 'number' ? \`\${count} 条新消息\` : '有新内容'}>
      {icon}
      {type === 'number' && <span>{count}</span>}
      {type === 'new' && 'NEW'}
    </span>
  );
}

/* ---------------------------------------------------------- 品质色条 */
export function QualityBar({ quality = 'purple', className = '' }: { quality?: Quality; className?: string }) {
  return <span className={\`g-quality-bar \${className}\`} data-quality={quality} />;
}

/* ----------------------------------------------------------- 道具图标 */
export interface ItemIconProps {
  size?: 'large' | 'small';
  quality?: Quality;
  count?: number;
  name?: ReactNode;
  /** 不可领取 */
  locked?: boolean;
  art?: ReactNode;
  className?: string;
}
export function ItemIcon({ size = 'large', quality = 'purple', count, name, locked, art, className = '' }: ItemIconProps) {
  return (
    <span className={\`g-item-icon g-item-icon--\${size} \${className}\`} data-locked={locked}>
      <span className="g-item-icon__art">
        {art}
        {!art && <Lock size={size === 'large' ? 32 : 24} />}
        <span className="g-item-icon__quality">
          <QualityBar quality={quality} />
        </span>
        {count !== undefined && <span className="g-item-icon__count">{count}</span>}
      </span>
      {size === 'small' && name && <span className="g-item-icon__name">{name}</span>}
    </span>
  );
}

/* ------------------------------------------------------- 下载进度 */
export function DownloadProgress({
  state = 'not-downloaded',
  percent = 0,
  text,
  className = '',
}: {
  state?: 'not-downloaded' | 'downloading';
  percent?: number;
  text?: ReactNode;
  className?: string;
}) {
  return (
    <span className={\`g-download \${className}\`}>
      {state === 'not-downloaded' ? (
        <>
          <span className="g-download__icon">
            <Download size={40} strokeWidth={5} />
          </span>
          <span className="g-download__size">{text ?? '12.5M'}</span>
        </>
      ) : (
        <>
          <span className="g-download__ring" style={{ '--p': Math.round(percent) } as CSSProperties}>
            <b>{Math.round(percent)}%</b>
          </span>
          <Caption>{text ?? '资源优先下载中'}</Caption>
        </>
      )}
    </span>
  );
}

export function Caption({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <span className={\`g-caption \${className}\`}>{children}</span>;
}

/* ------------------------------------------------------- 道具格 */
export function ItemFrame({ quality, children, className = '' }: { quality?: Quality; children?: ReactNode; className?: string }) {
  const q = quality ? \`var(--g-quality-\${quality})\` : undefined;
  return (
    <span className={\`g-item-frame \${className}\`} style={{ '--q': q } as CSSProperties}>
      {children}
    </span>
  );
}
`,ge=`import type { HTMLAttributes, ReactNode } from 'react';
import { X } from 'lucide-react';

/* ------------------------------------------------------------------ Toast */
/** Toast 提示：宽 1137，一行 102 / 两行 135 / 三行 165 由内容自动撑开 */
export interface ToastProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}
export function Toast({ children, className = '', ...rest }: ToastProps) {
  return (
    <div className={\`g-toast \${className}\`} role="status" {...rest}>
      {children}
    </div>
  );
}

/* -------------------------------------------------------------------- Tip */
/** 小提示气泡 30 高，内边距 10px 34px，描边 #353594 */
export interface TipProps extends HTMLAttributes<HTMLSpanElement> {
  children: ReactNode;
}
export function Tip({ children, className = '', ...rest }: TipProps) {
  return (
    <span className={\`g-tip \${className}\`} role="tooltip" {...rest}>
      {children}
    </span>
  );
}

/* ---------------------------------------------------------------- Loading */
/** 加载中 158×158，可带 24px 文字 */
export interface LoadingProps {
  text?: ReactNode;
  className?: string;
}
export function Loading({ text, className = '' }: LoadingProps) {
  return (
    <span className={\`g-loading \${className}\`} role="status" aria-label="加载中">
      <span className="g-loading__spinner" />
      {text && <span className="g-loading__text">{text}</span>}
    </span>
  );
}

/* ---------------------------------------------------------- EmptyState */
/** 空状态 152×171：插图 144×108（占位）+ 可选文字 */
export interface EmptyStateProps {
  text?: ReactNode;
  /** 自定义插图 */
  art?: ReactNode;
  className?: string;
}
export function EmptyState({ text, art, className = '' }: EmptyStateProps) {
  return (
    <span className={\`g-empty \${className}\`}>
      <span className="g-empty__art">{art ?? <EmptyArt />}</span>
      {text && <span className="g-empty__text">{text}</span>}
    </span>
  );
}
function EmptyArt() {
  return (
    <svg width="144" height="108" viewBox="0 0 144 108" fill="none" aria-hidden>
      <ellipse cx="72" cy="96" rx="46" ry="8" fill="#191C3C" />
      <rect x="40" y="30" width="64" height="56" rx="6" stroke="#808CCD" strokeWidth="3" />
      <path d="M40 46h64" stroke="#808CCD" strokeWidth="3" />
      <path d="M60 62h24" stroke="#808CCD" strokeWidth="3" strokeLinecap="round" />
      <path d="M112 22l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" fill="#5B84FB" />
    </svg>
  );
}

/* ------------------------------------------------------------ CloseButton */
export interface CloseButtonProps {
  /** small 21×21 白 · large 47×47 金 #A68F5E */
  size?: 'small' | 'large';
  onClick?: () => void;
  className?: string;
}
export function CloseButton({ size = 'large', onClick, className = '' }: CloseButtonProps) {
  const s = size === 'large' ? 47 : 21;
  return (
    <button type="button" className={\`g-close g-close--\${size} \${className}\`} onClick={onClick} aria-label="关闭">
      <X size={s} strokeWidth={size === 'large' ? 4 : 3} />
    </button>
  );
}
`,_e=`/* ==========================================================================
   Game Interaction Design System — 游戏 UI 交互组件库
   所有数值取自 Figma《交互组件》导出规格（1280×720 设计分辨率，单位 px）。
   切图纹理未还原：底色由切图采样得到，以纯色 / 渐变近似。
   ========================================================================== */

:root {
  /* ---- 背景 ---- */
  --g-bg-screen: #0d0e2c;
  --g-bg-panel: #14142d;
  --g-bg-panel-2: #241e4b;
  --g-bg-input: #0d1027;
  --g-bg-input-filled: #0d0e20;
  --g-bg-toast: #191f58;
  --g-bg-dialog: #0c0d2a;
  --g-bg-search-btn: #22274f;
  --g-bg-overlay: linear-gradient(180deg, #1c1a42 0%, #201f4a 55%, #322f61 100%);

  /* ---- 描边 ---- */
  --g-border-subtle: #191c2c;
  --g-border-default: #282d59;
  --g-border-filled: #29314a;
  --g-border-tip: #353594;
  --g-border-select: #3647a1;
  --g-border-dropdown: #4b62e1;
  --g-border-bubble: #393ac5;
  --g-border-bubble-2: #4f67e0;
  --g-border-nav: #33436e;

  /* ---- 主色（蓝） ---- */
  --g-primary-500: #4a4aff;
  --g-primary-450: #4d67f3;
  --g-primary-pay: #4a5cfd;
  --g-primary-btn-2: #3f58ef;
  --g-primary-btn-2-top: #5a7bff;
  --g-primary-nav-glow: #3856fd;
  --g-primary-tab-1: #3974fe;
  --g-primary-tab-2: #3f56cd;
  --g-primary-switch: #467cff;
  --g-primary-switch-2: #74acff;
  --g-primary-check: #1d7dff;
  --g-primary-check-2: #5aa0ff;

  /* ---- 文字 ---- */
  --g-text-primary: #ffffff;
  --g-text-secondary: #a3bbff;
  --g-text-tertiary: #808ccd;
  --g-text-muted: #838591;
  --g-text-placeholder: #c2ccd1;
  --g-text-gold: #c1b491;
  --g-text-gold-soft: #d1c39c;
  --g-text-link: #5b84fb;
  --g-text-on-blue: #99b8f8;
  --g-text-icon-label: #c8e0fe;
  --g-text-tip: #c8d4ff;
  --g-text-loading: #8d9cdc;
  --g-text-disabled: #7a7b8a;

  /* ---- 金色 ---- */
  --g-gold-500: #cdb047;
  --g-gold-400: #cdad48;
  --g-gold-300: #d1c39c;
  --g-gold-200: #eae2bd;
  --g-gold-glow: #ffd553;
  --g-gold-title-2: #ffa92d;
  --g-gold-arrow: #ccb77a;
  --g-gold-arrow-2: #b5a065;
  --g-gold-close: #a68f5e;
  --g-gold-disabled: #918e83;
  --g-gold-coin: #b78756;

  /* ---- 语义色 ---- */
  --g-success: #55e591;
  --g-in-use: #7797d2;
  --g-danger: #ad2e2c;
  --g-danger-2: #f4526c;
  --g-accent: #b3fffa;
  --g-check-mark: #d3f5ff;
  --g-ring: #91bfff;
  --g-progress-bg: #1d1938;
  --g-in-use-bg: rgba(36, 30, 75, 0.7);

  /* ---- 品质色（推断，待确认） ---- */
  --g-quality-white: #f2f1fa;
  --g-quality-green: #00f71d;
  --g-quality-blue: #0e90ed;
  --g-quality-purple: #8400ff;
  --g-quality-red: #ff0000;

  /* ---- 禁用 ---- */
  --g-disabled-pill: #838591;
  --g-disabled-btn-2: #797a89;
  --g-disabled-btn-2-top: #888997;
  --g-disabled-btn-3-yellow: #918e83;
  --g-disabled-text: #7a7b8a;

  /* ---- 字体 ---- */
  --g-font-cn: "FZYouHei_GBK", "FZYouH_509R", "FZLanTingHeiS-R-GB", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", "Noto Sans SC", sans-serif;
  --g-font-num: Bebas, "Bebas Neue", "DIN Alternate", "Arial Narrow", sans-serif;
  --g-font-latin: Inter, Roboto, "Helvetica Neue", Arial, sans-serif;
  --g-text-shadow: 0 4px 4px rgba(0, 0, 0, 0.25);

  /* ---- 圆角 ---- */
  --g-radius-sharp: 0px;
  --g-radius-tag: 2px;
  --g-radius-item: 2.25px;
  --g-radius-control: 4px;
  --g-radius-option: 5px;
  --g-radius-pill-s: 16px;
  --g-radius-seg-s: 12px;
  --g-radius-pill-m: 20px;
  --g-radius-pill-xl: 24px;
  --g-radius-pill: 100px;
  --g-radius-circle: 9999px;

  /* ---- 间距 ---- */
  --g-space-xs: 2px;
  --g-space-sm: 4px;
  --g-space-md: 8px;
  --g-space-lg: 12px;
  --g-space-xl: 16px;
  --g-space-2xl: 25px;
  --g-space-3xl: 33px;

  /* ---- 内边距 ---- */
  --g-pad-btn-x: 24px;
  --g-pad-hbtn: 0 26px;
  --g-pad-tip: 10px 34px;
  --g-pad-trigger: 6px 10px 6px 14px;
  --g-pad-toast: 39px 36px 38px;

  /* ---- 效果 ---- */
  --g-shadow-1: 0 4px 4px 0 rgba(0, 0, 0, 0.25);
  --g-shadow-2: 0 3px 10px 0 rgba(0, 0, 0, 0.22);
  --g-shadow-3: 0 8px 24px 0 rgba(0, 0, 0, 0.35);
  --g-shadow-4: 0 2px 2px 0 rgba(0, 0, 0, 0.35);
  --g-glow-ring: 0 0 12px 0 rgba(145, 191, 255, 0.42);
  --g-shadow-hbtn-new: 0 4px 4px 0 rgba(0, 0, 0, 0.5);

  /* ---- 渐变 ---- */
  --g-grad-btn-blue: linear-gradient(180deg, #6380ff 0%, #4a66f5 45%, #3448d9 100%);
  --g-grad-btn-blue-2: linear-gradient(180deg, #5a7bff 0%, #3f58ef 55%, #3346cf 100%);
  --g-grad-btn-gold: linear-gradient(180deg, #ecd66c 0%, #cdb047 50%, #a3852a 100%);
  --g-grad-switch: linear-gradient(180deg, #74acff 0%, #4867ff 100%);
  --g-grad-stepper: linear-gradient(180deg, #526cf8 0%, #4c66f3 67%, #435be3 100%);
  --g-grad-check: linear-gradient(180deg, #5aa0ff 0%, #1d7dff 100%);
}

.g-root,
.g-root * {
  box-sizing: border-box;
}
.g-root {
  font-family: var(--g-font-cn);
  color: var(--g-text-primary);
  line-height: 1.2;
  -webkit-font-smoothing: antialiased;
}
.g-root button {
  font-family: inherit;
}

/* ---------- 文字样式 ---------- */
.g-t-display-48 { font: 700 48px var(--g-font-cn); }
.g-t-display-44 { font: 700 44px var(--g-font-cn); }
.g-t-display-38 { font: 700 38px var(--g-font-cn); }
.g-t-display-36 { font: 700 36px var(--g-font-cn); }
.g-t-display-34 { font: 700 34px var(--g-font-cn); }
.g-t-title-32 { font: 700 32px var(--g-font-cn); }
.g-t-title-30 { font: 700 30px var(--g-font-cn); }
.g-t-title-28 { font: 700 28px var(--g-font-cn); }
.g-t-button-1 { font: 700 26px var(--g-font-cn); text-shadow: var(--g-text-shadow); }
.g-t-body-24 { font: 500 24px var(--g-font-cn); }
.g-t-subtitle-22 { font: 500 22px var(--g-font-cn); }
.g-t-body-20 { font: 500 20px var(--g-font-cn); }
.g-t-label-18 { font: 500 18px var(--g-font-cn); }
.g-t-caption-16 { font: 500 16px var(--g-font-cn); }
.g-t-caption-13 { font: 500 13px var(--g-font-cn); }
.g-t-num-24 { font: 400 24px var(--g-font-num); }
.g-t-num-22 { font: 400 22px var(--g-font-num); }
.g-t-search-26 { font: 400 26px var(--g-font-latin); }

/* ==========================================================================
   按钮 Button
   ========================================================================== */
.g-btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border: 0;
  margin: 0;
  padding: 0 var(--g-pad-btn-x);
  color: var(--g-text-primary);
  background: var(--g-grad-btn-blue);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.35), inset 0 -2px 0 rgba(0, 0, 0, 0.2);
  border-radius: 12px;
  cursor: pointer;
  white-space: nowrap;
  user-select: none;
  text-decoration: none;
  transition: filter 0.12s ease, transform 0.08s ease;
}
.g-btn:hover:not(:disabled) { filter: brightness(1.1); }
.g-btn:active:not(:disabled) { transform: scale(0.97); }
.g-btn:focus-visible { outline: 2px solid var(--g-ring); outline-offset: 2px; }
.g-btn:disabled { cursor: not-allowed; }

.g-btn--l1 { height: 54px; min-width: 240px; font: 700 26px var(--g-font-cn); text-shadow: var(--g-text-shadow); }
.g-btn--l2 { height: 46px; min-width: 180px; font: 500 24px var(--g-font-cn); text-shadow: var(--g-text-shadow); background: var(--g-grad-btn-blue-2); }
.g-btn--l3 { height: 40px; padding: 0 24px; border-radius: var(--g-radius-pill); box-shadow: none; font: 500 22px var(--g-font-cn); background: var(--g-primary-450); }
.g-btn--l4 { height: 36px; padding: 0 20px; border-radius: 8px; box-shadow: none; font: 500 20px var(--g-font-cn); color: var(--g-text-on-blue); background: rgba(20, 20, 61, 0.9); box-shadow: inset 0 0 0 1px #3a4fb8; }
.g-btn--l5 { height: 32px; min-width: 83px; padding: 0 14px; border-radius: 6px; box-shadow: none; font: 500 20px var(--g-font-cn); color: var(--g-text-link); background: rgba(91, 132, 251, 0.1); }

.g-btn--yellow.g-btn--l1 { background: var(--g-grad-btn-gold); }
.g-btn--yellow.g-btn--l2 { background: var(--g-grad-btn-gold); }
.g-btn--yellow.g-btn--l3 { background: var(--g-gold-400); }
.g-btn--yellow.g-btn--l4 { color: var(--g-gold-300); box-shadow: inset 0 0 0 1px #6b5a25; }
.g-btn--yellow.g-btn--l5 { color: var(--g-gold-400); background: rgba(205, 173, 72, 0.1); }
.g-btn--highlight.g-btn--l2 { background: linear-gradient(180deg, #fff0a0 0%, #e4c650 50%, #b8952f 100%); box-shadow: 0 0 16px rgba(255, 213, 83, 0.55); }

.g-btn--blue:disabled.g-btn--l1,
.g-btn--blue:disabled.g-btn--l2 { background: linear-gradient(180deg, var(--g-disabled-btn-2-top) 0%, var(--g-disabled-btn-2) 100%); box-shadow: none; }
.g-btn--yellow:disabled.g-btn--l1,
.g-btn--yellow:disabled.g-btn--l2 { background: linear-gradient(180deg, #8f8b82 0%, #797568 100%); box-shadow: none; }
.g-btn--blue:disabled.g-btn--l3 { background: var(--g-disabled-text); }
.g-btn--yellow:disabled.g-btn--l3 { background: var(--g-gold-disabled); }
.g-btn:disabled { color: #f2f2f5; }

.g-btn--state-progress { background: var(--g-progress-bg); color: var(--g-success); box-shadow: inset 0 0 0 1px rgba(85, 229, 145, 0.6); }
.g-btn--state-inuse { background: var(--g-in-use-bg); color: var(--g-in-use); box-shadow: inset 0 0 0 1px rgba(119, 151, 210, 0.5); }

/* ---------- 确认取消 ---------- */
.g-confirm {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 112px;
  height: 36px;
  border: 0;
  border-radius: var(--g-radius-circle);
  background: var(--g-primary-450);
  color: #fff;
  cursor: pointer;
  transition: filter 0.12s;
}
.g-confirm:hover:not(:disabled) { filter: brightness(1.12); }
.g-confirm:disabled { background: var(--g-disabled-pill); cursor: not-allowed; }

/* ---------- 付费按钮 ---------- */
.g-pay {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 2px;
  border: 0;
  border-radius: var(--g-radius-pill);
  background: var(--g-grad-btn-gold);
  color: #fff;
  cursor: pointer;
  box-shadow: var(--g-shadow-1), inset 0 1px 0 rgba(255, 255, 255, 0.4);
  font: 700 26px var(--g-font-cn);
  text-shadow: var(--g-text-shadow);
}
.g-pay--1 { width: 240px; height: 54px; }
.g-pay--2 { width: 180px; height: 46px; font-size: 22px; font-weight: 700; }
.g-pay--blue { background: var(--g-grad-btn-blue-2); }
.g-pay:disabled { filter: grayscale(0.85) brightness(0.7); cursor: not-allowed; }
.g-pay__icon { width: 24px; height: 24px; margin-right: 4px; }
.g-pay__original { margin-left: 6px; font: 500 16px var(--g-font-cn); text-decoration: line-through; opacity: 0.8; }
.g-pay__cur { display: inline-flex; align-items: center; gap: 4px; font: 400 24px var(--g-font-num); letter-spacing: 0.5px; }

/* ---------- 图标按钮 ---------- */
.g-icon-btn {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  border: 0;
  background: none;
  padding: 0;
  color: var(--g-text-icon-label);
  font: 500 18px var(--g-font-cn);
  cursor: pointer;
  gap: 5px;
}
.g-icon-btn__icon { display: inline-flex; align-items: center; justify-content: center; border-radius: 50%; background: rgba(74, 74, 255, 0.22); color: #fff; }
.g-icon-btn--large { width: 92px; height: 78px; }
.g-icon-btn--large .g-icon-btn__icon { width: 53px; height: 53px; }
.g-icon-btn--medium { width: 92px; height: 73px; }
.g-icon-btn--medium .g-icon-btn__icon { width: 48px; height: 48px; }
.g-icon-btn--small { width: 30px; height: 30px; }
.g-icon-btn--small .g-icon-btn__icon { width: 30px; height: 30px; background: rgba(74, 74, 255, 0.3); }

/* ---------- 横向按钮 ---------- */
.g-hbtn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 41px;
  padding: var(--g-pad-hbtn);
  border: 0;
  border-radius: var(--g-radius-pill);
  background: var(--g-bg-panel-2);
  color: #fff;
  font: 500 20px var(--g-font-cn);
  cursor: pointer;
}
.g-hbtn--new {
  background:
    linear-gradient(var(--g-bg-panel-2), var(--g-bg-panel-2)) padding-box,
    linear-gradient(90deg, #534bc4 0%, rgba(97, 171, 215, 1) 100%) border-box;
  border: 2px solid transparent;
  box-shadow: var(--g-shadow-hbtn-new);
}
.g-hbtn__dot { width: 8px; height: 8px; border-radius: 50%; background: var(--g-gold-glow); box-shadow: 0 0 6px var(--g-gold-glow); }

/* ---------- 横向顶部按钮（占位） ---------- */
.g-top-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 36px;
  padding: 0 16px;
  border: 1px dashed var(--g-border-select);
  border-radius: var(--g-radius-control);
  background: rgba(54, 71, 161, 0.15);
  color: var(--g-text-secondary);
  font: 500 18px var(--g-font-cn);
}
.g-top-btn__unseen { width: 8px; height: 8px; border-radius: 50%; background: var(--g-gold-glow); }

/* ==========================================================================
   选择类
   ========================================================================== */
.g-check,
.g-radio {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 2px solid var(--g-border-select);
  background: var(--g-bg-panel);
  cursor: pointer;
  padding: 0;
  color: transparent;
}
.g-check { width: 29px; height: 29px; border-radius: 5px; }
.g-radio { width: 34px; height: 34px; border-radius: 50%; }
.g-check[aria-checked="true"],
.g-radio[aria-checked="true"] { background: var(--g-grad-check); border-color: var(--g-primary-check-2); color: var(--g-check-mark); box-shadow: 0 0 8px rgba(90, 160, 255, 0.6); }
.g-radio[aria-checked="true"]::after { content: ""; width: 14px; height: 14px; border-radius: 50%; background: #fff; }

.g-switch { position: relative; width: 88px; height: 36px; border: 0; padding: 0; background: none; cursor: pointer; }
.g-switch__track { position: absolute; left: 0; top: 4px; width: 88px; height: 28px; border-radius: 14px; background: #111129; box-shadow: inset 0 0 0 2px #1b1d44; transition: background 0.2s; }
.g-switch__fill { position: absolute; left: 3px; top: 7px; width: 82px; height: 22px; border-radius: 11px; background: var(--g-primary-switch); opacity: 0; transition: opacity 0.2s; }
.g-switch__knob { position: absolute; left: 0; top: 0; width: 38px; height: 36px; border-radius: 50%; background: linear-gradient(180deg, #a6a6b4 0%, #8f9cc5 100%); box-shadow: inset 0 0 0 2px rgba(255, 255, 255, 0.25); transition: left 0.2s ease, background 0.2s; }
.g-switch[aria-checked="true"] .g-switch__fill { opacity: 1; }
.g-switch[aria-checked="true"] .g-switch__knob { left: 50px; background: var(--g-grad-switch); box-shadow: 0 0 0 2px rgba(116, 172, 255, 0.6); }
.g-switch:disabled { cursor: not-allowed; opacity: 0.5; }

.g-seg { display: inline-flex; padding: 2px; border-radius: var(--g-radius-pill); background: var(--g-bg-panel); }
.g-seg__item { border: 0; background: transparent; color: var(--g-text-secondary); font: 500 20px var(--g-font-cn); cursor: pointer; white-space: nowrap; }
.g-seg--large .g-seg__item { width: 129px; height: 40px; border-radius: var(--g-radius-pill-m); padding: 0 16px; }
.g-seg--small .g-seg__item { width: 88px; height: 32px; border-radius: var(--g-radius-seg-s); padding: 0 12px; font-size: 18px; }
.g-seg__item[aria-pressed="true"] { background: var(--g-primary-500); color: #fff; }

.g-stepper { display: inline-flex; align-items: center; gap: 25px; }
.g-stepper__btn { display: inline-flex; align-items: center; justify-content: center; width: 72px; height: 42px; border: 0; border-radius: var(--g-radius-circle); background: var(--g-grad-stepper); color: #fff; cursor: pointer; }
.g-stepper__btn:last-child { width: 74px; }
.g-stepper__btn:disabled { filter: grayscale(1) brightness(0.6); cursor: not-allowed; }
.g-stepper__value { display: inline-flex; align-items: center; justify-content: center; width: 384px; height: 71px; font: 400 40px var(--g-font-num); color: #fff; }

/* ==========================================================================
   输入与选择
   ========================================================================== */
.g-input,
.g-search {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  border-radius: var(--g-radius-control);
  background: var(--g-bg-input);
  box-shadow: inset 0 0 0 0.67px var(--g-border-default);
  color: #fff;
}
.g-input { background: var(--g-bg-input-filled); box-shadow: inset 0 0 0 0.67px var(--g-border-subtle); }
.g-input[data-filled="true"] { box-shadow: inset 0 0 0 0.67px var(--g-border-filled); }
.g-input--small { height: 42px; padding: 0 16px; border-radius: var(--g-radius-circle); }
.g-input--medium { width: 632px; height: 58px; padding: 0 20px; }
.g-input--large { width: 632px; height: 72px; padding: 0 24px; }
.g-input input,
.g-search input { flex: 1; min-width: 0; border: 0; outline: 0; background: transparent; color: #fff; font: 500 22px var(--g-font-cn); }
.g-input input::placeholder { color: var(--g-text-muted); }
.g-input:focus-within,
.g-search:focus-within { box-shadow: inset 0 0 0 1px var(--g-border-dropdown); }

.g-search--small { height: 42px; padding: 0 14px; }
.g-search--large { height: 58px; padding: 0 18px; }
.g-search__wrap { display: inline-flex; gap: 12px; align-items: center; }
.g-search input { font-family: var(--g-font-latin); font-size: 26px; font-weight: 400; }
.g-search--small input { font: 400 20px var(--g-font-latin); }
.g-search input::placeholder { color: var(--g-text-placeholder); }
.g-search__icon { color: var(--g-text-tertiary); flex: none; }
.g-search__clear { display: inline-flex; border: 0; background: none; padding: 0; color: var(--g-text-tertiary); cursor: pointer; }
.g-search-btn { display: inline-flex; align-items: center; justify-content: center; border-radius: var(--g-radius-control); background: var(--g-bg-search-btn); box-shadow: inset 0 0 0 0.67px var(--g-border-default); color: var(--g-text-tertiary); cursor: pointer; border: 0; }
.g-search-btn--small { width: 42px; height: 42px; }
.g-search-btn--medium { width: 58px; height: 58px; }

.g-select { position: relative; display: inline-flex; flex-direction: column; gap: 4px; }
.g-select--up { flex-direction: column-reverse; }
.g-select__trigger { display: inline-flex; align-items: center; gap: 8px; padding: var(--g-pad-trigger); border: 2px solid var(--g-border-select); border-radius: var(--g-radius-pill-m); background: var(--g-bg-panel-2); color: #fff; font: 500 20px var(--g-font-cn); cursor: pointer; box-shadow: var(--g-shadow-2); }
.g-select__trigger[aria-disabled="true"] { opacity: 0.5; cursor: not-allowed; }
.g-select__panel { display: flex; flex-direction: column; padding: 2px; border-radius: var(--g-radius-option); background: var(--g-bg-panel-2); box-shadow: var(--g-shadow-3); min-width: 100%; }
.g-select__option { border: 0; background: none; padding: 6px 14px; color: var(--g-text-secondary); font: 500 20px var(--g-font-cn); text-align: left; cursor: pointer; white-space: nowrap; }
.g-select__option:hover { background: rgba(74, 74, 255, 0.2); color: #fff; }
.g-select__option[aria-selected="true"] { color: #fff; background: var(--g-primary-500); }

/* ==========================================================================
   导航
   ========================================================================== */
.g-tabs { display: inline-flex; align-items: flex-end; }
.g-tab { position: relative; display: inline-flex; flex-direction: column; align-items: center; justify-content: flex-start; height: 74px; padding: 15px 10px 0; border: 0; background: none; color: var(--g-text-link); font: 500 20px var(--g-font-cn); cursor: pointer; white-space: nowrap; }
.g-tab::after { content: ""; position: absolute; left: -7px; right: -7px; bottom: 3px; height: 2px; background: var(--g-border-nav); }
.g-tab[aria-selected="true"] { color: #fff; }
.g-tab[aria-selected="true"]::after { background: linear-gradient(90deg, rgba(56, 86, 253, 0.2) 0%, #5aa0ff 50%, rgba(56, 86, 253, 0.2) 100%); box-shadow: 0 0 10px rgba(56, 86, 253, 0.9); }
.g-tab[aria-selected="true"]::before { content: ""; position: absolute; bottom: 5px; left: 50%; width: 0; height: 0; margin-left: -6px; border-left: 6px solid transparent; border-right: 6px solid transparent; border-bottom: 6px solid #cfe3ff; filter: drop-shadow(0 0 4px #5aa0ff); }
.g-tab--icon-lg { width: 96px; height: 61px; padding: 11px 0 0; }
.g-tab--icon-lg::after { bottom: 2px; }
.g-tab--icon-sm { width: 44px; height: 47px; padding: 6px 0 0; }
.g-tab--icon-sm::after { bottom: 0; }

.g-nav1 { display: inline-flex; flex-direction: column; gap: 8px; }
.g-nav1__item { position: relative; display: inline-flex; align-items: center; width: 540px; height: 96px; padding-left: 89px; gap: 16px; border: 0; background: none; color: var(--g-text-secondary); font: 500 22px var(--g-font-cn); cursor: pointer; text-align: left; }
.g-nav1__item[aria-selected="true"] { color: #fff; background: linear-gradient(90deg, rgba(56, 86, 253, 0.95) 0%, rgba(56, 86, 253, 0.35) 55%, rgba(56, 86, 253, 0) 100%); box-shadow: inset 3px 0 0 #8fb0ff; }
.g-nav1__dot { width: 10px; height: 10px; border-radius: 50%; background: currentColor; margin-right: 6px; }

.g-nav2 { display: inline-flex; flex-direction: column; gap: 4px; }
.g-nav2__item { position: relative; display: inline-flex; align-items: center; height: 80px; padding: 0 30px; border: 0; background: none; color: var(--g-text-secondary); font: 500 22px var(--g-font-cn); cursor: pointer; text-align: left; white-space: nowrap; }
.g-nav2__item[aria-selected="true"] { color: #fff; background: linear-gradient(90deg, rgba(56, 86, 253, 0.95) 0%, rgba(56, 86, 253, 0.3) 70%, rgba(56, 86, 253, 0) 100%); }
.g-nav2__item--sub { padding-left: 56px; height: 64px; font-size: 20px; }
.g-nav2__item--sub[aria-selected="true"] { background: linear-gradient(90deg, rgba(90, 160, 255, 0.8) 0%, rgba(90, 160, 255, 0) 100%); }

.g-special-nav { position: relative; display: inline-flex; align-items: center; justify-content: center; width: 172px; height: 92px; border: 0; padding: 0 20px 0 0; background: linear-gradient(180deg, rgba(59, 89, 251, 0.75) 0%, rgba(20, 20, 61, 0.9) 100%); cursor: pointer; }
.g-special-nav__bar { position: absolute; right: 0; top: 0; width: 3px; height: 92px; background: transparent; }
.g-special-nav[aria-selected="true"] .g-special-nav__bar { background: var(--g-accent); box-shadow: 0 0 8px var(--g-accent); }
.g-special-nav__icon { display: inline-flex; align-items: center; justify-content: center; width: 29px; height: 29px; color: #fff; }

.g-mini-nav,
.g-top-category { display: inline-flex; align-items: center; justify-content: center; width: 40px; height: 40px; border: 0; border-radius: 50%; background: rgba(20, 20, 61, 0.8); color: var(--g-text-secondary); cursor: pointer; }
.g-mini-nav[aria-selected="true"],
.g-top-category[aria-selected="true"] { background: var(--g-primary-500); color: #fff; box-shadow: 0 0 10px rgba(74, 74, 255, 0.7); }
.g-lane { display: inline-flex; align-items: center; justify-content: center; width: 29px; height: 29px; border: 0; border-radius: 50%; background: rgba(13, 14, 44, 0.8); color: var(--g-text-secondary); cursor: pointer; }
.g-lane[aria-selected="true"] { background: var(--g-accent); color: #0d0e2c; }
.g-nav-icon { display: inline-flex; align-items: center; justify-content: center; width: 74px; height: 74px; border-radius: 50%; border: 2px dashed var(--g-border-select); color: var(--g-text-tertiary); }
.g-nav-icon[aria-selected="true"] { border-style: solid; border-color: var(--g-primary-check-2); color: #fff; background: rgba(56, 86, 253, 0.3); }

.g-bottom-nav { position: relative; display: inline-flex; flex-direction: column; align-items: center; width: 92px; height: 72px; border: 0; background: none; padding: 3px 0 0; cursor: pointer; color: var(--g-text-secondary); font: 500 12px var(--g-font-cn); }
.g-bottom-nav__circle { position: absolute; left: 23px; top: 3px; width: 46px; height: 46px; border-radius: 50%; background: var(--g-bg-panel-2); box-shadow: inset 0 0 0 2px rgba(145, 191, 255, 0.25); }
.g-bottom-nav__slot { position: relative; width: 36px; height: 36px; display: flex; align-items: center; justify-content: center; color: #fff; margin-bottom: 9px; }
.g-bottom-nav__label { position: relative; line-height: 13px; }
.g-bottom-nav[data-state="selected"] { color: #eee; }
.g-bottom-nav[data-state="selected"] .g-bottom-nav__circle { background: var(--g-primary-500); box-shadow: inset 0 0 0 2px var(--g-ring), var(--g-glow-ring); }
.g-bottom-nav[data-state="disabled"] { opacity: 0.4; cursor: not-allowed; }

.g-back-title { display: inline-flex; align-items: center; gap: 33px; }
.g-back-title__back { display: inline-flex; align-items: center; justify-content: center; width: 59px; height: 59px; border: 0; border-radius: 50%; background: rgba(20, 20, 61, 0.7); color: #fff; cursor: pointer; }
.g-back-title__row { display: inline-flex; align-items: center; gap: 8px; font: 700 28px var(--g-font-cn); color: #fff; }

.g-collapse { display: inline-flex; align-items: center; justify-content: center; width: 28px; height: 25px; color: #fff; }
.g-collapse--glow { filter: drop-shadow(0 0 6px var(--g-primary-check-2)) drop-shadow(0 0 2px #fff); }
.g-arrow { display: inline-flex; align-items: center; justify-content: center; color: var(--g-gold-arrow); }
.g-arrow--side { width: 23px; height: 43px; }
.g-arrow--tutorial { width: 30px; height: 63px; color: var(--g-gold-arrow-2); }
.g-page-indicator { display: inline-flex; gap: 8px; align-items: center; }
.g-page-indicator i { width: 16px; height: 16px; border-radius: 50%; background: rgba(255, 255, 255, 0.25); }
.g-page-indicator i[aria-current="true"] { background: #fff; box-shadow: 0 0 8px rgba(255, 255, 255, 0.8); }

/* ==========================================================================
   数据展示
   ========================================================================== */
.g-currency-bar { display: inline-flex; align-items: center; gap: 8px; padding: 4px 8px; background: var(--g-bg-panel-2); border-radius: var(--g-radius-control); font: 400 22px var(--g-font-num); color: #fff; }
.g-currency-icon { display: inline-flex; align-items: center; justify-content: center; flex: none; }
.g-ci { display: inline-block; width: 100%; height: 100%; }
.g-ci--gold { border-radius: 50%; background: radial-gradient(circle at 35% 30%, #f3d68a 0%, #b78756 60%, #8a5b31 100%); box-shadow: inset 0 0 0 2px rgba(243, 214, 138, 0.6); }
.g-ci--gem { background: linear-gradient(135deg, #9fe4ff 0%, #4893ee 55%, #1d4fb8 100%); clip-path: polygon(50% 0, 100% 38%, 50% 100%, 0 38%); }
.g-ci--coupon { background: linear-gradient(180deg, #c9b7ff 0%, #7a5cff 100%); clip-path: polygon(50% 0, 100% 25%, 100% 75%, 50% 100%, 0 75%, 0 25%); }
.g-ci--token { background: linear-gradient(180deg, #b9fff4 0%, #27cad7 100%); clip-path: polygon(25% 0, 75% 0, 100% 50%, 75% 100%, 25% 100%, 0 50%); }
.g-ci--aoyi { border-radius: 50%; background: radial-gradient(circle at 40% 35%, #ffe3a3 0%, #ffa92d 55%, #c2541b 100%); }
.g-currency-bar__plus { display: inline-flex; align-items: center; justify-content: center; width: 22px; height: 22px; border-radius: 50%; background: var(--g-primary-500); color: #fff; }

.g-price { display: inline-flex; align-items: baseline; gap: 6px; height: 26px; font: 400 24px var(--g-font-num); color: var(--g-gold-glow); }
.g-price__original { font: 500 16px var(--g-font-cn); color: var(--g-text-muted); text-decoration: line-through; }
.g-mall-tag { display: inline-flex; align-items: center; height: 24px; padding: 0 8px; border-radius: var(--g-radius-tag); font: 500 16px var(--g-font-cn); color: #fff; background: var(--g-danger); }
.g-mall-tag--new { background: var(--g-danger-2); }
.g-mall-tag--discount { background: var(--g-gold-500); color: #1d1938; }
.g-mall-tag--countdown { background: rgba(13, 14, 44, 0.9); color: var(--g-gold-glow); }
.g-corner-tag { position: relative; display: inline-flex; flex-direction: column; align-items: flex-start; width: 75px; height: 47px; }
.g-corner-tag__hot { display: inline-flex; align-items: center; gap: 4px; height: 28px; padding: 0 10px 0 8px; background: linear-gradient(180deg, #d9483f 0%, #ad2e2c 100%); border: 1px solid #e8c47a; clip-path: polygon(0 0, 100% 0, 100% 50%, calc(100% - 8px) 100%, 0 100%); color: #ffe9b0; font: 500 18px var(--g-font-cn); }
.g-countdown-tag { display: inline-flex; align-items: center; height: 21px; padding: 0 8px; background: rgba(13, 14, 44, 0.9); color: var(--g-gold-glow); font: 400 16px var(--g-font-num); }

.g-dot { position: relative; display: inline-flex; align-items: center; justify-content: center; color: #201605; font: 500 12px var(--g-font-cn); }
.g-dot--system { width: 36px; height: 36px; }
.g-dot--system::after { content: ""; width: 16px; height: 16px; border-radius: 50%; background: var(--g-gold-glow); box-shadow: 0 0 10px 4px rgba(255, 213, 83, 0.7); }
.g-dot--activity { width: 34px; height: 34px; }
.g-dot--activity::after { content: ""; width: 18px; height: 18px; background: var(--g-gold-400); transform: rotate(45deg); box-shadow: 0 0 8px rgba(255, 213, 83, 0.6); }
.g-dot--chest, .g-dot--bulb, .g-dot--new { width: 40px; height: 40px; }
.g-dot--chest svg, .g-dot--bulb svg { color: var(--g-gold-glow); filter: drop-shadow(0 0 6px rgba(255, 213, 83, 0.8)); }
.g-dot--new { width: auto; height: 20px; padding: 0 6px; border-radius: 3px; background: var(--g-gold-glow); color: #201605; font: 700 14px var(--g-font-latin); }
.g-dot--number { width: 48px; height: 48px; }
.g-dot--number::before { content: ""; position: absolute; inset: 0; border-radius: 50%; background: radial-gradient(circle, #ffe9a3 0%, #ffb800 60%, #c2541b 100%); box-shadow: 0 0 10px rgba(255, 184, 0, 0.8); }
.g-dot--number span { position: relative; text-shadow: 0 0 2px #0e112b; }

.g-item-icon { position: relative; display: inline-flex; flex-direction: column; align-items: center; color: var(--g-text-secondary); }
.g-item-icon--large { width: 110px; }
.g-item-icon--small { width: 97px; }
.g-item-icon__art { position: relative; display: flex; align-items: center; justify-content: center; background: linear-gradient(160deg, #2b2f66 0%, #14142d 100%); border: 1px solid rgba(255, 255, 255, 0.08); border-radius: var(--g-radius-item); overflow: hidden; color: var(--g-text-tertiary); }
.g-item-icon--large .g-item-icon__art { width: 110px; height: 110px; }
.g-item-icon--small .g-item-icon__art { width: 81px; height: 81px; }
.g-item-icon__quality { position: absolute; left: 0; right: 0; bottom: 0; }
.g-item-icon__count { position: absolute; right: 4px; bottom: 3px; color: #fff; text-shadow: 0 0 3px #000, 0 0 1px #000; }
.g-item-icon--large .g-item-icon__count { font: 400 24px var(--g-font-num); }
.g-item-icon--small .g-item-icon__count { font: 400 18px var(--g-font-num); }
.g-item-icon__name { margin-top: 3px; font: 500 13px var(--g-font-cn); line-height: 29px; }
.g-item-icon[data-locked="true"] .g-item-icon__art { filter: grayscale(1) brightness(0.6); }
.g-quality-bar { display: block; height: 26px; background: linear-gradient(180deg, rgba(132, 0, 255, 0.95) 0%, rgba(80, 0, 160, 0.95) 100%); box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.35); }
.g-item-icon--small .g-quality-bar { height: 19px; }
.g-quality-bar[data-quality="white"] { background: linear-gradient(180deg, #ffffff 0%, #b9b9c9 100%); }
.g-quality-bar[data-quality="green"] { background: linear-gradient(180deg, #5cff74 0%, #00a512 100%); }
.g-quality-bar[data-quality="blue"] { background: linear-gradient(180deg, #5fb9ff 0%, #0b5ea8 100%); }
.g-quality-bar[data-quality="red"] { background: linear-gradient(180deg, #ff6b6b 0%, #a80000 100%); }

.g-card, .g-nameplate, .g-avatar, .g-rank-frame, .g-summon-skill, .g-base-layout, .g-baseplate, .g-reward-item, .g-team-avatar, .g-team-info, .g-avatar-frame, .g-avatar-status { position: relative; display: inline-flex; align-items: center; justify-content: center; overflow: hidden; border: 1px dashed var(--g-border-select); background: rgba(36, 30, 75, 0.45); color: var(--g-text-tertiary); font: 500 14px var(--g-font-cn); text-align: center; flex: none; }
.g-card { width: 170px; height: 260px; border-radius: var(--g-radius-control); }
.g-base-layout { width: 1278px; height: 720px; border: 0; }
.g-baseplate { width: 786px; height: 403px; border: 0; border-radius: 6px; background: linear-gradient(180deg, #14142d 0%, #0c0d2a 100%); font: 500 20px var(--g-font-cn); }
.g-reward-item { width: 160px; height: 180px; border-radius: 8px; }
.g-team-avatar--empty { background: rgba(13, 14, 44, 0.6); flex: none; }

.g-nameplate--myth { width: 142px; height: 79px; clip-path: polygon(8% 0, 92% 0, 100% 50%, 92% 100%, 8% 100%, 0 50%); border: 0; background: linear-gradient(180deg, #f6e3a1 0%, #c9a83e 55%, #8a6a1c 100%); color: #5a4300; font: 700 24px var(--g-font-cn); }
.g-nameplate--rare { width: 77px; height: 43px; border: 0; border-radius: 4px; background: linear-gradient(180deg, #b9c8ff 0%, #5a7bff 100%); color: #0d0e2c; font: 700 18px var(--g-font-cn); }
.g-avatar { width: 96px; height: 96px; border-radius: 50%; }
.g-rank-frame { width: 357px; height: 483px; border-radius: var(--g-radius-control); }
.g-summon-skill { width: 80px; height: 80px; border-radius: 50%; }
.g-team-avatar { border-radius: var(--g-radius-control); }
.g-team-avatar--empty { width: 110px; height: 151px; }
.g-team-avatar--owner { width: 110px; height: 151px; }
.g-team-avatar--member { width: 160px; height: 177px; }
.g-team-info { width: 241px; height: 73px; border-radius: 6px; }
.g-avatar-frame { border-radius: 50%; }
.g-avatar-status { width: 75px; height: 75px; border-radius: 50%; }
.g-avatar-status::after { content: ""; position: absolute; right: 2px; bottom: 2px; width: 16px; height: 16px; border-radius: 50%; background: #6b6b7a; border: 2px solid var(--g-bg-screen); }
.g-avatar-status[data-online="true"]::after { background: var(--g-success); }
.g-item-frame { display: inline-flex; align-items: center; justify-content: center; width: 36px; height: 36px; border-radius: var(--g-radius-item); background: #0b0d2c; box-shadow: inset 0 0 0 0.5px rgba(255, 255, 255, 0.12), 0 0 0 0.75px var(--q, transparent); color: var(--g-text-tertiary); }

.g-download { display: inline-flex; flex-direction: column; align-items: center; width: 185px; color: #fff; }
.g-download__icon { display: inline-flex; align-items: center; justify-content: center; width: 82px; height: 82px; border-radius: 50%; background: #1a2260; box-shadow: inset 0 0 0 3px #2f7be0; color: #5aa0ff; }
.g-download__size { margin-top: 10px; font: 400 22px var(--g-font-num); }
.g-download__ring { position: relative; display: inline-flex; align-items: center; justify-content: center; width: 83px; height: 83px; border-radius: 50%; background: conic-gradient(var(--g-primary-check) calc(var(--p, 0) * 1%), #22274f 0); }
.g-download__ring::before { content: ""; position: absolute; inset: 5px; border-radius: 50%; background: var(--g-bg-screen); }
.g-download__ring b { position: relative; font: 400 22px var(--g-font-num); font-weight: 400; }
.g-caption { font: 500 14px var(--g-font-cn); color: var(--g-text-tertiary); line-height: 21px; }

/* ==========================================================================
   反馈
   ========================================================================== */
.g-toast { position: relative; display: inline-flex; align-items: center; justify-content: center; width: 1137px; min-height: 102px; padding: var(--g-pad-toast); background: linear-gradient(90deg, rgba(25, 31, 88, 0) 0%, #1c2258 10%, #191f58 50%, #1c2258 90%, rgba(25, 31, 88, 0) 100%); color: var(--g-text-gold-soft); font: 500 22px var(--g-font-cn); text-align: center; }
.g-toast::before, .g-toast::after { content: ""; position: absolute; top: 50%; width: 220px; height: 2px; background: linear-gradient(90deg, rgba(56, 86, 253, 0) 0%, #5aa0ff 100%); filter: blur(1px); }
.g-toast::before { left: 0; }
.g-toast::after { right: 0; transform: scaleX(-1); }
.g-tip { display: inline-flex; align-items: center; height: 30px; padding: var(--g-pad-tip); border: 2px solid var(--g-border-tip); border-radius: var(--g-radius-tag); background: rgba(13, 14, 44, 0.95); color: var(--g-text-tip); font: 500 18px var(--g-font-cn); box-shadow: var(--g-shadow-2); white-space: nowrap; }
.g-loading { display: inline-flex; flex-direction: column; align-items: center; gap: 0; width: 158px; color: var(--g-text-loading); font: 500 24px var(--g-font-cn); }
.g-loading__spinner { position: relative; width: 158px; height: 158px; }
.g-loading__spinner::before { content: ""; position: absolute; inset: 43px; border-radius: 50%; border: 4px solid rgba(141, 156, 220, 0.25); border-top-color: #fff; animation: g-spin 1s linear infinite; }
.g-loading__spinner::after { content: ""; position: absolute; inset: 59px; border-radius: 50%; background: var(--g-primary-500); box-shadow: 0 0 16px rgba(74, 74, 255, 0.8); }
.g-loading__text { margin-top: -14px; height: 53px; line-height: 53px; }
@keyframes g-spin { to { transform: rotate(360deg); } }
.g-empty { display: inline-flex; flex-direction: column; align-items: center; justify-content: flex-end; width: 152px; min-height: 171px; gap: 8px; color: var(--g-text-tertiary); font: 500 18px var(--g-font-cn); text-align: center; }
.g-empty__art { display: inline-flex; align-items: center; justify-content: center; width: 144px; height: 108px; color: var(--g-text-muted); }
.g-empty__text { line-height: 24px; }
.g-close { display: inline-flex; align-items: center; justify-content: center; border: 0; background: none; padding: 0; cursor: pointer; color: #fff; opacity: 0.9; }
.g-close--small { width: 21px; height: 21px; }
.g-close--large { width: 47px; height: 47px; color: var(--g-gold-close); filter: drop-shadow(0 0 2px rgba(0, 0, 0, 0.6)); }

/* ==========================================================================
   屏幕与浮层
   ========================================================================== */
.g-screen { position: relative; overflow: hidden; background: var(--g-bg-screen); color: #fff; flex: none; }
.g-mask { position: absolute; inset: 0; background: var(--g-bg-overlay); pointer-events: none; }

.g-dialog { position: relative; display: inline-flex; flex-direction: column; padding: 28px 36px 32px; border: 2px solid transparent; border-radius: 6px; background: linear-gradient(var(--g-bg-dialog), var(--g-bg-dialog)) padding-box, linear-gradient(180deg, #7c93ff 0%, #2a2f7a 50%, #4b62e1 100%) border-box; box-shadow: var(--g-shadow-3), inset 0 0 0 1px rgba(76, 98, 225, 0.35); color: #fff; text-align: center; }
.g-dialog--s { width: 786px; min-height: 403px; }
.g-dialog--m { width: 786px; min-height: 518px; }
.g-dialog--l { width: 1154px; min-height: 630px; text-align: left; }
.g-dialog__title { font: 700 28px var(--g-font-cn); color: #fff; text-shadow: var(--g-text-shadow); margin-bottom: 20px; }
.g-dialog__body { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 12px; font: 500 20px var(--g-font-cn); color: var(--g-text-secondary); }
.g-dialog__footer { display: flex; justify-content: center; gap: 16px; margin-top: 24px; }
.g-dialog__close { position: absolute; right: 14px; top: 14px; }
.g-dialog--row { flex-direction: row; }
.g-dialog__side { width: 240px; flex: none; padding: 16px 0 0 12px; border-right: 1px solid var(--g-border-default); margin-right: 24px; }
.g-dialog__main { flex: 1; display: flex; flex-direction: column; min-width: 0; }
.g-dialog__topnav { margin: -8px 0 12px; }

.g-rules { position: relative; display: inline-flex; flex-direction: column; gap: 12px; padding: 28px 40px 32px; border: 2px solid transparent; border-radius: 6px; background: linear-gradient(var(--g-bg-dialog), var(--g-bg-dialog)) padding-box, linear-gradient(180deg, #7c93ff, #2a2f7a 50%, #4b62e1) border-box; color: #fff; width: 786px; height: 518px; }
.g-rules__body { flex: 1; overflow: auto; font: 500 20px/1.6 var(--g-font-cn); color: var(--g-text-secondary); text-align: left; scrollbar-width: thin; scrollbar-color: var(--g-border-select) transparent; }
.g-dialog__check { display: inline-flex; align-items: center; gap: 8px; font: 500 18px var(--g-font-cn); color: var(--g-text-secondary); }
.g-dialog__check input { accent-color: var(--g-primary-500); width: 18px; height: 18px; }
.g-arrow-btn { display: inline-flex; border: 0; background: none; padding: 0; cursor: pointer; }
.g-tutorial__content { display: flex; align-items: center; justify-content: center; width: calc(100% - 200px); height: 440px; margin-bottom: 24px; border-radius: 8px; background: linear-gradient(160deg, #2b2f66 0%, #14142d 100%); border: 1px dashed var(--g-border-select); color: var(--g-text-tertiary); font: 500 20px var(--g-font-cn); }
.g-share__slot { width: 96px; height: 96px; border-radius: 50%; border: 1px dashed var(--g-border-select); background: rgba(36, 30, 75, 0.6); }
.g-story__figure--placeholder { font: 500 18px var(--g-font-cn); }
.g-full-dialog { display: inline-flex; flex-direction: column; align-items: center; justify-content: center; gap: 24px; width: 1280px; height: 720px; background: var(--g-bg-screen); color: #fff; }
.g-full-dialog__title { font: 700 32px var(--g-font-cn); }
.g-activity-dialog { display: inline-flex; flex-direction: column; width: 1280px; height: 720px; background: var(--g-bg-screen); color: #fff; }
.g-tutorial { position: relative; display: inline-flex; flex-direction: column; align-items: center; justify-content: center; width: 1057px; height: 657px; border-radius: 8px 8px 0 0; border: 2px solid var(--g-border-dropdown); background: var(--g-bg-dialog); color: #fff; }
.g-tutorial__arrow { position: absolute; top: 50%; margin-top: -31px; }
.g-share { display: inline-flex; flex-direction: column; align-items: center; justify-content: flex-end; gap: 24px; width: 1278px; height: 720px; background: var(--g-bg-screen); color: #fff; padding-bottom: 40px; }
.g-share__panel { display: flex; gap: 16px; padding: 24px; border-radius: 8px; background: var(--g-bg-panel); border: 1px solid var(--g-border-default); }

.g-story { display: inline-flex; flex-direction: column; justify-content: flex-end; width: 1280px; height: 720px; background: var(--g-bg-screen); padding: 0 40px 36px; color: #fff; }
.g-story--double-left, .g-story--double-right { flex-direction: row; align-items: flex-end; gap: 24px; }
.g-story__figure { width: 260px; height: 420px; border-radius: 8px; background: linear-gradient(180deg, #2b2f66 0%, #14142d 100%); border: 1px solid var(--g-border-select); display: flex; align-items: flex-end; justify-content: center; color: var(--g-text-tertiary); flex: none; }
.g-story-bubble { position: relative; display: inline-flex; flex-direction: column; gap: 6px; padding: 14px 18px; border-radius: 8px; border: 2px solid var(--g-border-bubble); background: var(--g-bg-dialog); color: #fff; max-width: 720px; text-align: left; }
.g-story-bubble::after { content: ""; position: absolute; left: 28px; bottom: -12px; width: 0; height: 0; border-left: 10px solid transparent; border-right: 10px solid transparent; border-top: 12px solid var(--g-border-bubble); }
.g-story-bubble--right { align-self: flex-end; }
.g-story-bubble--right::after { left: auto; right: 28px; }
.g-story-bubble__name { font: 700 22px var(--g-font-cn); color: var(--g-text-on-blue); }
.g-story-bubble__text { font: 500 20px/1.6 var(--g-font-cn); color: var(--g-text-secondary); }

.g-reward { position: relative; display: inline-flex; flex-direction: column; align-items: center; justify-content: center; gap: 16px; width: 1280px; height: 720px; background: radial-gradient(ellipse at 50% 40%, #3a3f8a 0%, #14142d 65%); color: #fff; }
.g-reward__title { font: 700 76px/1 var(--g-font-cn); background: linear-gradient(180deg, #fff6cf 0%, #ffd553 55%, #c9902a 100%); -webkit-background-clip: text; background-clip: text; color: transparent; filter: drop-shadow(0 4px 4px rgba(0, 0, 0, 0.45)); }
.g-reward__items { display: flex; gap: 12px; }
.g-reward__count { font: 500 24px var(--g-font-cn); color: var(--g-text-gold-soft); }
.g-reward__hint { position: absolute; bottom: 24px; left: 0; right: 0; text-align: center; font: 500 18px var(--g-font-cn); color: var(--g-text-tertiary); }
.g-title-button { position: relative; display: inline-flex; align-items: center; width: 46px; height: 26px; border: 0; background: none; padding: 0; color: #fff; cursor: pointer; }
.g-title-button__bubble { display: inline-flex; align-items: center; height: 28px; padding: 0 10px; border-radius: 15px; background: rgba(13, 14, 44, 0.95); border: 1px solid var(--g-border-tip); font: 500 16px var(--g-font-cn); }
.g-title-button__dot { position: absolute; right: -2px; top: -4px; width: 10px; height: 10px; border-radius: 50%; background: var(--g-gold-glow); box-shadow: 0 0 6px var(--g-gold-glow); }
`,ve=`import { useState, type ButtonHTMLAttributes, type InputHTMLAttributes, type ReactNode } from 'react';
import { ChevronDown, ChevronUp, Search, X } from 'lucide-react';

/* -------------------------------------------------------------- 输入框 */
export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'onChange' | 'prefix'> {
  size?: 'small' | 'medium' | 'large';
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  prefix?: ReactNode;
  suffix?: ReactNode;
}
export function Input({ size = 'medium', value, defaultValue = '', onChange, prefix, suffix, className = '', ...rest }: InputProps) {
  const [inner, setInner] = useState(defaultValue);
  const current = value ?? inner;
  return (
    <label className={\`g-input g-input--\${size} \${className}\`} data-filled={current.length > 0}>
      {prefix}
      <input
        {...rest}
        value={current}
        onChange={(e) => {
          setInner(e.target.value);
          onChange?.(e.target.value);
        }}
      />
      {suffix}
    </label>
  );
}

/* ---------------------------------------------------------- 搜索按钮 */
export interface SearchButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'size'> {
  size?: 'small' | 'medium';
}
export function SearchButton({ size = 'medium', className = '', ...rest }: SearchButtonProps) {
  return (
    <button type="button" className={\`g-search-btn g-search-btn--\${size} \${className}\`} aria-label="搜索" {...rest}>
      <Search size={size === 'medium' ? 28 : 20} strokeWidth={2.5} />
    </button>
  );
}

/* ---------------------------------------------------------- 搜索输入框 */
export interface SearchInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'onChange' | 'value'> {
  size?: 'small' | 'large';
  /** 带按钮搜索框 */
  withButton?: boolean;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  onSearch?: (value: string) => void;
}
export function SearchInput({
  size = 'large',
  withButton,
  value,
  defaultValue = '',
  onChange,
  onSearch,
  className = '',
  ...rest
}: SearchInputProps) {
  const [inner, setInner] = useState(defaultValue);
  const current = value ?? inner;
  const field = (
    <label className={\`g-search g-search--\${size} \${className}\`}>
      <Search className="g-search__icon" size={size === 'large' ? 26 : 20} strokeWidth={2.5} />
      <input
        type="search"
        {...rest}
        value={current}
        onChange={(e) => {
          setInner(e.target.value);
          onChange?.(e.target.value);
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter') onSearch?.(current);
        }}
      />
      {current.length > 0 && (
        <button type="button" className="g-search__clear" aria-label="清空" onClick={() => {
          setInner('');
          onChange?.('');
        }}>
          <X size={size === 'large' ? 22 : 18} strokeWidth={3} />
        </button>
      )}
    </label>
  );
  if (!withButton) return field;
  return (
    <span className="g-search__wrap">
      {field}
      <SearchButton size={size === 'large' ? 'medium' : 'small'} onClick={() => onSearch?.(current)} />
    </span>
  );
}

/* ---------------------------------------------------- 上拉下拉选择器 */
export interface SelectProps<T extends string = string> {
  options: readonly T[];
  value?: T;
  defaultValue?: T;
  onChange?: (value: T) => void;
  direction?: 'down' | 'up';
  disabled?: boolean;
  placeholder?: string;
  /** 默认展开（用于演示） */
  defaultOpen?: boolean;
  className?: string;
}
export function Select<T extends string = string>({
  options,
  value,
  defaultValue,
  onChange,
  direction = 'down',
  disabled,
  placeholder = '请选择',
  defaultOpen = false,
  className = '',
}: SelectProps<T>) {
  const [inner, setInner] = useState<T | undefined>(defaultValue);
  const [open, setOpen] = useState(defaultOpen);
  const current = value ?? inner;
  return (
    <div className={\`g-select \${direction === 'up' ? 'g-select--up' : ''} \${className}\`}>
      <button
        type="button"
        className="g-select__trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-disabled={disabled}
        onClick={() => !disabled && setOpen((o) => !o)}
      >
        {current ?? placeholder}
        {direction === 'down' ? <ChevronDown size={20} /> : <ChevronUp size={20} />}
      </button>
      {open && (
        <div className="g-select__panel" role="listbox">
          {options.map((opt) => (
            <button
              key={opt}
              type="button"
              role="option"
              aria-selected={current === opt}
              className="g-select__option"
              onClick={() => {
                setInner(opt);
                onChange?.(opt);
                setOpen(false);
              }}
            >
              {opt}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
`,ye=`import { useState, type ReactNode } from 'react';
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
    <nav className={\`g-tabs \${className}\`} role="tablist">
      {items.map((it) => (
        <button
          key={it.key}
          type="button"
          role="tab"
          aria-selected={current === it.key}
          className={\`g-tab \${variant === 'icon-lg' ? 'g-tab--icon-lg' : variant === 'icon-sm' ? 'g-tab--icon-sm' : ''}\`}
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
    <nav className={\`g-nav1 \${className}\`}>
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
    <nav className={\`g-nav2 \${className}\`}>
      {items.map((it) => (
        <button
          key={it.key}
          type="button"
          aria-selected={current === it.key}
          className={\`g-nav2__item \${it.child ? 'g-nav2__item--sub' : ''}\`}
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
    <button type="button" className={\`g-special-nav \${className}\`} aria-selected={selected} onClick={onClick}>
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
    <button type="button" className={\`g-mini-nav \${className}\`} aria-selected={selected} aria-label={label} onClick={onClick}>
      {icon}
    </button>
  );
}
export function TopCategory({ icon, selected = false, onClick, label, className = '' }: IconToggleProps) {
  return (
    <button type="button" className={\`g-top-category \${className}\`} aria-selected={selected} aria-label={label} onClick={onClick}>
      {icon}
    </button>
  );
}
export function Lane({ icon, selected = false, onClick, label, className = '' }: IconToggleProps) {
  return (
    <button type="button" className={\`g-lane \${className}\`} aria-selected={selected} aria-label={label} onClick={onClick}>
      {icon}
    </button>
  );
}
export function NavIcon({ selected = false, icon, label, className = '' }: { selected?: boolean; icon?: ReactNode; label: string; className?: string }) {
  return (
    <span className={\`g-nav-icon \${className}\`} aria-selected={selected} role="img" aria-label={label}>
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
    <button type="button" className={\`g-bottom-nav \${className}\`} data-state={state} disabled={state === 'disabled'} onClick={onClick}>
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
    <div className={\`g-back-title \${className}\`}>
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
    <span className={\`g-collapse \${glow ? 'g-collapse--glow' : ''} \${className}\`} aria-hidden>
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
    <span className={\`g-arrow g-arrow--\${type} \${className}\`} aria-hidden>
      <Icon size={type === 'tutorial' ? 40 : 28} strokeWidth={5} />
    </span>
  );
}

/* -------------------------------------------------------- 页面指示器 */
export function PageIndicator({ count, current = 0, className = '' }: { count: number; current?: number; className?: string }) {
  return (
    <span className={\`g-page-indicator \${className}\`} role="tablist" aria-label="页面指示器">
      {Array.from({ length: count }, (_, i) => (
        <i key={i} aria-current={i === current} />
      ))}
    </span>
  );
}
`,be=`import type { CSSProperties, ReactNode } from 'react';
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
    <div className={\`g-screen \${className}\`} style={{ width, height, ...style }} onClick={onClick}>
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
  return <div className={\`g-mask \${className}\`} aria-hidden />;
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
    <section className={\`g-dialog g-dialog--\${size} \${isRow ? 'g-dialog--row' : ''} \${className}\`} role="dialog" aria-modal="true" aria-label={typeof title === 'string' ? title : undefined}>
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
    <Screen className={\`g-story g-story--\${layout} \${className}\`}>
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
    <div className={\`g-story-bubble \${side === 'right' ? 'g-story-bubble--right' : ''} \${className}\`}>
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
  return <span className={\`g-reward-item \${className}\`}>{name}</span>;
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
    <button type="button" className={\`g-title-button \${className}\`} onClick={onClick} aria-label={typeof label === 'string' ? label : undefined}>
      {icon}
      {label && <span className="g-title-button__bubble">{label}</span>}
      {showDot && <span className="g-title-button__dot" aria-label="有新内容" />}
    </button>
  );
}
`,xe=`import type { ReactNode } from 'react';

/* 本文件全部为「待补充」的美术类组件：Figma 中只有切图、没有可还原的结构。
   统一渲染为按真实尺寸的虚线占位框，拿到素材后替换对应实现即可。 */

/* ---------------------------------------------------------- 造型卡面 */
/** ⚠ 170×260 美术切图，占位 */
export function Card({ art, className = '' }: { art?: ReactNode; className?: string }) {
  return <span className={\`g-card \${className}\`}>{art ?? '造型卡面 170×260'}</span>;
}

/* ---------------------------------------------------------- 皮肤铭牌 */
/** ⚠ 神话 142×79 / 稀世 77×43 美术切图，当前为形状近似 */
export function SkinNameplate({ type = 'myth', children, className = '' }: { type?: 'myth' | 'rare'; children?: ReactNode; className?: string }) {
  return <span className={\`g-nameplate g-nameplate--\${type} \${className}\`}>{children ?? (type === 'myth' ? '神话' : '稀世')}</span>;
}

/* -------------------------------------------------------------- 头像 */
/** ⚠ 头像图为美术资源，占位 */
export function Avatar({ src, alt = '头像', className = '' }: { src?: string; alt?: string; className?: string }) {
  return (
    <span className={\`g-avatar \${className}\`}>
      {src ? <img src={src} alt={alt} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }} /> : '头像'}
    </span>
  );
}

/* ------------------------------------------------------------ 头像框 */
export type AvatarFrameVariant = 'gray' | 'frame-629' | 'frame-547' | 'frame-557';
/** ⚠ 头像框为美术切图，占位；尺寸 96 / 83 / 97 */
export function AvatarFrame({ variant = 'gray', children, className = '' }: { variant?: AvatarFrameVariant; children?: ReactNode; className?: string }) {
  const s = variant === 'gray' ? 96 : variant === 'frame-629' ? 83 : 97;
  return (
    <span className={\`g-avatar-frame \${className}\`} style={{ width: s, height: s }}>
      {children ?? <Avatar src={undefined} />}
    </span>
  );
}

/* ---------------------------------------------------------- 头像状态 */
/** ⚠ 在线 / 变灰 的状态标样式未导出 */
export function AvatarStatus({ online = true, src, className = '' }: { online?: boolean; src?: string; className?: string }) {
  return (
    <span className={\`g-avatar-status \${className}\`} data-online={online}>
      {src ? <img src={src} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%', filter: online ? 'none' : 'grayscale(1)' }} /> : <Avatar src={undefined} />}
    </span>
  );
}

/* ---------------------------------------------------------- 段位框 */
/** ⚠ 9 个尺寸约 305×462 ~ 357×485，美术切图，占位 */
export function RankFrame({ className = '' }: { className?: string }) {
  return <span className={\`g-rank-frame \${className}\`}>段位框 357×483</span>;
}

/* ------------------------------------------------------ 召唤师技能 */
/** ⚠ 10 个技能图标为美术切图，占位 */
export function SummonSkill({ art, className = '' }: { art?: ReactNode; className?: string }) {
  return <span className={\`g-summon-skill \${className}\`}>{art ?? '技能'}</span>;
}

/* ------------------------------------------------------ 组队房间头像 */
/** ⚠ 内部结构未导出：位置为空 110×151 / 房主 110×151 / 队员 160×177 */
export function TeamAvatar({ role = 'empty', className = '' }: { role?: 'empty' | 'owner' | 'member'; className?: string }) {
  return <span className={\`g-team-avatar g-team-avatar--\${role} \${className}\`}>{role === 'empty' ? '+ 空位' : role === 'owner' ? '房主' : '队员'}</span>;
}

/* ------------------------------------------------------ 组队房间信息 */
export type TeamInfoState = 'matching' | 'offline' | 'lose' | 'win';
/** ⚠ 内部结构未导出：配对中 / 离线 / 在线 败方MVP 235×75 / 在线 胜方MVP 241×73 */
export function TeamInfo({ state = 'offline', className = '' }: { state?: TeamInfoState; className?: string }) {
  const label = { matching: '配对中', offline: '离线', lose: '在线 · 败方 MVP', win: '在线 · 胜方 MVP' }[state];
  return <span className={\`g-team-info \${className}\`}>{label}</span>;
}

/* ---------------------------------------------------------- 基础布局 */
/** ⚠ 1278×720 窄屏 + 通用背景（整图切图，占位） */
export function BaseLayout({ children, className = '' }: { children?: ReactNode; className?: string }) {
  return (
    <span className={\`g-base-layout \${className}\`}>
      {children ?? '通用背景 1660×1024（窄屏居中裁切，偏移 -211,-152）'}
    </span>
  );
}

/* ---------------------------------------------------------- 基础底板 */
/** ⚠ CMP-BASEPLATE 786×403：通用弹窗底板，边框 / 底纹 / 角标均为切图 */
export function BasePlate({ children, className = '' }: { children?: ReactNode; className?: string }) {
  return <span className={\`g-baseplate \${className}\`}>{children ?? 'CMP-BASEPLATE 786×403'}</span>;
}
`,Se=`import { useState, type ButtonHTMLAttributes } from 'react';
import { Check, Minus, Plus } from 'lucide-react';

/* ------------------------------------------------------------ 复选框 */
export interface CheckboxProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onChange'> {
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  label?: string;
}
export function Checkbox({ checked, defaultChecked, onChange, label, className = '', ...rest }: CheckboxProps) {
  const [inner, setInner] = useState(!!defaultChecked);
  const isControlled = checked !== undefined;
  const value = isControlled ? checked : inner;
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={value}
      aria-label={label}
      className={\`g-check \${className}\`}
      onClick={() => {
        const next = !value;
        if (!isControlled) setInner(next);
        onChange?.(next);
      }}
      {...rest}
    >
      <Check size={22} strokeWidth={5} />
    </button>
  );
}

/* ------------------------------------------------------------ 单选框 */
export interface RadioProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onChange'> {
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  label?: string;
}
export function Radio({ checked = false, onChange, label, className = '', ...rest }: RadioProps) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={checked}
      aria-label={label}
      className={\`g-radio \${className}\`}
      onClick={() => onChange?.(true)}
      {...rest}
    />
  );
}

/* -------------------------------------------------------------- 开关 */
export interface SwitchProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onChange'> {
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  label?: string;
}
export function Switch({ checked, defaultChecked, onChange, label, className = '', ...rest }: SwitchProps) {
  const [inner, setInner] = useState(!!defaultChecked);
  const isControlled = checked !== undefined;
  const value = isControlled ? checked : inner;
  return (
    <button
      type="button"
      role="switch"
      aria-checked={value}
      aria-label={label}
      className={\`g-switch \${className}\`}
      onClick={() => {
        const next = !value;
        if (!isControlled) setInner(next);
        onChange?.(next);
      }}
      {...rest}
    >
      <span className="g-switch__track" />
      <span className="g-switch__fill" />
      <span className="g-switch__knob" />
    </button>
  );
}

/* -------------------------------------------------------- 切换按钮 */
export interface SegmentedControlProps<T extends string = string> {
  size?: 'large' | 'small';
  options: readonly T[];
  value?: T;
  defaultValue?: T;
  onChange?: (value: T) => void;
  /** 小号仅支持 88px 宽标签，超出请使用大号 */
  className?: string;
}
export function SegmentedControl<T extends string = string>({
  size = 'large',
  options,
  value,
  defaultValue,
  onChange,
  className = '',
}: SegmentedControlProps<T>) {
  const [inner, setInner] = useState<T | undefined>(defaultValue ?? options[0]);
  const current = value ?? inner;
  return (
    <div className={\`g-seg g-seg--\${size} \${className}\`} role="tablist">
      {options.map((opt) => (
        <button
          key={opt}
          type="button"
          role="tab"
          aria-selected={current === opt}
          className="g-seg__item"
          onClick={() => {
            setInner(opt);
            onChange?.(opt);
          }}
        >
          {opt}
        </button>
      ))}
    </div>
  );
}

/* ------------------------------------------------------ 滑动步进器 */
export interface StepperProps {
  value?: number;
  defaultValue?: number;
  min?: number;
  max?: number;
  step?: number;
  onChange?: (value: number) => void;
  className?: string;
}
export function Stepper({ value, defaultValue = 0, min = 0, max = 99, step = 1, onChange, className = '' }: StepperProps) {
  const [inner, setInner] = useState(defaultValue);
  const current = value ?? inner;
  const set = (next: number) => {
    const clamped = Math.min(max, Math.max(min, next));
    setInner(clamped);
    onChange?.(clamped);
  };
  return (
    <div className={\`g-stepper \${className}\`} role="group" aria-label="滑动步进器">
      <button type="button" className="g-stepper__btn" disabled={current <= min} onClick={() => set(current - step)} aria-label="减少">
        <Minus size={28} strokeWidth={4} />
      </button>
      <span className="g-stepper__value">{current}</span>
      <button type="button" className="g-stepper__btn" disabled={current >= max} onClick={() => set(current + step)} aria-label="增加">
        <Plus size={28} strokeWidth={4} />
      </button>
    </div>
  );
}
`,v=fe();function y({type:e,size:t=22}){return(0,v.jsx)(`span`,{className:`g-currency-icon`,style:{width:t,height:t},role:`img`,"aria-label":e,children:(0,v.jsx)(`span`,{className:`g-ci ${{gem:`g-ci--gem`,gold:`g-ci--gold`,coupon:`g-ci--coupon`,token:`g-ci--token`,aoyi:`g-ci--aoyi`}[e]}`})})}function b({type:e,value:t,withPlus:n,dot:r,className:i=``}){return(0,v.jsxs)(`span`,{className:`g-currency-bar ${i}`,children:[(0,v.jsx)(y,{type:e,size:22}),t,n&&(0,v.jsx)(`span`,{className:`g-currency-bar__plus`,role:`button`,"aria-label":`充值`,children:`+`}),r&&(0,v.jsx)(`span`,{className:`g-hbtn__dot`,"aria-label":`有新内容`})]})}function Ce({value:e,original:t,currency:n,className:r=``}){return(0,v.jsxs)(`span`,{className:`g-price ${r}`,children:[n&&(0,v.jsx)(y,{type:n,size:22}),e,t!==void 0&&(0,v.jsx)(`span`,{className:`g-price__original`,children:t})]})}function we({type:e,text:t,className:n=``}){return(0,v.jsx)(`span`,{className:`g-mall-tag g-mall-tag--${e} ${n}`,children:t??{new:`新`,countdown:`倒计时`,hot:`热卖`,discount:`折扣`}[e]})}function Te({label:e=`热卖`,countdown:t,className:n=``}){return(0,v.jsxs)(`span`,{className:`g-corner-tag ${n}`,children:[(0,v.jsx)(`span`,{className:`g-corner-tag__hot`,children:e}),t&&(0,v.jsx)(Ee,{children:t})]})}function Ee({days:e,children:t,className:n=``}){return(0,v.jsx)(`span`,{className:`g-countdown-tag ${n}`,children:t??(e===void 0?``:`剩余${e}天`)})}function De({type:e=`system`,count:t,className:n=``}){let r=e===`chest`?(0,v.jsx)(`svg`,{width:`24`,height:`24`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,children:(0,v.jsx)(`path`,{d:`M3 10h18v10H3zM2 7h20v3H2zM10 7v4`})}):e===`bulb`?(0,v.jsx)(`svg`,{width:`24`,height:`26`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,children:(0,v.jsx)(`path`,{d:`M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.6.6 1 1.4 1 2.5h6c0-1.1.4-1.9 1-2.5A6 6 0 0 0 12 3z`})}):null;return(0,v.jsxs)(`span`,{className:`g-dot g-dot--${e} ${n}`,role:`img`,"aria-label":e===`number`?`${t} 条新消息`:`有新内容`,children:[r,e===`number`&&(0,v.jsx)(`span`,{children:t}),e===`new`&&`NEW`]})}function x({quality:e=`purple`,className:t=``}){return(0,v.jsx)(`span`,{className:`g-quality-bar ${t}`,"data-quality":e})}function S({size:e=`large`,quality:t=`purple`,count:n,name:r,locked:i,art:a,className:o=``}){return(0,v.jsxs)(`span`,{className:`g-item-icon g-item-icon--${e} ${o}`,"data-locked":i,children:[(0,v.jsxs)(`span`,{className:`g-item-icon__art`,children:[a,!a&&(0,v.jsx)(p,{size:e===`large`?32:24}),(0,v.jsx)(`span`,{className:`g-item-icon__quality`,children:(0,v.jsx)(x,{quality:t})}),n!==void 0&&(0,v.jsx)(`span`,{className:`g-item-icon__count`,children:n})]}),e===`small`&&r&&(0,v.jsx)(`span`,{className:`g-item-icon__name`,children:r})]})}function Oe({state:e=`not-downloaded`,percent:t=0,text:n,className:r=``}){return(0,v.jsx)(`span`,{className:`g-download ${r}`,children:e===`not-downloaded`?(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(`span`,{className:`g-download__icon`,children:(0,v.jsx)(c,{size:40,strokeWidth:5})}),(0,v.jsx)(`span`,{className:`g-download__size`,children:n??`12.5M`})]}):(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(`span`,{className:`g-download__ring`,style:{"--p":Math.round(t)},children:(0,v.jsxs)(`b`,{children:[Math.round(t),`%`]})}),(0,v.jsx)(ke,{children:n??`资源优先下载中`})]})})}function ke({children:e,className:t=``}){return(0,v.jsx)(`span`,{className:`g-caption ${t}`,children:e})}function Ae({quality:e,children:t,className:n=``}){let r=e?`var(--g-quality-${e})`:void 0;return(0,v.jsx)(`span`,{className:`g-item-frame ${n}`,style:{"--q":r},children:t})}function C({level:e=2,color:t=`blue`,state:n=`default`,className:r=``,disabled:i,children:a,...o}){let s=[`g-btn`,`g-btn--l${e}`,`g-btn--${t}`,n===`highlight`&&`g-btn--highlight`,n===`progress`&&`g-btn--state-progress`,n===`inuse`&&`g-btn--state-inuse`,r].filter(Boolean).join(` `);return(0,v.jsx)(`button`,{className:s,disabled:i||n===`disabled`,...o,children:a})}function w({type:e,className:t=``,...r}){return(0,v.jsx)(`button`,{className:`g-confirm ${t}`,"aria-label":e===`confirm`?`确认`:`取消`,...r,children:e===`confirm`?(0,v.jsx)(n,{size:24,strokeWidth:4}):(0,v.jsx)(te,{size:21,strokeWidth:3})})}function T({level:e=1,color:t=`yellow`,currency:n,price:r,originalPrice:i,icon:a,disabled:o,className:s=``,children:c,...l}){return(0,v.jsxs)(`button`,{className:`g-pay g-pay--${e} g-pay--${t} ${s}`,disabled:o,"aria-disabled":o,...l,children:[n?(0,v.jsxs)(`span`,{className:`g-pay__cur`,children:[(0,v.jsx)(y,{type:n,size:e===1?24:20}),r]}):(a||c)&&(0,v.jsxs)(v.Fragment,{children:[a&&(0,v.jsx)(u,{className:`g-pay__icon`}),c]}),i!==void 0&&(0,v.jsx)(`span`,{className:`g-pay__original`,children:i})]})}function je({size:e=`medium`,icon:t,label:n,className:r=``,...i}){return(0,v.jsxs)(`button`,{className:`g-icon-btn g-icon-btn--${e} ${r}`,...i,"aria-label":typeof n==`string`?n:void 0,children:[(0,v.jsx)(`span`,{className:`g-icon-btn__icon`,children:t}),e!==`small`&&n&&(0,v.jsx)(`span`,{children:n})]})}function E({hasNewContent:e,icon:t,dot:n,className:r=``,children:i,...a}){return(0,v.jsxs)(`button`,{className:`g-hbtn ${e?`g-hbtn--new`:``} ${r}`,...a,children:[n&&(0,v.jsx)(`span`,{className:`g-hbtn__dot`,"aria-hidden":!0}),t,i]})}function Me({label:e,icon:t,unseen:n,className:r=``,...i}){return(0,v.jsxs)(`button`,{className:`g-top-btn ${r}`,...i,children:[t,e,n&&(0,v.jsx)(`span`,{className:`g-top-btn__unseen`,"aria-label":`未读`})]})}function Ne({checked:e,defaultChecked:t,onChange:r,label:i,className:a=``,...o}){let[s,c]=(0,_.useState)(!!t),l=e!==void 0,u=l?e:s;return(0,v.jsx)(`button`,{type:`button`,role:`checkbox`,"aria-checked":u,"aria-label":i,className:`g-check ${a}`,onClick:()=>{let e=!u;l||c(e),r?.(e)},...o,children:(0,v.jsx)(n,{size:22,strokeWidth:5})})}function Pe({checked:e=!1,onChange:t,label:n,className:r=``,...i}){return(0,v.jsx)(`button`,{type:`button`,role:`radio`,"aria-checked":e,"aria-label":n,className:`g-radio ${r}`,onClick:()=>t?.(!0),...i})}function Fe({checked:e,defaultChecked:t,onChange:n,label:r,className:i=``,...a}){let[o,s]=(0,_.useState)(!!t),c=e!==void 0,l=c?e:o;return(0,v.jsxs)(`button`,{type:`button`,role:`switch`,"aria-checked":l,"aria-label":r,className:`g-switch ${i}`,onClick:()=>{let e=!l;c||s(e),n?.(e)},...a,children:[(0,v.jsx)(`span`,{className:`g-switch__track`}),(0,v.jsx)(`span`,{className:`g-switch__fill`}),(0,v.jsx)(`span`,{className:`g-switch__knob`})]})}function Ie({size:e=`large`,options:t,value:n,defaultValue:r,onChange:i,className:a=``}){let[o,s]=(0,_.useState)(r??t[0]),c=n??o;return(0,v.jsx)(`div`,{className:`g-seg g-seg--${e} ${a}`,role:`tablist`,children:t.map(e=>(0,v.jsx)(`button`,{type:`button`,role:`tab`,"aria-selected":c===e,className:`g-seg__item`,onClick:()=>{s(e),i?.(e)},children:e},e))})}function Le({value:e,defaultValue:t=0,min:n=0,max:r=99,step:i=1,onChange:a,className:o=``}){let[s,c]=(0,_.useState)(t),l=e??s,f=e=>{let t=Math.min(r,Math.max(n,e));c(t),a?.(t)};return(0,v.jsxs)(`div`,{className:`g-stepper ${o}`,role:`group`,"aria-label":`滑动步进器`,children:[(0,v.jsx)(`button`,{type:`button`,className:`g-stepper__btn`,disabled:l<=n,onClick:()=>f(l-i),"aria-label":`减少`,children:(0,v.jsx)(d,{size:28,strokeWidth:4})}),(0,v.jsx)(`span`,{className:`g-stepper__value`,children:l}),(0,v.jsx)(`button`,{type:`button`,className:`g-stepper__btn`,disabled:l>=r,onClick:()=>f(l+i),"aria-label":`增加`,children:(0,v.jsx)(u,{size:28,strokeWidth:4})})]})}function D({size:e=`medium`,value:t,defaultValue:n=``,onChange:r,prefix:i,suffix:a,className:o=``,...s}){let[c,l]=(0,_.useState)(n),u=t??c;return(0,v.jsxs)(`label`,{className:`g-input g-input--${e} ${o}`,"data-filled":u.length>0,children:[i,(0,v.jsx)(`input`,{...s,value:u,onChange:e=>{l(e.target.value),r?.(e.target.value)}}),a]})}function Re({size:e=`medium`,className:t=``,...n}){return(0,v.jsx)(`button`,{type:`button`,className:`g-search-btn g-search-btn--${e} ${t}`,"aria-label":`搜索`,...n,children:(0,v.jsx)(oe,{size:e===`medium`?28:20,strokeWidth:2.5})})}function O({size:e=`large`,withButton:t,value:n,defaultValue:r=``,onChange:i,onSearch:a,className:o=``,...s}){let[c,l]=(0,_.useState)(r),u=n??c,d=(0,v.jsxs)(`label`,{className:`g-search g-search--${e} ${o}`,children:[(0,v.jsx)(oe,{className:`g-search__icon`,size:e===`large`?26:20,strokeWidth:2.5}),(0,v.jsx)(`input`,{type:`search`,...s,value:u,onChange:e=>{l(e.target.value),i?.(e.target.value)},onKeyDown:e=>{e.key===`Enter`&&a?.(u)}}),u.length>0&&(0,v.jsx)(`button`,{type:`button`,className:`g-search__clear`,"aria-label":`清空`,onClick:()=>{l(``),i?.(``)},children:(0,v.jsx)(te,{size:e===`large`?22:18,strokeWidth:3})})]});return t?(0,v.jsxs)(`span`,{className:`g-search__wrap`,children:[d,(0,v.jsx)(Re,{size:e===`large`?`medium`:`small`,onClick:()=>a?.(u)})]}):d}function ze({options:e,value:t,defaultValue:n,onChange:r,direction:o=`down`,disabled:s,placeholder:c=`请选择`,defaultOpen:l=!1,className:u=``}){let[d,f]=(0,_.useState)(n),[p,m]=(0,_.useState)(l),h=t??d;return(0,v.jsxs)(`div`,{className:`g-select ${o===`up`?`g-select--up`:``} ${u}`,children:[(0,v.jsxs)(`button`,{type:`button`,className:`g-select__trigger`,"aria-haspopup":`listbox`,"aria-expanded":p,"aria-disabled":s,onClick:()=>!s&&m(e=>!e),children:[h??c,o===`down`?(0,v.jsx)(a,{size:20}):(0,v.jsx)(i,{size:20})]}),p&&(0,v.jsx)(`div`,{className:`g-select__panel`,role:`listbox`,children:e.map(e=>(0,v.jsx)(`button`,{type:`button`,role:`option`,"aria-selected":h===e,className:`g-select__option`,onClick:()=>{f(e),r?.(e),m(!1)},children:e},e))})]})}function k({items:e,value:t,defaultValue:n,onChange:r,variant:i=`text`,className:a=``}){let[o,s]=(0,_.useState)(n??e[0]?.key),c=t??o;return(0,v.jsx)(`nav`,{className:`g-tabs ${a}`,role:`tablist`,children:e.map(e=>(0,v.jsxs)(`button`,{type:`button`,role:`tab`,"aria-selected":c===e.key,className:`g-tab ${i===`icon-lg`?`g-tab--icon-lg`:i===`icon-sm`?`g-tab--icon-sm`:``}`,onClick:()=>{s(e.key),r?.(e.key)},children:[e.icon,e.label]},e.key))})}function Be({items:e,value:t,defaultValue:n,onChange:r,className:i=``}){let[a,o]=(0,_.useState)(n??e[0]?.key),s=t??a;return(0,v.jsx)(`nav`,{className:`g-nav1 ${i}`,children:e.map(e=>(0,v.jsxs)(`button`,{type:`button`,"aria-selected":s===e.key,className:`g-nav1__item`,onClick:()=>{o(e.key),r?.(e.key)},children:[e.icon,e.label]},e.key))})}function Ve({items:e,value:t,defaultValue:n,onChange:r,className:i=``}){let[a,o]=(0,_.useState)(n??e[0]?.key),s=t??a;return(0,v.jsx)(`nav`,{className:`g-nav2 ${i}`,children:e.map(e=>(0,v.jsxs)(`button`,{type:`button`,"aria-selected":s===e.key,className:`g-nav2__item ${e.child?`g-nav2__item--sub`:``}`,onClick:()=>{o(e.key),r?.(e.key)},children:[e.label,e.arrow===`up`&&(0,v.jsx)(j,{direction:`up`,glow:!0}),e.arrow===`down`&&(0,v.jsx)(j,{direction:`down`})]},e.key))})}function He({icon:e,selected:t=!1,onClick:n,className:r=``}){return(0,v.jsxs)(`button`,{type:`button`,className:`g-special-nav ${r}`,"aria-selected":t,onClick:n,children:[(0,v.jsx)(`span`,{className:`g-special-nav__icon`,children:e}),(0,v.jsx)(`span`,{className:`g-special-nav__bar`,"aria-hidden":!0})]})}function Ue({icon:e,selected:t=!1,onClick:n,label:r,className:i=``}){return(0,v.jsx)(`button`,{type:`button`,className:`g-mini-nav ${i}`,"aria-selected":t,"aria-label":r,onClick:n,children:e})}function We({icon:e,selected:t=!1,onClick:n,label:r,className:i=``}){return(0,v.jsx)(`button`,{type:`button`,className:`g-top-category ${i}`,"aria-selected":t,"aria-label":r,onClick:n,children:e})}function Ge({icon:e,selected:t=!1,onClick:n,label:r,className:i=``}){return(0,v.jsx)(`button`,{type:`button`,className:`g-lane ${i}`,"aria-selected":t,"aria-label":r,onClick:n,children:e})}function Ke({selected:e=!1,icon:t,label:n,className:r=``}){return(0,v.jsx)(`span`,{className:`g-nav-icon ${r}`,"aria-selected":e,role:`img`,"aria-label":n,children:t})}function A({icon:e,label:t,state:n=`default`,onClick:r,className:i=``}){return(0,v.jsxs)(`button`,{type:`button`,className:`g-bottom-nav ${i}`,"data-state":n,disabled:n===`disabled`,onClick:r,children:[(0,v.jsx)(`span`,{className:`g-bottom-nav__circle`,"aria-hidden":!0}),(0,v.jsx)(`span`,{className:`g-bottom-nav__slot`,children:e}),(0,v.jsx)(`span`,{className:`g-bottom-nav__label`,children:t})]})}function qe({title:e,withButton:t,onBack:n,actions:r,className:i=``}){return(0,v.jsxs)(`div`,{className:`g-back-title ${i}`,children:[(0,v.jsx)(`button`,{type:`button`,className:`g-back-title__back`,onClick:n,"aria-label":`返回`,children:(0,v.jsx)(ce,{size:30,strokeWidth:3})}),(0,v.jsxs)(`div`,{className:`g-back-title__row`,children:[e,t&&r]})]})}function j({direction:e=`down`,glow:t=!1,className:n=``}){let r=e===`up`?i:a;return(0,v.jsx)(`span`,{className:`g-collapse ${t?`g-collapse--glow`:``} ${n}`,"aria-hidden":!0,children:(0,v.jsx)(r,{size:28,strokeWidth:5})})}function M({type:t=`tutorial`,direction:n=`left`,className:r=``}){let i=n===`left`?ce:e;return(0,v.jsx)(`span`,{className:`g-arrow g-arrow--${t} ${r}`,"aria-hidden":!0,children:(0,v.jsx)(i,{size:t===`tutorial`?40:28,strokeWidth:5})})}function Je({count:e,current:t=0,className:n=``}){return(0,v.jsx)(`span`,{className:`g-page-indicator ${n}`,role:`tablist`,"aria-label":`页面指示器`,children:Array.from({length:e},(e,n)=>(0,v.jsx)(`i`,{"aria-current":n===t},n))})}function N({children:e,className:t=``,...n}){return(0,v.jsx)(`div`,{className:`g-toast ${t}`,role:`status`,...n,children:e})}function Ye({children:e,className:t=``,...n}){return(0,v.jsx)(`span`,{className:`g-tip ${t}`,role:`tooltip`,...n,children:e})}function Xe({text:e,className:t=``}){return(0,v.jsxs)(`span`,{className:`g-loading ${t}`,role:`status`,"aria-label":`加载中`,children:[(0,v.jsx)(`span`,{className:`g-loading__spinner`}),e&&(0,v.jsx)(`span`,{className:`g-loading__text`,children:e})]})}function Ze({text:e,art:t,className:n=``}){return(0,v.jsxs)(`span`,{className:`g-empty ${n}`,children:[(0,v.jsx)(`span`,{className:`g-empty__art`,children:t??(0,v.jsx)(Qe,{})}),e&&(0,v.jsx)(`span`,{className:`g-empty__text`,children:e})]})}function Qe(){return(0,v.jsxs)(`svg`,{width:`144`,height:`108`,viewBox:`0 0 144 108`,fill:`none`,"aria-hidden":!0,children:[(0,v.jsx)(`ellipse`,{cx:`72`,cy:`96`,rx:`46`,ry:`8`,fill:`#191C3C`}),(0,v.jsx)(`rect`,{x:`40`,y:`30`,width:`64`,height:`56`,rx:`6`,stroke:`#808CCD`,strokeWidth:`3`}),(0,v.jsx)(`path`,{d:`M40 46h64`,stroke:`#808CCD`,strokeWidth:`3`}),(0,v.jsx)(`path`,{d:`M60 62h24`,stroke:`#808CCD`,strokeWidth:`3`,strokeLinecap:`round`}),(0,v.jsx)(`path`,{d:`M112 22l4 10 10 4-10 4-4 10-4-10-10-4 10-4z`,fill:`#5B84FB`})]})}function P({size:e=`large`,onClick:t,className:n=``}){let r=e===`large`?47:21;return(0,v.jsx)(`button`,{type:`button`,className:`g-close g-close--${e} ${n}`,onClick:t,"aria-label":`关闭`,children:(0,v.jsx)(te,{size:r,strokeWidth:e===`large`?4:3})})}function F({width:e=1280,height:t=720,children:n,className:r=``,style:i,onClick:a}){return(0,v.jsx)(`div`,{className:`g-screen ${r}`,style:{width:e,height:t,...i},onClick:a,children:n})}function I({className:e=``}){return(0,v.jsx)(`div`,{className:`g-mask ${e}`,"aria-hidden":!0})}function L({size:e=`m`,title:t,children:n,footer:r,closable:i=!0,onClose:a,layout:o=`plain`,sidebar:s,tabs:c,className:l=``}){let u=e===`l`&&o===`sidebar`;return(0,v.jsxs)(`section`,{className:`g-dialog g-dialog--${e} ${u?`g-dialog--row`:``} ${l}`,role:`dialog`,"aria-modal":`true`,"aria-label":typeof t==`string`?t:void 0,children:[i&&(0,v.jsx)(`span`,{className:`g-dialog__close`,children:(0,v.jsx)(P,{size:e===`l`?`large`:`small`,onClick:a})}),u&&s&&(0,v.jsx)(`div`,{className:`g-dialog__side`,children:(0,v.jsx)(Ve,{items:s})}),(0,v.jsxs)(`div`,{className:`g-dialog__main`,children:[t&&(0,v.jsx)(`h2`,{className:`g-dialog__title`,children:t}),e===`l`&&o===`tabs`&&c&&(0,v.jsx)(`div`,{className:`g-dialog__topnav`,children:(0,v.jsx)(k,{items:c})}),(0,v.jsx)(`div`,{className:`g-dialog__body`,children:n}),r&&(0,v.jsx)(`div`,{className:`g-dialog__footer`,children:r})]})]})}function $e({variant:e=`two-buttons`,title:t,children:n,onConfirm:r,onCancel:i}){let a=e===`two-buttons`;return(0,v.jsxs)(L,{size:`s`,title:t,closable:a,onClose:i,footer:a?(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(C,{level:2,color:`blue`,onClick:i,children:`取消`}),(0,v.jsx)(C,{level:2,color:`yellow`,onClick:r,children:`确定`})]}):(0,v.jsx)(C,{level:1,color:`yellow`,onClick:r,children:`确定`}),children:[n,e===`single-with-check`&&(0,v.jsxs)(`label`,{className:`g-dialog__check`,children:[(0,v.jsx)(`input`,{type:`checkbox`}),` 不再提示`]})]})}function et({variant:e=`two-buttons`,title:t,children:n,onConfirm:r,onCancel:i}){return(0,v.jsx)(L,{size:`m`,title:t,footer:e===`two-buttons`?(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(C,{level:2,color:`blue`,onClick:i,children:`取消`}),(0,v.jsx)(C,{level:2,color:`yellow`,onClick:r,children:`确定`})]}):e===`purchase`?(0,v.jsx)(C,{level:1,color:`yellow`,onClick:r,children:`购买`}):(0,v.jsx)(C,{level:1,color:`yellow`,onClick:r,children:`确定`}),onClose:i,children:n})}function tt({layout:e=`sidebar`,title:t,sidebar:n,tabs:r,children:i,onClose:a}){return(0,v.jsx)(L,{size:`l`,title:t,layout:e,sidebar:n,tabs:r,onClose:a,children:i})}function nt({tabs:e=[`规则`,`教程`],active:t=`规则`,children:n,onClose:r}){return(0,v.jsxs)(`section`,{className:`g-rules`,role:`dialog`,"aria-modal":`true`,"aria-label":`规则`,children:[(0,v.jsx)(`span`,{className:`g-dialog__close`,children:(0,v.jsx)(P,{size:`small`,onClick:r})}),(0,v.jsx)(k,{items:e.map(e=>({key:e,label:e})),value:t}),(0,v.jsx)(`div`,{className:`g-rules__body`,children:n})]})}function rt({title:e=`标题`,onConfirm:t,onCancel:n}){return(0,v.jsxs)(F,{className:`g-full-dialog`,children:[(0,v.jsx)(I,{}),(0,v.jsx)(`h2`,{className:`g-full-dialog__title`,style:{position:`relative`},children:e}),(0,v.jsxs)(`div`,{style:{position:`relative`,display:`flex`,gap:24},children:[(0,v.jsx)(C,{level:1,color:`blue`,onClick:n,children:`取消`}),(0,v.jsx)(C,{level:1,color:`yellow`,onClick:t,children:`确定`})]})]})}function it({section:e=`rules`,children:t}){return(0,v.jsxs)(F,{className:`g-activity-dialog`,children:[(0,v.jsx)(I,{}),(0,v.jsxs)(`div`,{style:{position:`relative`,margin:`auto`,textAlign:`center`},children:[(0,v.jsx)(`h2`,{className:`g-t-title-32`,children:e===`rules`?`活动规则`:`活动教学`}),(0,v.jsx)(`p`,{className:`g-t-body-20`,style:{color:`var(--g-text-secondary)`,marginTop:12},children:t??`（待补充内容）`})]})]})}function at({children:e,page:t=0,total:n=3,onPageChange:r,onClose:i}){return(0,v.jsxs)(`section`,{className:`g-tutorial`,role:`dialog`,"aria-modal":`true`,"aria-label":`新手教学`,children:[(0,v.jsx)(`span`,{className:`g-dialog__close`,children:(0,v.jsx)(P,{size:`small`,onClick:i})}),(0,v.jsx)(`span`,{className:`g-tutorial__arrow`,style:{left:48},children:(0,v.jsx)(`button`,{type:`button`,className:`g-arrow-btn`,onClick:()=>r?.(Math.max(0,t-1)),"aria-label":`上一页`,children:(0,v.jsx)(M,{type:`tutorial`,direction:`left`})})}),(0,v.jsx)(`span`,{className:`g-tutorial__arrow`,style:{right:48},children:(0,v.jsx)(`button`,{type:`button`,className:`g-arrow-btn`,onClick:()=>r?.(Math.min(n-1,t+1)),"aria-label":`下一页`,children:(0,v.jsx)(M,{type:`tutorial`,direction:`right`})})}),(0,v.jsx)(`div`,{className:`g-tutorial__content`,children:e}),(0,v.jsx)(Je,{count:n,current:t})]})}function ot({variant:e=`system`,children:t}){return(0,v.jsxs)(F,{className:`g-share`,children:[(0,v.jsx)(I,{}),(0,v.jsx)(`div`,{className:`g-share__panel`,style:{position:`relative`},children:t??(0,v.jsx)(v.Fragment,{children:Array.from({length:e===`system`?5:3},(e,t)=>(0,v.jsx)(`span`,{className:`g-share__slot`},t))})})]})}function st({layout:e=`single`,speaker:t,text:n,figure:r,className:i=``}){let a=(0,v.jsx)(ct,{side:`left`,speaker:t,children:n});return(0,v.jsxs)(F,{className:`g-story g-story--${e} ${i}`,children:[e===`double-left`&&(0,v.jsx)(`span`,{className:`g-story__figure`,children:r??`立绘 A`}),e===`double-right`&&(0,v.jsxs)(v.Fragment,{children:[a,(0,v.jsx)(`span`,{className:`g-story__figure`,children:r??`立绘 B`})]}),e!==`double-right`&&a]})}function ct({side:e=`left`,speaker:t,children:n,className:r=``}){return(0,v.jsxs)(`div`,{className:`g-story-bubble ${e===`right`?`g-story-bubble--right`:``} ${r}`,children:[t&&(0,v.jsx)(`span`,{className:`g-story-bubble__name`,children:t}),(0,v.jsx)(`span`,{className:`g-story-bubble__text`,children:n})]})}function lt({count:e=1,continueOnClick:t=!1,onContinue:n,items:r}){return(0,v.jsxs)(F,{className:`g-reward`,onClick:()=>t&&n?.(),children:[(0,v.jsx)(`span`,{className:`g-reward__title`,children:`恭喜获得`}),(0,v.jsx)(`div`,{className:`g-reward__items`,children:r??Array.from({length:e},(e,t)=>(0,v.jsx)(ut,{name:t===0?`英雄`:`奖励`},t))}),(0,v.jsxs)(`span`,{className:`g-reward__count`,children:[`共获得 `,e,` 个奖励`]}),!t&&(0,v.jsx)(C,{level:1,color:`yellow`,onClick:n,children:`继续`}),t&&(0,v.jsx)(`span`,{className:`g-reward__hint`,children:`点击空白处继续`})]})}function ut({name:e=`奖励`,className:t=``}){return(0,v.jsx)(`span`,{className:`g-reward-item ${t}`,children:e})}function dt({icon:e,label:t,showDot:n,onClick:r,className:i=``}){return(0,v.jsxs)(`button`,{type:`button`,className:`g-title-button ${i}`,onClick:r,"aria-label":typeof t==`string`?t:void 0,children:[e,t&&(0,v.jsx)(`span`,{className:`g-title-button__bubble`,children:t}),n&&(0,v.jsx)(`span`,{className:`g-title-button__dot`,"aria-label":`有新内容`})]})}function ft({art:e,className:t=``}){return(0,v.jsx)(`span`,{className:`g-card ${t}`,children:e??`造型卡面 170×260`})}function pt({type:e=`myth`,children:t,className:n=``}){return(0,v.jsx)(`span`,{className:`g-nameplate g-nameplate--${e} ${n}`,children:t??(e===`myth`?`神话`:`稀世`)})}function mt({src:e,alt:t=`头像`,className:n=``}){return(0,v.jsx)(`span`,{className:`g-avatar ${n}`,children:e?(0,v.jsx)(`img`,{src:e,alt:t,style:{width:`100%`,height:`100%`,objectFit:`cover`,borderRadius:`50%`}}):`头像`})}function ht({variant:e=`gray`,children:t,className:n=``}){let r=e===`gray`?96:e===`frame-629`?83:97;return(0,v.jsx)(`span`,{className:`g-avatar-frame ${n}`,style:{width:r,height:r},children:t??(0,v.jsx)(mt,{src:void 0})})}function gt({online:e=!0,src:t,className:n=``}){return(0,v.jsx)(`span`,{className:`g-avatar-status ${n}`,"data-online":e,children:t?(0,v.jsx)(`img`,{src:t,alt:``,style:{width:`100%`,height:`100%`,objectFit:`cover`,borderRadius:`50%`,filter:e?`none`:`grayscale(1)`}}):(0,v.jsx)(mt,{src:void 0})})}function _t({className:e=``}){return(0,v.jsx)(`span`,{className:`g-rank-frame ${e}`,children:`段位框 357×483`})}function vt({art:e,className:t=``}){return(0,v.jsx)(`span`,{className:`g-summon-skill ${t}`,children:e??`技能`})}function yt({role:e=`empty`,className:t=``}){return(0,v.jsx)(`span`,{className:`g-team-avatar g-team-avatar--${e} ${t}`,children:e===`empty`?`+ 空位`:e===`owner`?`房主`:`队员`})}function bt({state:e=`offline`,className:t=``}){let n={matching:`配对中`,offline:`离线`,lose:`在线 · 败方 MVP`,win:`在线 · 胜方 MVP`}[e];return(0,v.jsx)(`span`,{className:`g-team-info ${t}`,children:n})}function xt({children:e,className:t=``}){return(0,v.jsx)(`span`,{className:`g-base-layout ${t}`,children:e??`通用背景 1660×1024（窄屏居中裁切，偏移 -211,-152）`})}function St({children:e,className:t=``}){return(0,v.jsx)(`span`,{className:`g-baseplate ${t}`,children:e??`CMP-BASEPLATE 786×403`})}function R({children:e,label:t,className:n=``}){let r=(0,_.useRef)(null),i=(0,_.useRef)(null),[a,o]=(0,_.useState)(1),[s,c]=(0,_.useState)(0);return(0,_.useLayoutEffect)(()=>{let e=r.current,t=i.current;if(!e||!t)return;let n=()=>{let n=t.offsetWidth||1,r=Math.min(1,e.clientWidth/n);o(r),c(t.offsetHeight*r)};n();let a=new ResizeObserver(n);return a.observe(e),a.observe(t),()=>a.disconnect()},[]),(0,v.jsxs)(`div`,{ref:r,className:`fit ${n}`,style:{height:s},children:[(0,v.jsx)(`div`,{ref:i,className:`fit__inner`,style:{transform:`scale(${a})`},children:e}),(0,v.jsxs)(`span`,{className:`fit__scale`,children:[t?`${t} · `:``,Math.round(a*100),`%`]})]})}function z({children:e,className:t=``,style:n}){return(0,v.jsx)(`div`,{className:`stage ${t}`,style:n,children:e})}function B({label:e,children:t,placeholder:n}){return(0,v.jsxs)(`span`,{className:`item g-root ${n?`item--placeholder`:``}`,children:[t,e&&(0,v.jsx)(`span`,{className:`item__cap`,children:e})]})}function V({title:e,children:t}){return(0,v.jsxs)(`span`,{className:`demo-group`,children:[e&&(0,v.jsx)(`span`,{className:`demo-group__title`,children:e}),(0,v.jsx)(`span`,{className:`demo-row g-root`,children:t})]})}var Ct=()=>(0,v.jsxs)(`div`,{className:`demo demo--col`,children:[(0,v.jsxs)(V,{title:`一级按钮 54px · 圆角 12`,children:[(0,v.jsx)(B,{label:`蓝色 · 默认`,children:(0,v.jsx)(C,{level:1,children:`确定`})}),(0,v.jsx)(B,{label:`黄色 · 默认`,children:(0,v.jsx)(C,{level:1,color:`yellow`,children:`确定`})}),(0,v.jsx)(B,{label:`蓝色 · 置灰`,children:(0,v.jsx)(C,{level:1,state:`disabled`,children:`确定`})}),(0,v.jsx)(B,{label:`黄色 · 置灰`,children:(0,v.jsx)(C,{level:1,color:`yellow`,state:`disabled`,children:`确定`})})]}),(0,v.jsxs)(V,{title:`二级按钮 46px · 三段式立体`,children:[(0,v.jsx)(B,{label:`蓝色 · 默认`,children:(0,v.jsx)(C,{level:2,children:`确定`})}),(0,v.jsx)(B,{label:`黄色 · 默认`,children:(0,v.jsx)(C,{level:2,color:`yellow`,children:`确定`})}),(0,v.jsx)(B,{label:`黄色 · 高亮`,children:(0,v.jsx)(C,{level:2,color:`yellow`,state:`highlight`,children:`确定`})}),(0,v.jsx)(B,{label:`蓝色 · 置灰`,children:(0,v.jsx)(C,{level:2,state:`disabled`,children:`确定`})}),(0,v.jsx)(B,{label:`黄色 · 置灰`,children:(0,v.jsx)(C,{level:2,color:`yellow`,state:`disabled`,children:`确定`})})]}),(0,v.jsxs)(V,{title:`三级按钮 40px · 胶囊`,children:[(0,v.jsx)(B,{label:`蓝色 · 默认`,children:(0,v.jsx)(C,{level:3,children:`确定`})}),(0,v.jsx)(B,{label:`黄色 · 默认`,children:(0,v.jsx)(C,{level:3,color:`yellow`,children:`确定`})}),(0,v.jsx)(B,{label:`蓝色 · 置灰`,children:(0,v.jsx)(C,{level:3,state:`disabled`,children:`确定`})}),(0,v.jsx)(B,{label:`黄色 · 置灰`,children:(0,v.jsx)(C,{level:3,color:`yellow`,state:`disabled`,children:`确定`})}),(0,v.jsx)(B,{label:`进行中`,children:(0,v.jsx)(C,{level:3,state:`progress`,children:`进行中`})}),(0,v.jsx)(B,{label:`使用中`,children:(0,v.jsx)(C,{level:3,state:`inuse`,children:`使用中`})})]}),(0,v.jsxs)(V,{title:`四级按钮 36px（底色待确认）`,children:[(0,v.jsx)(B,{label:`蓝色`,children:(0,v.jsx)(C,{level:4,children:`查看`})}),(0,v.jsx)(B,{label:`黄色`,children:(0,v.jsx)(C,{level:4,color:`yellow`,children:`查看`})}),(0,v.jsx)(B,{label:`蓝色 · 置灰`,children:(0,v.jsx)(C,{level:4,state:`disabled`,children:`查看`})}),(0,v.jsx)(B,{label:`黄色 · 置灰`,children:(0,v.jsx)(C,{level:4,color:`yellow`,state:`disabled`,children:`查看`})})]}),(0,v.jsxs)(V,{title:`五级按钮 32px · 文字按钮（底色待确认）`,children:[(0,v.jsx)(B,{label:`蓝色`,children:(0,v.jsx)(C,{level:5,children:`详情`})}),(0,v.jsx)(B,{label:`黄色`,children:(0,v.jsx)(C,{level:5,color:`yellow`,children:`详情`})})]})]}),wt=()=>(0,v.jsxs)(`div`,{className:`demo g-root`,children:[(0,v.jsx)(B,{label:`确认 · 默认`,children:(0,v.jsx)(w,{type:`confirm`})}),(0,v.jsx)(B,{label:`取消 · 默认`,children:(0,v.jsx)(w,{type:`cancel`})}),(0,v.jsx)(B,{label:`确认 · 置灰`,children:(0,v.jsx)(w,{type:`confirm`,disabled:!0})}),(0,v.jsx)(B,{label:`取消 · 置灰`,children:(0,v.jsx)(w,{type:`cancel`,disabled:!0})})]}),Tt=()=>(0,v.jsxs)(`div`,{className:`demo demo--col`,children:[(0,v.jsxs)(V,{title:`一级付费按钮 240×54 · 黄色（主推）`,children:[(0,v.jsx)(B,{label:`货币 + 价格`,children:(0,v.jsx)(T,{level:1,currency:`coupon`,price:294,originalPrice:527})}),(0,v.jsx)(B,{label:`宝石 + 价格`,children:(0,v.jsx)(T,{level:1,currency:`gem`,price:5})}),(0,v.jsx)(B,{label:`价格 + 划线原价`,children:(0,v.jsx)(T,{level:1,price:999,originalPrice:1232})}),(0,v.jsx)(B,{label:`图标 + 文本`,children:(0,v.jsx)(T,{level:1,icon:!0,children:`购买`})}),(0,v.jsx)(B,{label:`禁用`,children:(0,v.jsx)(T,{level:1,currency:`gem`,price:5,disabled:!0})})]}),(0,v.jsxs)(V,{title:`一级付费按钮 · 蓝色`,children:[(0,v.jsx)(B,{label:`货币 + 价格`,children:(0,v.jsx)(T,{level:1,color:`blue`,currency:`coupon`,price:294,originalPrice:527})}),(0,v.jsx)(B,{label:`图标 + 999`,children:(0,v.jsx)(T,{level:1,color:`blue`,icon:!0,price:999,originalPrice:1232})}),(0,v.jsx)(B,{label:`禁用`,children:(0,v.jsx)(T,{level:1,color:`blue`,currency:`gem`,price:5,disabled:!0})})]}),(0,v.jsxs)(V,{title:`二级付费按钮 180×46`,children:[(0,v.jsx)(B,{label:`黄色`,children:(0,v.jsx)(T,{level:2,currency:`coupon`,price:5})}),(0,v.jsx)(B,{label:`蓝色`,children:(0,v.jsx)(T,{level:2,color:`blue`,currency:`gem`,price:5})}),(0,v.jsx)(B,{label:`黄色 · 禁用`,children:(0,v.jsx)(T,{level:2,currency:`coupon`,price:5,disabled:!0})}),(0,v.jsx)(B,{label:`蓝色 · 禁用`,children:(0,v.jsx)(T,{level:2,color:`blue`,price:999,originalPrice:1232,disabled:!0})})]})]}),Et=()=>(0,v.jsxs)(`div`,{className:`demo g-root`,children:[(0,v.jsx)(B,{label:`大 92×78`,children:(0,v.jsx)(Dt,{})}),(0,v.jsx)(B,{label:`中 92×73`,children:(0,v.jsx)(Ot,{})}),(0,v.jsx)(B,{label:`小 30×30`,children:(0,v.jsx)(kt,{})})]});function Dt(){return(0,v.jsx)(At,{size:`large`})}function Ot(){return(0,v.jsx)(At,{size:`medium`})}function kt(){return(0,v.jsx)(At,{size:`small`})}function At({size:e}){return(0,v.jsx)(je,{size:e,icon:e===`small`?(0,v.jsx)(u,{size:18,strokeWidth:3}):(0,v.jsx)(o,{size:e===`large`?26:24}),label:e===`small`?void 0:`查看活动`})}var jt=()=>(0,v.jsxs)(`div`,{className:`demo g-root`,children:[(0,v.jsx)(B,{label:`常规状态`,children:(0,v.jsx)(E,{children:`好友`})}),(0,v.jsx)(B,{label:`常规 + 图标`,children:(0,v.jsx)(E,{icon:(0,v.jsx)(g,{size:20}),children:`好友`})}),(0,v.jsx)(B,{label:`有新内容状态`,children:(0,v.jsx)(E,{hasNewContent:!0,dot:!0,icon:(0,v.jsx)(g,{size:20}),children:`好友`})})]}),Mt=()=>(0,v.jsxs)(`div`,{className:`demo g-root`,children:[(0,v.jsx)(B,{label:`Status=Unseen · 占位`,placeholder:!0,children:(0,v.jsx)(Me,{label:`横向顶部按钮`,unseen:!0})}),(0,v.jsx)(B,{label:`State=Default · 占位`,placeholder:!0,children:(0,v.jsx)(Me,{label:`横向顶部按钮`})})]}),Nt=()=>(0,v.jsx)(It,{render:e=>(0,v.jsx)(Ne,{checked:e}),a:`未选中`,b:`选中`}),Pt=()=>(0,v.jsx)(It,{render:e=>(0,v.jsx)(Pe,{checked:e}),a:`未选中`,b:`选中`}),Ft=()=>(0,v.jsxs)(`div`,{className:`demo g-root`,children:[(0,v.jsx)(B,{label:`关闭`,children:(0,v.jsx)(Fe,{checked:!1})}),(0,v.jsx)(B,{label:`开启`,children:(0,v.jsx)(Fe,{checked:!0})}),(0,v.jsx)(B,{label:`可点击切换`,children:(0,v.jsx)(Fe,{defaultChecked:!0})})]});function It({render:e,a:t,b:n}){return(0,v.jsxs)(`div`,{className:`demo g-root`,children:[(0,v.jsx)(B,{label:t,children:e(!1)}),(0,v.jsx)(B,{label:n,children:e(!0)})]})}var Lt=()=>(0,v.jsxs)(`div`,{className:`demo demo--col`,children:[(0,v.jsx)(V,{title:`大 129×40 · 三个标签`,children:(0,v.jsx)(Ie,{size:`large`,options:[`全部`,`进行中`,`已结束`]})}),(0,v.jsx)(V,{title:`大 · 两个标签`,children:(0,v.jsx)(Ie,{size:`large`,options:[`规则`,`教程`]})}),(0,v.jsx)(V,{title:`小 88×32 · 三个标签`,children:(0,v.jsx)(Ie,{size:`small`,options:[`推荐`,`热度`,`最新`]})}),(0,v.jsx)(V,{title:`小 · 两个标签`,children:(0,v.jsx)(Ie,{size:`small`,options:[`好友`,`公会`],defaultValue:`公会`})})]}),Rt=()=>(0,v.jsxs)(`div`,{className:`demo demo--col`,children:[(0,v.jsx)(V,{title:`默认`,children:(0,v.jsx)(Le,{defaultValue:1,min:0,max:10})}),(0,v.jsx)(V,{title:`无法向下减`,children:(0,v.jsx)(Le,{value:0,min:0,max:10})}),(0,v.jsx)(V,{title:`无法向上加`,children:(0,v.jsx)(Le,{value:10,min:0,max:10})})]}),zt=()=>(0,v.jsxs)(`div`,{className:`demo demo--col`,children:[(0,v.jsxs)(V,{title:`小输入框（胶囊形，宽度自适应）`,children:[(0,v.jsx)(D,{size:`small`,placeholder:`请输入`}),(0,v.jsx)(D,{size:`small`,defaultValue:`已输入内容`})]}),(0,v.jsxs)(V,{title:`中输入框 632×58`,children:[(0,v.jsx)(D,{size:`medium`,placeholder:`请输入`}),(0,v.jsx)(D,{size:`medium`,defaultValue:`已输入内容`})]}),(0,v.jsxs)(V,{title:`大输入框（高度待确认）`,children:[(0,v.jsx)(D,{size:`large`,placeholder:`请输入`}),(0,v.jsx)(D,{size:`large`,defaultValue:`已输入内容`})]})]}),Bt=()=>(0,v.jsxs)(`div`,{className:`demo demo--col`,children:[(0,v.jsxs)(V,{title:`搜索框 · 小 42（无 / 有清空图标）`,children:[(0,v.jsx)(O,{size:`small`,placeholder:`搜索`}),(0,v.jsx)(O,{size:`small`,defaultValue:`好友昵称`})]}),(0,v.jsxs)(V,{title:`搜索框 · 大 58`,children:[(0,v.jsx)(O,{size:`large`,placeholder:`搜索`}),(0,v.jsx)(O,{size:`large`,defaultValue:`好友昵称`})]}),(0,v.jsxs)(V,{title:`带按钮搜索框 · 小`,children:[(0,v.jsx)(O,{size:`small`,withButton:!0,placeholder:`搜索`}),(0,v.jsx)(O,{size:`small`,withButton:!0,defaultValue:`好友昵称`})]}),(0,v.jsxs)(V,{title:`带按钮搜索框 · 大`,children:[(0,v.jsx)(O,{size:`large`,withButton:!0,placeholder:`输入好友昵称搜索`}),(0,v.jsx)(O,{size:`large`,withButton:!0,defaultValue:`好友昵称`})]})]}),Vt=()=>(0,v.jsxs)(`div`,{className:`demo g-root`,children:[(0,v.jsx)(B,{label:`Small 42×42`,children:(0,v.jsx)(Re,{size:`small`})}),(0,v.jsx)(B,{label:`Medium 58×58`,children:(0,v.jsx)(Re,{size:`medium`})})]}),Ht=()=>(0,v.jsxs)(`div`,{className:`demo g-root`,style:{alignItems:`flex-start`},children:[(0,v.jsx)(B,{label:`向下展开 · 默认`,children:(0,v.jsx)(ze,{options:[`全部`,`进行中`,`已结束`],direction:`down`,defaultValue:`全部`})}),(0,v.jsx)(B,{label:`向下展开 · 已展开`,children:(0,v.jsx)(ze,{options:[`全部`,`进行中`,`已结束`],direction:`down`,defaultValue:`全部`,defaultOpen:!0})}),(0,v.jsx)(B,{label:`禁用`,children:(0,v.jsx)(ze,{options:[`全部`,`进行中`,`已结束`],direction:`down`,defaultValue:`全部`,disabled:!0})}),(0,v.jsx)(B,{label:`向上展开 · 已展开`,children:(0,v.jsx)(ze,{options:[`全部`,`进行中`,`已结束`],direction:`up`,defaultValue:`全部`,defaultOpen:!0})})]}),Ut=()=>(0,v.jsxs)(`div`,{className:`demo demo--col`,children:[(0,v.jsx)(V,{title:`纯文本 · 大横向导航（高 74，文字 20）`,children:(0,v.jsx)(k,{items:[{key:`a`,label:`推荐`},{key:`b`,label:`全部`},{key:`c`,label:`限时`}]})}),(0,v.jsx)(V,{title:`纯文本 · 小横向导航`,children:(0,v.jsx)(k,{items:[{key:`a`,label:`皮肤`},{key:`b`,label:`语音`},{key:`c`,label:`动作`}],value:`b`})}),(0,v.jsx)(V,{title:`带大图标 96×61（图标为占位）`,children:(0,v.jsx)(k,{variant:`icon-lg`,items:[{key:`a`,label:`战绩`,icon:(0,v.jsx)(m,{size:30})},{key:`b`,label:`资产`,icon:(0,v.jsx)(ie,{size:30})}]})}),(0,v.jsx)(V,{title:`带小图标 44×47（图标为占位）`,children:(0,v.jsx)(k,{variant:`icon-sm`,items:[{key:`a`,label:(0,v.jsx)(t,{size:22})},{key:`b`,label:(0,v.jsx)(re,{size:22})},{key:`c`,label:(0,v.jsx)(h,{size:22})}],value:`a`})})]}),Wt=()=>(0,v.jsx)(`div`,{className:`demo demo--col`,children:(0,v.jsx)(V,{title:`图标 + 文本（图标为占位）`,children:(0,v.jsx)(Gt,{})})});function Gt(){return(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(Be,{value:`home`,items:[{key:`home`,label:`首页`,icon:(0,v.jsx)(f,{size:44})},{key:`hero`,label:`英雄`,icon:(0,v.jsx)(s,{size:44})},{key:`bag`,label:`背包`,icon:(0,v.jsx)(o,{size:44})}]}),(0,v.jsx)(Be,{value:``,items:[{key:`a`,label:`未选中项`,icon:(0,v.jsx)(ee,{size:44})}]})]})}var Kt=()=>(0,v.jsx)(`div`,{className:`demo g-root`,children:(0,v.jsx)(Ve,{value:`all`,items:[{key:`all`,label:`全部`,parent:!0},{key:`hero`,label:`英雄`,parent:!0,arrow:`up`},{key:`skin`,label:`皮肤`,child:!0},{key:`voice`,label:`语音`,child:!0},{key:`equip`,label:`装备`,parent:!0,arrow:`down`}]})}),qt=()=>(0,v.jsxs)(`div`,{className:`demo g-root`,children:[(0,v.jsx)(B,{label:`未选中`,children:(0,v.jsx)(He,{icon:(0,v.jsx)(s,{size:22})})}),(0,v.jsx)(B,{label:`已选中`,children:(0,v.jsx)(He,{icon:(0,v.jsx)(s,{size:22}),selected:!0})})]}),Jt=()=>(0,v.jsxs)(`div`,{className:`demo g-root`,children:[(0,v.jsx)(B,{label:`好友 · 已选中`,placeholder:!0,children:(0,v.jsx)(Ue,{label:`好友`,icon:(0,v.jsx)(g,{size:20}),selected:!0})}),(0,v.jsx)(B,{label:`榜单 · 未选中`,placeholder:!0,children:(0,v.jsx)(Ue,{label:`榜单`,icon:(0,v.jsx)(m,{size:20})})})]}),Yt=()=>(0,v.jsxs)(`div`,{className:`demo g-root`,children:[(0,v.jsx)(B,{label:`好友 · 已选中`,placeholder:!0,children:(0,v.jsx)(Xt,{})}),(0,v.jsx)(B,{label:`公会 · 未选中`,placeholder:!0,children:(0,v.jsx)(Xt,{selected:!1})})]});function Xt({selected:e=!0}){return(0,v.jsx)(We,{label:`分类`,icon:e?(0,v.jsx)(g,{size:20}):(0,v.jsx)(l,{size:20}),selected:e})}var Zt=()=>(0,v.jsxs)(`div`,{className:`demo g-root`,children:[(0,v.jsx)(B,{label:`全部分路 · 未选中`,placeholder:!0,children:(0,v.jsx)(Ge,{label:`全部分路`,icon:(0,v.jsx)(ne,{size:14})})}),(0,v.jsx)(B,{label:`下游 · 已选中`,placeholder:!0,children:(0,v.jsx)(Ge,{label:`下游`,icon:(0,v.jsx)(ae,{size:14}),selected:!0})})]}),Qt=()=>(0,v.jsxs)(`div`,{className:`demo g-root`,children:[(0,v.jsx)(B,{label:`图标1 · 未选中`,placeholder:!0,children:(0,v.jsx)(Ke,{label:`图标1`,icon:(0,v.jsx)(f,{size:34})})}),(0,v.jsx)(B,{label:`图标2 · 选中`,placeholder:!0,children:(0,v.jsx)(Ke,{label:`图标2`,icon:(0,v.jsx)(s,{size:34}),selected:!0})})]}),$t=()=>(0,v.jsxs)(`div`,{className:`demo g-root`,children:[(0,v.jsx)(B,{label:`默认`,children:(0,v.jsx)(A,{icon:(0,v.jsx)(s,{size:26}),label:`Peak`})}),(0,v.jsx)(B,{label:`选中`,children:(0,v.jsx)(A,{icon:(0,v.jsx)(s,{size:26}),label:`Peak`,state:`selected`})}),(0,v.jsx)(B,{label:`禁用`,children:(0,v.jsx)(A,{icon:(0,v.jsx)(s,{size:26}),label:`Peak`,state:`disabled`})})]}),en=()=>(0,v.jsxs)(`div`,{className:`demo demo--col`,children:[(0,v.jsx)(V,{title:`返回不带按钮`,children:(0,v.jsx)(qe,{title:`活动中心`})}),(0,v.jsx)(V,{title:`返回带按钮`,children:(0,v.jsx)(qe,{title:`活动中心`,withButton:!0,actions:(0,v.jsx)(Me,{label:`规则`})})})]}),tn=()=>(0,v.jsxs)(`div`,{className:`demo g-root`,children:[(0,v.jsx)(B,{label:`向上收起 · 发光`,children:(0,v.jsx)(j,{direction:`up`,glow:!0})}),(0,v.jsx)(B,{label:`向上收起 · 不发光`,children:(0,v.jsx)(j,{direction:`up`})}),(0,v.jsx)(B,{label:`向下展开 · 不发光`,children:(0,v.jsx)(j,{direction:`down`})})]}),nn=()=>(0,v.jsxs)(`div`,{className:`demo g-root`,children:[(0,v.jsx)(B,{label:`侧屏浮窗展开 23×43`,children:(0,v.jsx)(M,{type:`side`,direction:`left`})}),(0,v.jsx)(B,{label:`教学切换 30×63 · 左`,children:(0,v.jsx)(M,{type:`tutorial`,direction:`left`})}),(0,v.jsx)(B,{label:`教学切换 30×63 · 右`,children:(0,v.jsx)(M,{type:`tutorial`,direction:`right`})})]}),rn=()=>(0,v.jsx)(`div`,{className:`demo g-root`,children:(0,v.jsx)(B,{label:`4 页 · 当前第 2 页`,placeholder:!0,children:(0,v.jsx)(Je,{count:4,current:1})})}),an=()=>(0,v.jsxs)(`div`,{className:`demo g-root`,children:[(0,v.jsx)(B,{label:`点券 · 有加号`,children:(0,v.jsx)(b,{type:`coupon`,value:`9999`,withPlus:!0})}),(0,v.jsx)(B,{label:`金币 · 有加号`,children:(0,v.jsx)(b,{type:`gold`,value:1234,withPlus:!0})}),(0,v.jsx)(B,{label:`宝石 · 有加号 + 黄点`,children:(0,v.jsx)(b,{type:`gem`,value:`88`,withPlus:!0,dot:!0})})]}),on=()=>(0,v.jsxs)(`div`,{className:`demo g-root`,children:[(0,v.jsx)(B,{label:`宝石`,placeholder:!0,children:(0,v.jsx)(y,{type:`gem`,size:32})}),(0,v.jsx)(B,{label:`金币`,placeholder:!0,children:(0,v.jsx)(y,{type:`gold`,size:32})}),(0,v.jsx)(B,{label:`点券`,placeholder:!0,children:(0,v.jsx)(y,{type:`coupon`,size:32})}),(0,v.jsx)(B,{label:`token1`,placeholder:!0,children:(0,v.jsx)(y,{type:`token`,size:32})}),(0,v.jsx)(B,{label:`奥义`,placeholder:!0,children:(0,v.jsx)(y,{type:`aoyi`,size:32})})]}),sn=()=>(0,v.jsxs)(`div`,{className:`demo g-root`,children:[(0,v.jsx)(B,{label:`价格有折扣`,placeholder:!0,children:(0,v.jsx)(Ce,{value:294,original:527,currency:`coupon`})}),(0,v.jsx)(B,{label:`价格`,children:(0,v.jsx)(Ce,{value:527,currency:`coupon`})})]}),cn=()=>(0,v.jsxs)(`div`,{className:`demo g-root`,children:[(0,v.jsx)(B,{label:`新`,placeholder:!0,children:(0,v.jsx)(we,{type:`new`})}),(0,v.jsx)(B,{label:`热卖`,placeholder:!0,children:(0,v.jsx)(we,{type:`hot`})}),(0,v.jsx)(B,{label:`折扣`,placeholder:!0,children:(0,v.jsx)(we,{type:`discount`,text:`-50%`})}),(0,v.jsx)(B,{label:`倒计时`,placeholder:!0,children:(0,v.jsx)(we,{type:`countdown`,text:`02:30:00`})})]}),ln=()=>(0,v.jsx)(`div`,{className:`demo g-root`,children:(0,v.jsx)(B,{label:`热卖 + 倒计时`,children:(0,v.jsx)(Te,{label:`热卖`,countdown:`02:30:00`})})}),un=()=>(0,v.jsxs)(`div`,{className:`demo g-root`,children:[(0,v.jsx)(B,{label:`天数`,placeholder:!0,children:(0,v.jsx)(Ee,{days:3})}),(0,v.jsx)(B,{label:`倒计时`,placeholder:!0,children:(0,v.jsx)(Ee,{children:`23:59:59`})})]}),dn=()=>(0,v.jsxs)(`div`,{className:`demo g-root`,children:[(0,v.jsx)(B,{label:`系统小黄点 36`,children:(0,v.jsx)(H,{type:`system`})}),(0,v.jsx)(B,{label:`活动侧小黄点 34`,children:(0,v.jsx)(H,{type:`activity`})}),(0,v.jsx)(B,{label:`宝箱黄点 40`,placeholder:!0,children:(0,v.jsx)(H,{type:`chest`})}),(0,v.jsx)(B,{label:`灯泡黄点 40`,placeholder:!0,children:(0,v.jsx)(H,{type:`bulb`})}),(0,v.jsx)(B,{label:`NEW 黄点 44×20`,placeholder:!0,children:(0,v.jsx)(H,{type:`new`})}),(0,v.jsx)(B,{label:`数字黄点 48`,children:(0,v.jsx)(H,{type:`number`})})]});function H({type:e}){return(0,v.jsx)(De,{type:e,count:e===`number`?2:void 0})}var fn=()=>(0,v.jsxs)(`div`,{className:`demo g-root`,children:[(0,v.jsx)(B,{label:`大 110 · 紫`,children:(0,v.jsx)(S,{quality:`purple`,count:999,art:(0,v.jsx)(ne,{size:44})})}),(0,v.jsx)(B,{label:`大 · 蓝`,children:(0,v.jsx)(S,{quality:`blue`,count:1,art:(0,v.jsx)(l,{size:44})})}),(0,v.jsx)(B,{label:`小 81 · 带名称`,children:(0,v.jsx)(S,{size:`small`,quality:`green`,count:5,name:`道具名称`,art:(0,v.jsx)(ae,{size:32})})}),(0,v.jsx)(B,{label:`小 · 不可领取`,children:(0,v.jsx)(S,{size:`small`,quality:`red`,name:`不可领取`,locked:!0,art:(0,v.jsx)(le,{size:32})})})]}),pn=()=>(0,v.jsxs)(`div`,{className:`demo g-root`,style:{alignItems:`flex-start`},children:[(0,v.jsx)(B,{label:`紫色（Figma 唯一变体）`,children:(0,v.jsx)(`span`,{style:{width:110,display:`block`},children:(0,v.jsx)(x,{quality:`purple`})})}),(0,v.jsx)(B,{label:`白（推断）`,children:(0,v.jsx)(`span`,{style:{width:110,display:`block`},children:(0,v.jsx)(x,{quality:`white`})})}),(0,v.jsx)(B,{label:`绿（推断）`,children:(0,v.jsx)(`span`,{style:{width:110,display:`block`},children:(0,v.jsx)(x,{quality:`green`})})}),(0,v.jsx)(B,{label:`蓝（推断）`,children:(0,v.jsx)(`span`,{style:{width:110,display:`block`},children:(0,v.jsx)(x,{quality:`blue`})})}),(0,v.jsx)(B,{label:`红（推断）`,children:(0,v.jsx)(`span`,{style:{width:110,display:`block`},children:(0,v.jsx)(x,{quality:`red`})})})]}),mn=()=>(0,v.jsx)(`div`,{className:`demo g-root`,children:(0,v.jsx)(B,{label:`造型卡面 170×260 · 待补充素材`,placeholder:!0,children:(0,v.jsx)(ft,{})})}),hn=()=>(0,v.jsxs)(`div`,{className:`demo g-root`,children:[(0,v.jsx)(B,{label:`神话 142×79`,placeholder:!0,children:(0,v.jsx)(pt,{type:`myth`})}),(0,v.jsx)(B,{label:`稀世 77×43`,placeholder:!0,children:(0,v.jsx)(pt,{type:`rare`})})]}),gn=()=>(0,v.jsxs)(`div`,{className:`demo g-root`,children:[(0,v.jsx)(B,{label:`未下载`,children:(0,v.jsx)(Oe,{state:`not-downloaded`,text:`12.5M`})}),(0,v.jsx)(B,{label:`下载中`,children:(0,v.jsx)(Oe,{state:`downloading`,percent:62,text:`资源优先下载中`})})]}),_n=()=>(0,v.jsx)(`div`,{className:`demo g-root`,children:(0,v.jsx)(B,{label:`英文`,children:(0,v.jsx)(vn,{})})});function vn(){return(0,v.jsx)(ke,{children:`Resource pack download in progress`})}var yn=()=>(0,v.jsxs)(`div`,{className:`demo g-root`,children:[(0,v.jsx)(B,{label:`默认`,children:(0,v.jsx)(Ae,{children:(0,v.jsx)(u,{size:18})})}),(0,v.jsx)(B,{label:`Quality 紫`,children:(0,v.jsx)(Ae,{quality:`purple`,children:(0,v.jsx)(ne,{size:18})})}),(0,v.jsx)(B,{label:`Quality 蓝`,children:(0,v.jsx)(Ae,{quality:`blue`,children:(0,v.jsx)(l,{size:18})})}),(0,v.jsx)(B,{label:`Content=Head`,children:(0,v.jsx)(Ae,{children:(0,v.jsx)(g,{size:18})})})]}),U=e=>()=>(0,v.jsx)(`div`,{className:`demo g-root`,children:e}),bn=U((0,v.jsx)(B,{label:`96×96 · 待补充素材`,placeholder:!0,children:(0,v.jsx)(mt,{})})),xn=U((0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(B,{label:`灰色 96`,placeholder:!0,children:(0,v.jsx)(ht,{variant:`gray`})}),(0,v.jsx)(B,{label:`Frame 629 · 83`,placeholder:!0,children:(0,v.jsx)(ht,{variant:`frame-629`})}),(0,v.jsx)(B,{label:`Frame 547 · 97`,placeholder:!0,children:(0,v.jsx)(ht,{variant:`frame-547`})}),(0,v.jsx)(B,{label:`Frame 557 · 97`,placeholder:!0,children:(0,v.jsx)(ht,{variant:`frame-557`})})]})),Sn=U((0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(B,{label:`在线`,placeholder:!0,children:(0,v.jsx)(gt,{online:!0})}),(0,v.jsx)(B,{label:`变灰`,placeholder:!0,children:(0,v.jsx)(gt,{online:!1})})]})),Cn=U((0,v.jsx)(B,{label:`9 个尺寸 305×462 ~ 357×485 · 待补充素材`,placeholder:!0,children:(0,v.jsx)(_t,{})})),wn=U((0,v.jsx)(`div`,{className:`demo-row`,children:Array.from({length:5},(e,t)=>(0,v.jsx)(B,{label:`技能 ${t+1}`,placeholder:!0,children:(0,v.jsx)(vt,{art:(0,v.jsx)(ae,{size:30})})},t))})),Tn=U((0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(B,{label:`位置为空 110×151`,placeholder:!0,children:(0,v.jsx)(yt,{role:`empty`})}),(0,v.jsx)(B,{label:`房主 110×151`,placeholder:!0,children:(0,v.jsx)(yt,{role:`owner`})}),(0,v.jsx)(B,{label:`队员 160×177`,placeholder:!0,children:(0,v.jsx)(yt,{role:`member`})})]})),En=U((0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(B,{label:`配对中`,placeholder:!0,children:(0,v.jsx)(bt,{state:`matching`})}),(0,v.jsx)(B,{label:`离线`,placeholder:!0,children:(0,v.jsx)(bt,{state:`offline`})}),(0,v.jsx)(B,{label:`在线 · 败方 MVP 235×75`,placeholder:!0,children:(0,v.jsx)(bt,{state:`lose`})}),(0,v.jsx)(B,{label:`在线 · 胜方 MVP 241×73`,placeholder:!0,children:(0,v.jsx)(bt,{state:`win`})})]})),Dn=()=>(0,v.jsxs)(`div`,{className:`demo demo--col`,children:[(0,v.jsx)(V,{title:`一行 102`,children:(0,v.jsx)(R,{children:(0,v.jsx)(N,{children:`资源优先下载中，下载成功后方可查看`})})}),(0,v.jsx)(V,{title:`两行 135`,children:(0,v.jsx)(R,{children:(0,v.jsx)(N,{style:{width:1137},children:`你的网络不太顺畅，请检查网络后重试。若问题持续出现，可前往「设置 › 网络」切换节点后再试。`})})}),(0,v.jsx)(V,{title:`三行 165`,children:(0,v.jsx)(R,{children:(0,v.jsx)(N,{style:{width:1137},children:`活动奖励将在 24 小时内陆续发放到你的邮箱，请注意查收。若未收到，请尝试重新登录或联系客服。感谢你的理解与支持，祝你游戏愉快！活动期间获得的道具均为绑定状态，无法交易或赠与他人，请在有效期内使用。`})})})]}),On=()=>(0,v.jsxs)(`div`,{className:`demo g-root`,children:[(0,v.jsx)(B,{label:`Tip`,children:(0,v.jsx)(Ye,{children:`好友申请已发送`})}),(0,v.jsx)(B,{label:`长文本`,children:(0,v.jsx)(Ye,{children:`该道具只能在活动期间内使用，过期后将自动回收`})})]}),kn=()=>(0,v.jsxs)(`div`,{className:`demo g-root`,children:[(0,v.jsx)(B,{label:`没有文本`,children:(0,v.jsx)(Xe,{})}),(0,v.jsx)(B,{label:`有文本`,children:(0,v.jsx)(Xe,{text:`加载中`})})]}),An=()=>(0,v.jsxs)(`div`,{className:`demo g-root`,children:[(0,v.jsx)(B,{label:`有文本`,children:(0,v.jsx)(Ze,{text:`暂无数据`})}),(0,v.jsx)(B,{label:`无文本`,children:(0,v.jsx)(Ze,{})})]}),jn=()=>(0,v.jsxs)(`div`,{className:`demo g-root`,style:{background:`var(--g-bg-screen)`,padding:16,borderRadius:8},children:[(0,v.jsx)(B,{label:`小 21×21`,children:(0,v.jsx)(P,{size:`small`})}),(0,v.jsx)(B,{label:`大 47×47`,children:(0,v.jsx)(P,{size:`large`})})]}),Mn=()=>(0,v.jsx)(`div`,{className:`demo demo--col`,children:(0,v.jsxs)(V,{title:`S 786×403 / M 786×518 / L 1154×630`,children:[(0,v.jsx)(R,{children:(0,v.jsxs)(`div`,{className:`demo-row g-root`,children:[(0,v.jsx)(L,{size:`s`,title:`三级弹窗 S`,footer:(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(C,{level:2,children:`取消`}),(0,v.jsx)(C,{level:2,color:`yellow`,children:`确定`})]}),children:`弹窗正文内容`}),(0,v.jsx)(L,{size:`m`,title:`二级弹窗 M`,footer:(0,v.jsx)(C,{level:1,color:`yellow`,children:`确定`}),children:`弹窗正文内容`})]})}),(0,v.jsx)(R,{children:(0,v.jsx)(L,{size:`l`,title:`一级弹窗 L`,children:`弹窗正文内容`})})]})}),Nn=()=>(0,v.jsx)(`div`,{className:`demo demo--col`,children:(0,v.jsx)(R,{children:(0,v.jsxs)(`div`,{className:`demo-row g-root`,children:[(0,v.jsx)($e,{variant:`two-buttons`,title:`两个按钮 · 右上角有关闭`,children:`确认要领取该奖励吗？`}),(0,v.jsx)($e,{variant:`single-with-check`,title:`单个按钮有勾选`,children:`首次进入将播放新手教学`}),(0,v.jsx)($e,{variant:`type-5`,title:`弹窗常用类型 5（待说明）`,children:`内容待补充`})]})})}),Pn=()=>(0,v.jsx)(`div`,{className:`demo demo--col`,children:(0,v.jsx)(R,{children:(0,v.jsxs)(`div`,{className:`demo-row g-root`,children:[(0,v.jsx)(et,{variant:`single`,title:`单个按钮`,children:`购买成功`}),(0,v.jsx)(et,{variant:`two-buttons`,title:`两个按钮`,children:`确认要分解该道具吗？`}),(0,v.jsx)(et,{variant:`purchase`,title:`购买道具（布局待补充）`,children:`道具 + 价格`}),(0,v.jsx)(et,{variant:`rules`,title:`规则弹窗`,children:`规则正文`})]})})}),Fn=()=>(0,v.jsxs)(`div`,{className:`demo demo--col`,children:[(0,v.jsx)(R,{children:(0,v.jsx)(tt,{layout:`sidebar`,title:`活动`,sidebar:[{key:`a`,label:`全部`},{key:`b`,label:`进行中`},{key:`c`,label:`已结束`}],children:`内容区`})}),(0,v.jsx)(R,{children:(0,v.jsx)(tt,{layout:`tabs`,title:`商城`,tabs:[{key:`a`,label:`推荐`},{key:`b`,label:`皮肤`},{key:`c`,label:`英雄`}],children:`内容区`})})]}),In=()=>(0,v.jsx)(`div`,{className:`demo demo--col`,children:(0,v.jsx)(R,{children:(0,v.jsxs)(nt,{tabs:[`规则`,`教程`],active:`规则`,children:[(0,v.jsx)(`p`,{children:`1. 活动期间完成指定任务即可获得奖励。`}),(0,v.jsx)(`p`,{children:`2. 奖励将在 24 小时内发放至邮箱。`}),(0,v.jsx)(`p`,{children:`3. 活动道具均为绑定，不可交易。`}),(0,v.jsx)(`p`,{children:`4. 本活动最终解释权归运营团队所有。`})]})})}),Ln=()=>(0,v.jsx)(`div`,{className:`demo demo--col`,children:(0,v.jsx)(R,{children:(0,v.jsx)(rt,{title:`通屏弹窗（占位）`})})}),Rn=()=>(0,v.jsx)(`div`,{className:`demo demo--col`,children:(0,v.jsx)(R,{children:(0,v.jsx)(it,{section:`rules`,children:`（内部结构待补充）`})})}),zn=()=>(0,v.jsx)(`div`,{className:`demo demo--col`,children:(0,v.jsx)(R,{children:(0,v.jsxs)(F,{children:[(0,v.jsx)(I,{}),(0,v.jsx)(`div`,{style:{position:`absolute`,left:112,top:32},children:(0,v.jsx)(at,{page:0,total:3,children:`教学插图区（待补充）`})})]})})}),Bn=()=>(0,v.jsx)(`div`,{className:`demo demo--col`,children:(0,v.jsx)(R,{children:(0,v.jsx)(ot,{variant:`system`})})}),Vn=()=>(0,v.jsx)(`div`,{className:`demo demo--col`,children:(0,v.jsx)(V,{title:`单人 / 双人左 / 双人右`,children:(0,v.jsx)(R,{children:(0,v.jsxs)(`div`,{className:`demo-row g-root`,children:[(0,v.jsx)(st,{layout:`single`,speaker:`旁白`,text:`风暴正在逼近，召唤师，请做好准备。`}),(0,v.jsx)(st,{layout:`double-left`,speaker:`角色 A`,text:`这一战，我们不能退。`,figure:`立绘 A`}),(0,v.jsx)(st,{layout:`double-right`,speaker:`角色 B`,text:`那就一起上吧。`,figure:`立绘 B`})]})})})}),Hn=()=>(0,v.jsxs)(`div`,{className:`demo g-root`,style:{alignItems:`flex-start`,padding:20},children:[(0,v.jsx)(B,{label:`单人 / 双人左`,children:(0,v.jsx)(ct,{speaker:`角色名`,side:`left`,children:`这里是对话正文，最多显示三行，超出请翻页。`})}),(0,v.jsx)(B,{label:`双人右`,children:(0,v.jsx)(ct,{speaker:`角色名`,side:`right`,children:`这里是对话正文，最多显示三行，超出请翻页。`})})]}),Un=()=>(0,v.jsx)(`div`,{className:`demo demo--col`,children:(0,v.jsx)(V,{title:`一个按钮 / 点击空白处继续 × 1 个 / 10 个奖励`,children:(0,v.jsx)(R,{children:(0,v.jsxs)(`div`,{className:`demo-row g-root`,children:[(0,v.jsx)(lt,{count:1}),(0,v.jsx)(lt,{count:10,continueOnClick:!0})]})})})}),Wn=U((0,v.jsx)(B,{label:`英雄 3 等 · 待补充素材`,placeholder:!0,children:(0,v.jsx)(ut,{name:`英雄`})})),Gn=()=>(0,v.jsxs)(`div`,{className:`demo g-root`,children:[(0,v.jsx)(B,{label:`设置`,children:(0,v.jsx)(dt,{icon:(0,v.jsx)(h,{size:24}),label:`设置`})}),(0,v.jsx)(B,{label:`设置 + 黄点`,children:(0,v.jsx)(dt,{icon:(0,v.jsx)(h,{size:24}),label:`设置`,showDot:!0})})]}),Kn=()=>(0,v.jsx)(`div`,{className:`demo demo--col`,children:(0,v.jsx)(R,{children:(0,v.jsxs)(F,{children:[(0,v.jsxs)(`div`,{className:`g-root`,style:{position:`absolute`,left:40,top:30,color:`#fff`},children:[(0,v.jsx)(`h3`,{style:{margin:0},children:`遮罩下层内容`}),(0,v.jsx)(C,{level:2,children:`按钮`})]}),(0,v.jsx)(I,{}),(0,v.jsx)(`div`,{style:{position:`absolute`,left:247,top:101},children:(0,v.jsx)(L,{size:`s`,title:`遮罩上层`,footer:(0,v.jsx)(C,{level:2,color:`yellow`,children:`确定`}),children:`遮罩 #1C1A42 → #322F61`})})]})})}),qn=()=>(0,v.jsxs)(`div`,{className:`demo demo--col`,children:[(0,v.jsx)(V,{title:`窄屏 1280×720（S 级弹窗位置 247,101）`,children:(0,v.jsx)(R,{children:(0,v.jsxs)(F,{children:[(0,v.jsx)(Jn,{}),(0,v.jsx)(`div`,{style:{position:`absolute`,left:247,top:101,opacity:.9},children:(0,v.jsx)(L,{size:`s`,title:`S`,footer:null,children:`786×403`})})]})})}),(0,v.jsx)(V,{title:`宽屏 1560×720（左右各扩展 140）`,children:(0,v.jsx)(R,{children:(0,v.jsxs)(F,{width:1560,height:720,children:[(0,v.jsx)(Jn,{}),(0,v.jsx)(`div`,{style:{position:`absolute`,left:387,top:101,opacity:.9},children:(0,v.jsx)(L,{size:`s`,title:`S`,footer:null,children:`786×403`})})]})})})]});function Jn(){return(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(`div`,{style:{position:`absolute`,inset:`0 140px`,borderLeft:`1px dashed #4b62e1`,borderRight:`1px dashed #4b62e1`}}),(0,v.jsx)(`span`,{style:{position:`absolute`,right:148,top:8,color:`#6f79a8`,fontSize:12},children:`+140`}),(0,v.jsx)(`span`,{style:{position:`absolute`,left:148,top:8,color:`#6f79a8`,fontSize:12},children:`+140`})]})}var Yn={button:Ct,"confirm-cancel":wt,"pay-button":Tt,"icon-button":Et,"h-button":jt,"top-horizontal-button":Mt,checkbox:Nt,radio:Pt,switch:Ft,segmented:Lt,stepper:Rt,input:zt,"search-input":Bt,"search-button":Vt,select:Ht,tabs:Ut,"nav-primary":Wt,"nav-secondary":Kt,"special-nav":qt,"mini-nav":Jt,"top-category":Yt,lane:Zt,"nav-icon":Qt,"bottom-nav":$t,"back-title":en,collapse:tn,arrow:nn,"page-indicator":rn,"currency-bar":an,"currency-icon":on,price:sn,"mall-tag":cn,"corner-tag":ln,"countdown-tag":un,"yellow-dot":dn,"item-icon":fn,"quality-bar":pn,card:mn,"skin-nameplate":hn,"download-progress":gn,caption:_n,"item-frame":yn,avatar:bn,"avatar-frame":xn,"avatar-status":Sn,"rank-frame":Cn,"summon-skill":wn,"team-avatar":Tn,"team-info":En,toast:Dn,tip:On,loading:kn,empty:An,close:jn,dialog:Mn,"dialog-s":Nn,"dialog-m":Pn,"dialog-l":Fn,"rules-dialog":In,"full-dialog":Ln,"activity-dialog":Rn,"tutorial-dialog":zn,share:Bn,"story-overlay":Vn,"story-bubble":Hn,reward:Un,"reward-item":Wn,"title-button":Gn,mask:Kn,"screen-layout":qn,"base-layout":U((0,v.jsx)(R,{children:(0,v.jsx)(xt,{})})),baseplate:U((0,v.jsx)(R,{children:(0,v.jsx)(St,{})}))},Xn={modules:[{id:`getting-started`,title:`快速开始`,subtitle:`了解规范，以及如何让 AI 直接读取并生成原型`},{id:`foundations`,title:`基础规范 Foundations`,subtitle:`颜色 / 字体 / 圆角 / 间距 / 效果 / 屏幕布局`},{id:`controls`,title:`基础控件 Controls`,subtitle:`按钮与选择类控件`},{id:`input`,title:`输入与选择 Input`,subtitle:`输入框 / 搜索 / 下拉选择`},{id:`navigation`,title:`导航 Navigation`,subtitle:`页签 / 全屏导航 / 返回 / 图标`},{id:`display`,title:`数据展示 Data Display`,subtitle:`货币 / 价格 / 标签 / 道具 / 红点`},{id:`identity`,title:`玩家与身份 Identity`,subtitle:`头像 / 头像框 / 段位 / 召唤师技能 / 组队房间`},{id:`feedback`,title:`反馈 Feedback`,subtitle:`Toast / 提示 / 加载 / 空状态 / 关闭`},{id:`overlays`,title:`弹窗与浮层 Overlays`,subtitle:`通用弹窗 / 规则弹窗 / 剧情对话 / 获得奖励 / 遮罩 / 分享`},{id:`templates`,title:`模板与布局 Templates`,subtitle:`界面布局 / 基础底板`}],statusLabel:{done:`已还原`,partial:`部分还原`,placeholder:`待补充`},items:[{id:`button`,name:`按钮`,enName:`Button`,module:`controls`,status:`partial`,summary:`五级按钮：一级 54px 圆角大按钮、二级 46px 三段式立体按钮、三级 40px 胶囊按钮、四级 36px 描边按钮、五级 32px 文字按钮。颜色分蓝色 / 黄色，状态含默认、置灰、高亮、进行中、使用中。`,figmaSetIds:[`1:179`],figmaNodeId:`1-179`,figmaUrl:`https://www.figma.com/design/oPQq3Y9yvnggsbfOHPGpur/%E4%BA%A4%E4%BA%92%E7%BB%84%E4%BB%B6?node-id=1-179`,size:{w:240,h:54},variants:[{id:`1:192`,name:`按钮类型=五级按钮, 颜色=蓝色, 按钮状态=默认状态`},{id:`1:197`,name:`按钮类型=四级按钮, 颜色=蓝色, 按钮状态=默认状态`},{id:`1:202`,name:`按钮类型=四级按钮, 颜色=黄色, 按钮状态=默认状态`},{id:`1:207`,name:`按钮类型=四级按钮, 颜色=蓝色, 按钮状态=置灰状态`},{id:`1:247`,name:`按钮类型=四级按钮, 颜色=黄色, 按钮状态=置灰状态`},{id:`1:180`,name:`按钮类型=三级按钮, 颜色=蓝色, 按钮状态=默认状态`},{id:`1:182`,name:`按钮类型=三级按钮, 颜色=黄色, 按钮状态=默认状态`},{id:`1:184`,name:`按钮类型=三级按钮, 颜色=蓝色, 按钮状态=置灰状态`},{id:`1:186`,name:`按钮类型=三级按钮, 颜色=特殊, 按钮状态=进行中`},{id:`1:188`,name:`按钮类型=三级按钮, 颜色=特殊, 按钮状态=使用中`},{id:`1:190`,name:`按钮类型=三级按钮, 颜色=黄色, 按钮状态=置灰状态`},{id:`1:212`,name:`按钮类型=二级按钮, 颜色=黄色, 按钮状态=置灰状态`},{id:`1:217`,name:`按钮类型=二级按钮, 颜色=蓝色, 按钮状态=默认状态`},{id:`1:222`,name:`按钮类型=二级按钮, 颜色=黄色, 按钮状态=高亮状态`},{id:`1:227`,name:`按钮类型=一级按钮, 颜色=蓝色, 按钮状态=置灰状态`},{id:`1:237`,name:`按钮类型=一级按钮, 颜色=蓝色, 按钮状态=默认状态`},{id:`1:242`,name:`按钮类型=一级按钮, 颜色=黄色, 按钮状态=默认状态`},{id:`1:252`,name:`按钮类型=二级按钮, 颜色=蓝色, 按钮状态=置灰状态`},{id:`1:232`,name:`按钮类型=一级按钮, 颜色=黄色, 按钮状态=置灰状态`}],variantProps:{按钮类型:[`五级按钮`,`四级按钮`,`三级按钮`,`二级按钮`,`一级按钮`],颜色:[`蓝色`,`黄色`,`特殊`],按钮状态:[`默认状态`,`置灰状态`,`进行中`,`使用中`,`高亮状态`]},import:`import { GameButton } from "@/components/game-ui";`,usage:`<GameButton level={1} color="blue">确定</GameButton>
<GameButton level={3} color="yellow">确定</GameButton>
<GameButton level={2} color="blue" disabled>确定</GameButton>`,component:`GameButton`,source:`src/components/game-ui/buttons.tsx`,cssClass:`.g-btn`,tokens:[`--g-btn-blue`,`--g-gold`,`--g-text-primary`,`--g-radius-pill`,`--g-font-button-1`],todo:[`一、二级按钮切图的高光与倒角仅用渐变近似；如需完全一致请提供切图或九宫格参数`,`四级 / 五级按钮的底图颜色未能采样，当前为半透明蓝底推断`,`Figma 未定义 Hover / Pressed 态，代码里补了默认反馈，需要你确认是否保留`]},{id:`confirm-cancel`,name:`确认取消`,enName:`ConfirmCancel`,module:`controls`,status:`partial`,summary:`胶囊形图标按钮 112×36，默认态 #4D67F3，置灰态 #838591。用于弹窗底部的确认 / 取消快捷操作。`,figmaSetIds:[`1:45`],figmaNodeId:`1-45`,figmaUrl:`https://www.figma.com/design/oPQq3Y9yvnggsbfOHPGpur/%E4%BA%A4%E4%BA%92%E7%BB%84%E4%BB%B6?node-id=1-45`,size:{w:112,h:36},variants:[{id:`1:46`,name:`确认和取消=确认, 默认和置灰状态=默认状态`},{id:`1:49`,name:`确认和取消=取消, 默认和置灰状态=默认状态`},{id:`1:52`,name:`确认和取消=确认, 默认和置灰状态=置灰状态`},{id:`1:55`,name:`确认和取消=取消, 默认和置灰状态=置灰状态`}],variantProps:{确认和取消:[`确认`,`取消`],默认和置灰状态:[`默认状态`,`置灰状态`]},import:`import { ConfirmCancel } from "@/components/game-ui";`,usage:`<ConfirmCancel type="confirm" />
<ConfirmCancel type="cancel" disabled />`,component:`ConfirmCancel`,source:`src/components/game-ui/buttons.tsx`,cssClass:`.g-confirm`,tokens:[`--g-primary-450`,`--g-disabled-pill`],todo:[`「Icon 操作图标」内部图形未被导出，当前按 确认=对勾 / 取消=叉号 推断`]},{id:`pay-button`,name:`付费按钮`,enName:`PayButton`,module:`controls`,status:`partial`,summary:`付费按钮：一级 240×54、二级 180×46，胶囊形。颜色分黄色（主推）与蓝色，内容支持「货币图标 + 价格」「图标 + 文本」「折扣价 + 划线原价」，含禁用态，共 40 个变体。`,figmaSetIds:[`1:4367`],figmaNodeId:`1-4367`,figmaUrl:`https://www.figma.com/design/oPQq3Y9yvnggsbfOHPGpur/%E4%BA%A4%E4%BA%92%E7%BB%84%E4%BB%B6?node-id=1-4367`,size:{w:240,h:54},variants:[{id:`1:4368`,name:`按钮等级和颜色=一级按钮黄色, 禁用和默认=禁用, 具体样式=抽1次5个宝石或者294点券，打折少233`},{id:`1:4380`,name:`按钮等级和颜色=一级按钮黄色, 禁用和默认=禁用, 具体样式=抽1次5点券`},{id:`1:4387`,name:`按钮等级和颜色=一级按钮黄色, 禁用和默认=禁用, 具体样式=图标+999，打折少233`},{id:`1:4396`,name:`按钮等级和颜色=一级按钮黄色, 禁用和默认=禁用, 具体样式=999，打折少233`},{id:`1:4402`,name:`按钮等级和颜色=一级按钮黄色, 禁用和默认=禁用, 具体样式=图标+文本`},{id:`1:4408`,name:`按钮等级和颜色=一级按钮黄色, 禁用和默认=默认, 具体样式=抽1次5个宝石或者294点券，打折少233`},{id:`1:4420`,name:`按钮等级和颜色=一级按钮黄色, 禁用和默认=默认, 具体样式=抽1次5点券`},{id:`1:4427`,name:`按钮等级和颜色=一级按钮黄色, 禁用和默认=默认, 具体样式=图标+999，打折少233`},{id:`1:4436`,name:`按钮等级和颜色=一级按钮黄色, 禁用和默认=默认, 具体样式=999，打折少233`},{id:`1:4442`,name:`按钮等级和颜色=一级按钮黄色, 禁用和默认=默认, 具体样式=图标+文本`},{id:`1:4448`,name:`按钮等级和颜色=二级按钮黄色, 禁用和默认=默认, 具体样式=抽1次5个宝石或者294点券，打折少233`},{id:`1:4462`,name:`按钮等级和颜色=二级按钮黄色, 禁用和默认=默认, 具体样式=图标+文本`},{id:`1:4470`,name:`按钮等级和颜色=二级按钮黄色, 禁用和默认=默认, 具体样式=999，打折少233`},{id:`1:4478`,name:`按钮等级和颜色=二级按钮黄色, 禁用和默认=默认, 具体样式=图标+999，打折少233`},{id:`1:4489`,name:`按钮等级和颜色=二级按钮黄色, 禁用和默认=默认, 具体样式=抽1次5点券`},{id:`1:4498`,name:`按钮等级和颜色=二级按钮蓝色, 禁用和默认=默认, 具体样式=抽1次5个宝石或者294点券，打折少233`},{id:`1:4512`,name:`按钮等级和颜色=二级按钮蓝色, 禁用和默认=默认, 具体样式=图标+文本`},{id:`1:4520`,name:`按钮等级和颜色=二级按钮蓝色, 禁用和默认=默认, 具体样式=999，打折少233`},{id:`1:4528`,name:`按钮等级和颜色=二级按钮蓝色, 禁用和默认=默认, 具体样式=图标+999，打折少233`},{id:`1:4539`,name:`按钮等级和颜色=二级按钮蓝色, 禁用和默认=默认, 具体样式=抽1次5点券`},{id:`1:4548`,name:`按钮等级和颜色=二级按钮蓝色, 禁用和默认=禁用, 具体样式=抽1次5个宝石或者294点券，打折少233`},{id:`1:4562`,name:`按钮等级和颜色=二级按钮黄色, 禁用和默认=禁用, 具体样式=抽1次5个宝石或者294点券，打折少233`},{id:`1:4580`,name:`按钮等级和颜色=二级按钮蓝色, 禁用和默认=禁用, 具体样式=图标+文本`},{id:`1:4588`,name:`按钮等级和颜色=二级按钮黄色, 禁用和默认=禁用, 具体样式=图标+文本`},{id:`1:4597`,name:`按钮等级和颜色=二级按钮蓝色, 禁用和默认=禁用, 具体样式=999，打折少233`},{id:`1:4605`,name:`按钮等级和颜色=二级按钮黄色, 禁用和默认=禁用, 具体样式=999，打折少233`},{id:`1:4617`,name:`按钮等级和颜色=二级按钮蓝色, 禁用和默认=禁用, 具体样式=图标+999，打折少233`},{id:`1:4628`,name:`按钮等级和颜色=二级按钮黄色, 禁用和默认=禁用, 具体样式=图标+999，打折少233`},{id:`1:4643`,name:`按钮等级和颜色=二级按钮蓝色, 禁用和默认=禁用, 具体样式=抽1次5点券`},{id:`1:4654`,name:`按钮等级和颜色=二级按钮黄色, 禁用和默认=禁用, 具体样式=抽1次5点券`},{id:`1:4667`,name:`按钮等级和颜色=一级按钮蓝色, 禁用和默认=默认, 具体样式=抽1次5个宝石或者294点券，打折少233`},{id:`1:4679`,name:`按钮等级和颜色=一级按钮蓝色, 禁用和默认=默认, 具体样式=抽1次5点券`},{id:`1:4686`,name:`按钮等级和颜色=一级按钮蓝色, 禁用和默认=默认, 具体样式=图标+999，打折少233`},{id:`1:4695`,name:`按钮等级和颜色=一级按钮蓝色, 禁用和默认=默认, 具体样式=999，打折少233`},{id:`1:4701`,name:`按钮等级和颜色=一级按钮蓝色, 禁用和默认=默认, 具体样式=图标+文本`},{id:`1:4707`,name:`按钮等级和颜色=一级按钮蓝色, 禁用和默认=禁用, 具体样式=抽1次5个宝石或者294点券，打折少233`},{id:`1:4719`,name:`按钮等级和颜色=一级按钮蓝色, 禁用和默认=禁用, 具体样式=抽1次5点券`},{id:`1:4728`,name:`按钮等级和颜色=一级按钮蓝色, 禁用和默认=禁用, 具体样式=图标+999，打折少233`},{id:`1:4737`,name:`按钮等级和颜色=一级按钮蓝色, 禁用和默认=禁用, 具体样式=999，打折少233`},{id:`1:4743`,name:`按钮等级和颜色=一级按钮蓝色, 禁用和默认=禁用, 具体样式=图标+文本`}],variantProps:{按钮等级和颜色:[`一级按钮黄色`,`二级按钮黄色`,`二级按钮蓝色`,`一级按钮蓝色`],禁用和默认:[`禁用`,`默认`],具体样式:[`抽1次5个宝石或者294点券，打折少233`,`抽1次5点券`,`图标+999，打折少233`,`999，打折少233`,`图标+文本`]},import:`import { PayButton } from "@/components/game-ui";`,usage:`<PayButton level={1} color="yellow" currency="gem" price={999} />
<PayButton level={2} color="blue" icon originalPrice={233} price={5} currency="coupon" />`,component:`PayButton`,source:`src/components/game-ui/buttons.tsx`,cssClass:`.g-pay`,tokens:[`--g-gold-500`,`--g-primary-pay`,`--g-font-button-1`,`--g-font-num-24`],todo:[`左右两半切图（图层 1737 / 1738）的质感未还原`,`「打折少233」样式的现价 / 原价排版需核对`,`禁用态的去色与透明度需确认`]},{id:`icon-button`,name:`图标按钮`,enName:`IconButton`,module:`controls`,status:`partial`,summary:`带文字说明的图标按钮：大 92×78（图标区 53）、中 92×73（图标区 48）、小 30×30（图标插槽 22）。文字 18px，颜色 #C8E0FE。`,figmaSetIds:[`1:2802`],figmaNodeId:`1-2802`,figmaUrl:`https://www.figma.com/design/oPQq3Y9yvnggsbfOHPGpur/%E4%BA%A4%E4%BA%92%E7%BB%84%E4%BB%B6?node-id=1-2802`,size:{w:92,h:78},variants:[{id:`1:2803`,name:`按钮尺寸大中小=大按钮`},{id:`1:2810`,name:`按钮尺寸大中小=中按钮`},{id:`1:2818`,name:`按钮尺寸大中小=小按钮`}],variantProps:{按钮尺寸大中小:[`大按钮`,`中按钮`,`小按钮`]},import:`import { IconButton } from "@/components/game-ui";`,usage:`<IconButton size="large" icon={<Gift />} label="查看活动" />
<IconButton size="small" icon={<Plus />} />`,component:`IconButton`,source:`src/components/game-ui/buttons.tsx`,cssClass:`.g-icon-btn`,tokens:[`--g-text-icon-label`,`--g-font-label-18`],todo:[`图标区 53 / 48 的底框样式未导出，当前为透明底推断`,`小按钮 30×30 的底色未导出`]},{id:`h-button`,name:`横向按钮`,enName:`HorizontalButton`,module:`controls`,status:`partial`,summary:`横向胶囊按钮，高 41，左右内边距 26。常规态底色 #241E4B；「有新内容」态底色 #282E5E + 蓝紫渐变描边 2px + 投影。`,figmaSetIds:[`1:2789`],figmaNodeId:`1-2789`,figmaUrl:`https://www.figma.com/design/oPQq3Y9yvnggsbfOHPGpur/%E4%BA%A4%E4%BA%92%E7%BB%84%E4%BB%B6?node-id=1-2789`,size:{w:null,h:41},variants:[{id:`1:2790`,name:`有新内容和常规状态=有新内容状态`},{id:`1:2796`,name:`有新内容和常规状态=常规状态`}],variantProps:{有新内容和常规状态:[`有新内容状态`,`常规状态`]},import:`import { HorizontalButton } from "@/components/game-ui";`,usage:`<HorizontalButton>好友</HorizontalButton>
<HorizontalButton hasNewContent icon={<User />}>好友</HorizontalButton>`,component:`HorizontalButton`,source:`src/components/game-ui/buttons.tsx`,cssClass:`.g-hbtn`,tokens:[`--g-bg-panel-2`,`--g-radius-pill`,`--g-pad-hbtn`],todo:[`按钮内部内容行（高 37，间距 6）的字号与图标未导出`,`「有新内容」态的渐变描边颜色为近似值`]},{id:`top-horizontal-button`,name:`CMP-BTN-TOP-HORIZONTAL  横向顶部按钮`,enName:`TopHorizontalButton`,module:`controls`,status:`placeholder`,summary:`CMP-BTN-TOP-HORIZONTAL 横向顶部按钮，变体：Status=Unseen、State=Default。`,figmaSetIds:[`1:1476`],figmaNodeId:`1-1476`,figmaUrl:`https://www.figma.com/design/oPQq3Y9yvnggsbfOHPGpur/%E4%BA%A4%E4%BA%92%E7%BB%84%E4%BB%B6?node-id=1-1476`,size:null,variants:[{id:`1:1477`,name:`Status=Unseen, State=Default`}],variantProps:{Status:[`Unseen`],State:[`Default`]},import:`import { TopHorizontalButton } from "@/components/game-ui";`,usage:`<TopHorizontalButton label="按钮" unseen />`,component:`TopHorizontalButton`,source:`src/components/game-ui/buttons.tsx`,cssClass:`.g-top-btn`,tokens:[],todo:[`该组件的内部结构未被导出：需要你补充尺寸、底色、图标，以及「Unseen 未读」的标记样式`,`当前实现仅为占位，不可作为规范使用`]},{id:`checkbox`,name:`复选`,enName:`Checkbox`,module:`controls`,status:`partial`,summary:`复选框 29×29，未选中 / 选中两态。选中态为蓝色渐变底 + 浅青对勾。`,figmaSetIds:[`1:2`],figmaNodeId:`1-2`,figmaUrl:`https://www.figma.com/design/oPQq3Y9yvnggsbfOHPGpur/%E4%BA%A4%E4%BA%92%E7%BB%84%E4%BB%B6?node-id=1-2`,size:{w:29,h:29},variants:[{id:`1:3`,name:`复选勾选和未勾选状态=未选中状态`},{id:`1:5`,name:`复选勾选和未勾选状态=选中状态`}],variantProps:{复选勾选和未勾选状态:[`未选中状态`,`选中状态`]},import:`import { Checkbox } from "@/components/game-ui";`,usage:`<Checkbox checked onChange={fn} />`,component:`Checkbox`,source:`src/components/game-ui/selection.tsx`,cssClass:`.g-check`,tokens:[`--g-primary-check`,`--g-primary-check-2`,`--g-semantic-check-mark`],todo:[`未选中态的底色与描边未能采样，当前为深底 + 蓝灰描边推断`]},{id:`radio`,name:`单选`,enName:`Radio`,module:`controls`,status:`partial`,summary:`单选框 34×34，未选中 / 选中两态。`,figmaSetIds:[`1:8`],figmaNodeId:`1-8`,figmaUrl:`https://www.figma.com/design/oPQq3Y9yvnggsbfOHPGpur/%E4%BA%A4%E4%BA%92%E7%BB%84%E4%BB%B6?node-id=1-8`,size:{w:34,h:34},variants:[{id:`1:9`,name:`单选勾选和未勾选状态=未选中状态`},{id:`1:11`,name:`单选勾选和未勾选状态=选中状态`}],variantProps:{单选勾选和未勾选状态:[`未选中状态`,`选中状态`]},import:`import { Radio } from "@/components/game-ui";`,usage:`<Radio checked onChange={fn} />`,component:`Radio`,source:`src/components/game-ui/selection.tsx`,cssClass:`.g-radio`,tokens:[`--g-primary-check`,`--g-primary-check-2`],todo:[`未选中态的底色与描边未能采样；选中态的内圆样式为推断`]},{id:`switch`,name:`开关`,enName:`Switch`,module:`controls`,status:`done`,summary:`开关 88×36：轨道 88×28，滑块 38×36。开启态轨道与滑块为蓝色渐变，关闭态为深底 + 灰蓝滑块。`,figmaSetIds:[`1:257`],figmaNodeId:`1-257`,figmaUrl:`https://www.figma.com/design/oPQq3Y9yvnggsbfOHPGpur/%E4%BA%A4%E4%BA%92%E7%BB%84%E4%BB%B6?node-id=1-257`,size:{w:88,h:36},variants:[{id:`1:258`,name:`开关开启和关闭状态=开启`},{id:`1:261`,name:`开关开启和关闭状态=关闭`}],variantProps:{开关开启和关闭状态:[`开启`,`关闭`]},import:`import { Switch } from "@/components/game-ui";`,usage:`<Switch checked onChange={fn} />`,component:`Switch`,source:`src/components/game-ui/selection.tsx`,cssClass:`.g-switch`,tokens:[`--g-primary-switch`,`--g-primary-switch-2`],todo:[]},{id:`segmented`,name:`切换按钮 / 切换标签`,enName:`SegmentedControl`,module:`controls`,status:`partial`,summary:`分段切换按钮（含子组件「切换标签」）：大号标签 129×40 圆角 20、内边距 16；小号标签 88×32 圆角 12。容器底色 #14142D，选中标签 #4A4AFF。支持两个 / 三个标签。`,figmaSetIds:[`1:3227`,`1:3218`],figmaNodeId:`1-3227`,figmaUrl:`https://www.figma.com/design/oPQq3Y9yvnggsbfOHPGpur/%E4%BA%A4%E4%BA%92%E7%BB%84%E4%BB%B6?node-id=1-3227`,size:{w:null,h:40},variants:[{id:`1:3228`,name:`Property 1=大, Property 2=三个标签`},{id:`1:3232`,name:`Property 1=小, Property 2=三个标签`},{id:`1:3236`,name:`Property 1=大, Property 2=两个标签`},{id:`1:3239`,name:`Property 1=小, Property 2=两个标签`},{id:`1:3219`,name:`大切换和小切换=大, 选中和未选中=未选中`},{id:`1:3221`,name:`大切换和小切换=大, 选中和未选中=选中`},{id:`1:3223`,name:`大切换和小切换=小, 选中和未选中=未选中`},{id:`1:3225`,name:`大切换和小切换=小, 选中和未选中=选中`}],variantProps:{"Property 1":[`大`,`小`],"Property 2":[`三个标签`,`两个标签`],大切换和小切换:[`大`,`小`],选中和未选中:[`未选中`,`选中`]},import:`import { SegmentedControl } from "@/components/game-ui";`,usage:`<SegmentedControl size="large" options={["规则", "教程"]} value="规则" onChange={fn} />`,component:`SegmentedControl`,source:`src/components/game-ui/selection.tsx`,cssClass:`.g-seg`,tokens:[`--g-bg-panel`,`--g-primary-500`,`--g-radius-pill-m`],todo:[`标签文字的选中 / 未选中颜色未被导出，当前为白 / 浅蓝推断`]},{id:`stepper`,name:`滑动步进器`,enName:`Stepper`,module:`controls`,status:`partial`,summary:`滑动步进器：减号 72×42、加号 74×42，胶囊形蓝紫渐变；中间数值区 384×71；按钮间距 25。含「无法减」「无法加」状态。`,figmaSetIds:[`1:552`],figmaNodeId:`1-552`,figmaUrl:`https://www.figma.com/design/oPQq3Y9yvnggsbfOHPGpur/%E4%BA%A4%E4%BA%92%E7%BB%84%E4%BB%B6?node-id=1-552`,size:{w:null,h:71},variants:[{id:`1:553`,name:`滑动步进器=默认`},{id:`1:565`,name:`滑动步进器=无法向下减`},{id:`1:577`,name:`滑动步进器=无法向上加`}],variantProps:{滑动步进器:[`默认`,`无法向下减`,`无法向上加`]},import:`import { Stepper } from "@/components/game-ui";`,usage:`<Stepper value={1} min={0} max={10} onChange={fn} />`,component:`Stepper`,source:`src/components/game-ui/selection.tsx`,cssClass:`.g-stepper`,tokens:[`--g-grad-stepper`,`--g-radius-pill`,`--g-space-2xl`],todo:[`中间数值区的字号与颜色未被导出`,`加 / 减按钮图标的线宽与大小未被导出`]},{id:`input`,name:`输入框`,enName:`Input`,module:`input`,status:`partial`,summary:`输入框，三档尺寸：小（胶囊形）、中 632×58、大；圆角 4。底色 #0D0E20，描边 0.67px：未输入 #191C2C、已输入 #29314A。左右内边距 20。`,figmaSetIds:[`1:4298`],figmaNodeId:`1-4298`,figmaUrl:`https://www.figma.com/design/oPQq3Y9yvnggsbfOHPGpur/%E4%BA%A4%E4%BA%92%E7%BB%84%E4%BB%B6?node-id=1-4298`,size:{w:632,h:58},variants:[{id:`1:4299`,name:`Size=小输入框, 状态=未输入`},{id:`1:4302`,name:`Size=小输入框, 状态=已输入`},{id:`1:4305`,name:`Size=中输入框, 状态=未输入`},{id:`1:4308`,name:`Size=中输入框, 状态=已输入`},{id:`1:4311`,name:`Size=大输入框, 状态=未输入`},{id:`1:4314`,name:`Size=大输入框, 状态=已输入`}],variantProps:{Size:[`小输入框`,`中输入框`,`大输入框`],状态:[`未输入`,`已输入`]},import:`import { Input } from "@/components/game-ui";`,usage:`<Input size="medium" placeholder="请输入" value={v} onChange={fn} />`,component:`Input`,source:`src/components/game-ui/inputs.tsx`,cssClass:`.g-input`,tokens:[`--g-bg-input-filled`,`--g-border-subtle`,`--g-border-filled`,`--g-radius-control`],todo:[`小输入框的宽度、大输入框的高度未被导出`,`占位文本与已输入文本的颜色未被导出`]},{id:`search-input`,name:`搜索输入框`,enName:`SearchInput`,module:`input`,status:`partial`,summary:`搜索输入框：小 42px（内边距 14）、大 58px（内边距 18），圆角 4，底色 #0D1027，描边 #282D59。分「搜索框」与「带按钮搜索框」两种，带按钮时右侧为同尺寸搜索按钮，间距 12。支持清空图标。`,figmaSetIds:[`1:3019`],figmaNodeId:`1-3019`,figmaUrl:`https://www.figma.com/design/oPQq3Y9yvnggsbfOHPGpur/%E4%BA%A4%E4%BA%92%E7%BB%84%E4%BB%B6?node-id=1-3019`,size:{w:702,h:58},variants:[{id:`1:3020`,name:`Type=带按钮搜索框, Size=小, 状态=无清空图标, Content=未输入`},{id:`1:3024`,name:`Type=带按钮搜索框, Size=小, 状态=有清空图标, Content=已输入`},{id:`1:3031`,name:`Type=带按钮搜索框, Size=大, 状态=无清空图标, Content=未输入`},{id:`1:3035`,name:`Type=带按钮搜索框, Size=大, 状态=有清空图标, Content=已输入`},{id:`1:3042`,name:`Type=搜索框, Size=小, 状态=无清空图标, Content=未输入`},{id:`1:3044`,name:`Type=搜索框, Size=小, 状态=有清空图标, Content=已输入`},{id:`1:3049`,name:`Type=搜索框, Size=大, 状态=无清空图标, Content=未输入`},{id:`1:3051`,name:`Type=搜索框, Size=大, 状态=有清空图标, Content=已输入`}],variantProps:{Type:[`带按钮搜索框`,`搜索框`],Size:[`小`,`大`],状态:[`无清空图标`,`有清空图标`],Content:[`未输入`,`已输入`]},import:`import { SearchInput } from "@/components/game-ui";`,usage:`<SearchInput size="large" withButton placeholder="输入好友昵称搜索" value={v} onChange={fn} onSearch={fn} />`,component:`SearchInput`,source:`src/components/game-ui/inputs.tsx`,cssClass:`.g-search`,tokens:[`--g-bg-input`,`--g-border-default`,`--g-radius-control`],todo:[`搜索图标与清除图标的线宽未被导出`,`Focus 态样式未被导出`]},{id:`search-button`,name:`搜索按钮`,enName:`SearchButton`,module:`input`,status:`partial`,summary:`搜索输入框的后置按钮：Small 42×42、Medium 58×58，底色 #22274F，描边 #282D59，圆角 4。`,figmaSetIds:[`1:70`],figmaNodeId:`1-70`,figmaUrl:`https://www.figma.com/design/oPQq3Y9yvnggsbfOHPGpur/%E4%BA%A4%E4%BA%92%E7%BB%84%E4%BB%B6?node-id=1-70`,size:{w:58,h:58},variants:[{id:`1:71`,name:`Size=Small`},{id:`1:75`,name:`Size=Medium`}],variantProps:{Size:[`Small`,`Medium`]},import:`import { SearchButton } from "@/components/game-ui";`,usage:`<SearchButton size="medium" onClick={fn} />`,component:`SearchButton`,source:`src/components/game-ui/inputs.tsx`,cssClass:`.g-search-btn`,tokens:[`--g-bg-search-btn`,`--g-border-default`],todo:[`放大镜图标的线宽未被导出`]},{id:`select`,name:`上拉下拉选择器`,enName:`Select`,module:`input`,status:`partial`,summary:`上拉下拉选择器：触发区底色 #241E4B、描边 2px #3647A1、圆角 20、内边距 6/10/6/14；选项面板圆角 5、内边距 2，带 0 8px 24px 投影。支持向上 / 向下展开，含已展开、禁用态。`,figmaSetIds:[`1:4777`],figmaNodeId:`1-4777`,figmaUrl:`https://www.figma.com/design/oPQq3Y9yvnggsbfOHPGpur/%E4%BA%A4%E4%BA%92%E7%BB%84%E4%BB%B6?node-id=1-4777`,size:{w:null,h:null},variants:[{id:`1:4778`,name:`展开方向=向下展开, 状态=默认`},{id:`1:4783`,name:`展开方向=向下展开, 状态=已展开`},{id:`1:4793`,name:`展开方向=向下展开, 状态=禁用`},{id:`1:4798`,name:`展开方向=向上展开, 状态=默认`},{id:`1:4803`,name:`展开方向=向上展开, 状态=已展开`},{id:`1:4815`,name:`展开方向=向上展开, 状态=禁用`}],variantProps:{展开方向:[`向下展开`,`向上展开`],状态:[`默认`,`已展开`,`禁用`]},import:`import { Select } from "@/components/game-ui";`,usage:`<Select direction="down" options={["全部", "进行中", "已结束"]} value="全部" onChange={fn} />`,component:`Select`,source:`src/components/game-ui/inputs.tsx`,cssClass:`.g-select`,tokens:[`--g-bg-panel-2`,`--g-border-select`,`--g-radius-pill-m`,`--g-shadow-3`],todo:[`触发区文字与下拉箭头的样式未被导出`,`选项行的高度、选中 / 悬停样式需要定义`,`面板最大高度与滚动规则需要定义`]},{id:`tabs`,name:`横向导航`,enName:`HorizontalTabs`,module:`navigation`,status:`partial`,summary:`横向导航（页签）：高 74，文字 20px；未选中 #5B84FB，底部 2px 分隔线 #33436E；选中为白字 + 蓝色光效底图。另有大图标（96×61）与小图标（44×47）两种带图标样式。`,figmaSetIds:[`1:3176`],figmaNodeId:`1-3176`,figmaUrl:`https://www.figma.com/design/oPQq3Y9yvnggsbfOHPGpur/%E4%BA%A4%E4%BA%92%E7%BB%84%E4%BB%B6?node-id=1-3176`,size:{w:153,h:74},variants:[{id:`1:3180`,name:`导航类型=大横向导航, 图标大小=纯文本, 选中和未选中=选中状态`},{id:`1:3183`,name:`导航类型=大横向导航, 图标大小=纯文本, 选中和未选中=未选中状态`},{id:`1:3192`,name:`导航类型=中横向导航, 图标大小=纯文本, 选中和未选中=选中状态`},{id:`1:3189`,name:`导航类型=中横向导航, 图标大小=纯文本, 选中和未选中=未选中状态`},{id:`1:3177`,name:`导航类型=小横向导航, 图标大小=纯文本, 选中和未选中=选中状态`},{id:`1:3186`,name:`导航类型=小横向导航, 图标大小=纯文本, 选中和未选中=未选中状态`},{id:`1:3195`,name:`导航类型=横向导航, 图标大小=大图标, 选中和未选中=未选中`},{id:`1:3198`,name:`导航类型=横向导航, 图标大小=小图标, 选中和未选中=未选中`},{id:`1:3202`,name:`导航类型=横向导航, 图标大小=大图标, 选中和未选中=已选中`},{id:`1:3205`,name:`导航类型=横向导航, 图标大小=大图标, 选中和未选中=未选中`}],variantProps:{导航类型:[`大横向导航`,`中横向导航`,`小横向导航`,`横向导航`],图标大小:[`纯文本`,`大图标`,`小图标`],选中和未选中:[`选中状态`,`未选中状态`,`未选中`,`已选中`]},import:`import { HorizontalTabs } from "@/components/game-ui";`,usage:`<HorizontalTabs items={[{ key: "a", label: "主页" }, { key: "b", label: "活动" }]} value="a" onChange={fn} />`,component:`HorizontalTabs`,source:`src/components/game-ui/navigation.tsx`,cssClass:`.g-tabs`,tokens:[`--g-text-link`,`--g-border-nav`,`--g-primary-nav-glow`],todo:[`选中态底图（选中光效 96×61）用渐变近似`,`大 / 中 / 小横向导航在 Figma 中是随文字长度变化的宽度，代码改为自适应内边距`,`带图标页签里的图标未导出，用通用图标占位`]},{id:`nav-primary`,name:`全屏一级导航`,enName:`PrimaryNav`,module:`navigation`,status:`partial`,summary:`全屏一级导航项 540×96：图标 74×74 + 文字 22px；样式分纯图标、图标 + 文本、小圆点 + 文本；选中为白字 + 蓝色底图，未选中 #A3BBFF。`,figmaSetIds:[`1:3073`],figmaNodeId:`1-3073`,figmaUrl:`https://www.figma.com/design/oPQq3Y9yvnggsbfOHPGpur/%E4%BA%A4%E4%BA%92%E7%BB%84%E4%BB%B6?node-id=1-3073`,size:{w:540,h:96},variants:[{id:`1:3074`,name:`导航类型=全屏一级导航, 样式类型=小圆点+文本, 状态=未选中状态`},{id:`1:3079`,name:`导航类型=全屏一级导航, 样式类型=图标+文本, 状态=选中状态`},{id:`1:3084`,name:`导航类型=全屏一级导航, 样式类型=纯图标, 状态=选中状态`},{id:`1:3087`,name:`导航类型=全屏一级导航, 样式类型=纯图标, 状态=未选中状态`}],variantProps:{导航类型:[`全屏一级导航`],样式类型:[`小圆点+文本`,`图标+文本`,`纯图标`],状态:[`未选中状态`,`选中状态`]},import:`import { PrimaryNav } from "@/components/game-ui";`,usage:`<PrimaryNav items={[{ key: "home", label: "首页", icon: <Map /> }, { key: "me", label: "我的" }]} value="home" onChange={fn} />`,component:`PrimaryNav`,source:`src/components/game-ui/navigation.tsx`,cssClass:`.g-nav1`,tokens:[`--g-text-secondary`,`--g-primary-nav-glow`,`--g-font-subtitle-22`],todo:[`选中底图用渐变近似`,`「小圆点 + 文本」样式中圆点的尺寸与颜色未被导出`,`导航图标为美术切图，用通用图标占位`]},{id:`nav-secondary`,name:`全屏二级导航`,enName:`SecondaryNav`,module:`navigation`,status:`partial`,summary:`全屏二级导航（侧栏）：高 80，文字 22px，选中为白字 + 蓝色底图（544×96）。母页签可带向上收起 / 向下展开箭头。`,figmaSetIds:[`1:3097`],figmaNodeId:`1-3097`,figmaUrl:`https://www.figma.com/design/oPQq3Y9yvnggsbfOHPGpur/%E4%BA%A4%E4%BA%92%E7%BB%84%E4%BB%B6?node-id=1-3097`,size:{w:497,h:80},variants:[{id:`1:3098`,name:`导航类型=全屏二级导航, 子页签和母页签=子页签纯文本, 状态=选中状态`},{id:`1:3102`,name:`导航类型=全屏二级导航, 子页签和母页签=子页签纯文本, 状态=未选中状态`},{id:`1:3105`,name:`导航类型=全屏二级导航, 子页签和母页签=母页签纯文本, 状态=未选中状态`},{id:`1:3108`,name:`导航类型=全屏二级导航, 子页签和母页签=母页签纯文本, 状态=选中状态`},{id:`1:3111`,name:`导航类型=全屏二级导航, 子页签和母页签=母页签有向上收起箭头, 状态=选中状态`},{id:`1:3115`,name:`导航类型=全屏二级导航, 子页签和母页签=母页签有向下展开箭头, 状态=未选中状态`}],variantProps:{导航类型:[`全屏二级导航`],子页签和母页签:[`子页签纯文本`,`母页签纯文本`,`母页签有向上收起箭头`,`母页签有向下展开箭头`],状态:[`选中状态`,`未选中状态`]},import:`import { SecondaryNav } from "@/components/game-ui";`,usage:`<SecondaryNav items={[{ key: "all", label: "全部", parent: true }, { key: "sub", label: "子页签" }]} value="all" onChange={fn} />`,component:`SecondaryNav`,source:`src/components/game-ui/navigation.tsx`,cssClass:`.g-nav2`,tokens:[`--g-text-primary`,`--g-primary-nav-glow`,`--g-font-subtitle-22`],todo:[`选中底图用渐变近似`]},{id:`special-nav`,name:`特殊全屏导航`,enName:`SpecialNav`,module:`navigation`,status:`partial`,summary:`特殊全屏导航 172×92：背景切图 149×90，右侧 3px 指示条（选中 #B3FFFA），内含 29×29 分路图标。`,figmaSetIds:[`1:3144`],figmaNodeId:`1-3144`,figmaUrl:`https://www.figma.com/design/oPQq3Y9yvnggsbfOHPGpur/%E4%BA%A4%E4%BA%92%E7%BB%84%E4%BB%B6?node-id=1-3144`,size:{w:172,h:92},variants:[{id:`1:3145`,name:`导航类型=特殊全屏导航, 图标=纯图标, 选中和未选中=未选中状态`},{id:`1:3149`,name:`导航类型=特殊全屏导航, 图标=纯图标, 选中和未选中=已选中状态`}],variantProps:{导航类型:[`特殊全屏导航`],图标:[`纯图标`],选中和未选中:[`未选中状态`,`已选中状态`]},import:`import { SpecialNav } from "@/components/game-ui";`,usage:`<SpecialNav icon={<Swords />} selected />`,component:`SpecialNav`,source:`src/components/game-ui/navigation.tsx`,cssClass:`.g-special-nav`,tokens:[`--g-semantic-accent`],todo:[`背景切图 149×90 未还原，当前为近似`,`分路图标未导出，用通用图标占位`]},{id:`mini-nav`,name:`小导航`,enName:`MiniNav`,module:`navigation`,status:`placeholder`,summary:`小导航 40×40 图标按钮，类型：好友 / 榜单，含已选中 / 未选中。`,figmaSetIds:[`1:3154`],figmaNodeId:`1-3154`,figmaUrl:`https://www.figma.com/design/oPQq3Y9yvnggsbfOHPGpur/%E4%BA%A4%E4%BA%92%E7%BB%84%E4%BB%B6?node-id=1-3154`,size:{w:40,h:40},variants:[{id:`1:3155`,name:`图标类型=好友, 是否选中=已选中`},{id:`1:3157`,name:`图标类型=榜单, 是否选中=未选中`}],variantProps:{图标类型:[`好友`,`榜单`],是否选中:[`已选中`,`未选中`]},import:`import { MiniNav } from "@/components/game-ui";`,usage:`<MiniNav type="friend" selected />`,component:`MiniNav`,source:`src/components/game-ui/navigation.tsx`,cssClass:`.g-mini-nav`,tokens:[],todo:[`好友 / 榜单图标的选中与未选中切图未导出，当前用通用图标占位`]},{id:`top-category`,name:`顶部分类`,enName:`TopCategory`,module:`navigation`,status:`placeholder`,summary:`顶部分类 40×40 图标，类型：好友 / 公会，含已选中 / 未选中。`,figmaSetIds:[`1:3159`],figmaNodeId:`1-3159`,figmaUrl:`https://www.figma.com/design/oPQq3Y9yvnggsbfOHPGpur/%E4%BA%A4%E4%BA%92%E7%BB%84%E4%BB%B6?node-id=1-3159`,size:{w:40,h:40},variants:[{id:`1:3162`,name:`图标类型=好友, 是否选中=已选中`},{id:`1:3164`,name:`图标类型=公会, 是否选中=未选中`}],variantProps:{图标类型:[`好友`,`公会`],是否选中:[`已选中`,`未选中`]},import:`import { TopCategory } from "@/components/game-ui";`,usage:`<TopCategory type="guild" />`,component:`TopCategory`,source:`src/components/game-ui/navigation.tsx`,cssClass:`.g-top-category`,tokens:[],todo:[`好友 / 公会图标未导出，当前用通用图标占位`]},{id:`lane`,name:`分路`,enName:`Lane`,module:`navigation`,status:`placeholder`,summary:`分路 29×29，类型：全部分路 / 下游，含未选中 / 已选中。`,figmaSetIds:[`1:3119`],figmaNodeId:`1-3119`,figmaUrl:`https://www.figma.com/design/oPQq3Y9yvnggsbfOHPGpur/%E4%BA%A4%E4%BA%92%E7%BB%84%E4%BB%B6?node-id=1-3119`,size:{w:29,h:29},variants:[{id:`1:3120`,name:`分路类型=全部分路, 是否选中=未选中`},{id:`1:3126`,name:`分路类型=下游, 是否选中=已选中`}],variantProps:{分路类型:[`全部分路`,`下游`],是否选中:[`未选中`,`已选中`]},import:`import { Lane } from "@/components/game-ui";`,usage:`<Lane type="all" selected />`,component:`Lane`,source:`src/components/game-ui/navigation.tsx`,cssClass:`.g-lane`,tokens:[],todo:[`分路图标（全部分路 / 下游）未导出，当前用通用图标占位`]},{id:`nav-icon`,name:`图标`,enName:`NavIcon`,module:`navigation`,status:`placeholder`,summary:`导航图标 74×74，图标 1 / 图标 2，含选中 / 未选中。`,figmaSetIds:[`1:3058`],figmaNodeId:`1-3058`,figmaUrl:`https://www.figma.com/design/oPQq3Y9yvnggsbfOHPGpur/%E4%BA%A4%E4%BA%92%E7%BB%84%E4%BB%B6?node-id=1-3058`,size:{w:74,h:74},variants:[{id:`1:3059`,name:`图标=图标2, 是否选中=选中`},{id:`1:3071`,name:`图标=图标1, 是否选中=未选中`}],variantProps:{图标:[`图标2`,`图标1`],是否选中:[`选中`,`未选中`]},import:`import { NavIcon } from "@/components/game-ui";`,usage:`<NavIcon selected />`,component:`NavIcon`,source:`src/components/game-ui/navigation.tsx`,cssClass:`.g-nav-icon`,tokens:[],todo:[`图标切图未导出，当前为占位圆形`]},{id:`bottom-nav`,name:`底部导航按钮`,enName:`BottomNavButton`,module:`navigation`,status:`partial`,summary:`底部导航按钮 92×72：圆形图标容器 46×46（选中态底色 #4A4AFF、描边 #91BFFF、外发光）+ 36×36 图标插槽 + 12px 文字 #EEEEEE。状态：默认 / 选中 / 禁用。`,figmaSetIds:[`1:2745`],figmaNodeId:`1-2745`,figmaUrl:`https://www.figma.com/design/oPQq3Y9yvnggsbfOHPGpur/%E4%BA%A4%E4%BA%92%E7%BB%84%E4%BB%B6?node-id=1-2745`,size:{w:92,h:72},variants:[{id:`1:2746`,name:`底部导航=默认`},{id:`1:2752`,name:`底部导航=选中`},{id:`1:2759`,name:`底部导航=禁用`}],variantProps:{底部导航:[`默认`,`选中`,`禁用`]},import:`import { BottomNavButton } from "@/components/game-ui";`,usage:`<BottomNavButton icon={<Swords />} label="Peak" state="selected" />`,component:`BottomNavButton`,source:`src/components/game-ui/navigation.tsx`,cssClass:`.g-bottom-nav`,tokens:[`--g-primary-500`,`--g-semantic-ring`,`--g-glow-ring`],todo:[`图标插槽 36×36 的内容未导出`,`默认态与禁用态的圆形容器样式未导出，当前为推断`]},{id:`back-title`,name:`返回+标题`,enName:`BackTitle`,module:`navigation`,status:`partial`,summary:`页头「返回 + 标题」：返回图标 59×59，与标题区间距 33；分「返回带按钮」「返回不带按钮」两种。`,figmaSetIds:[`1:2778`],figmaNodeId:`1-2778`,figmaUrl:`https://www.figma.com/design/oPQq3Y9yvnggsbfOHPGpur/%E4%BA%A4%E4%BA%92%E7%BB%84%E4%BB%B6?node-id=1-2778`,size:{w:null,h:59},variants:[{id:`1:2784`,name:`返回的不同样式=返回带按钮`},{id:`1:2779`,name:`返回的不同样式=返回不带按钮`}],variantProps:{返回的不同样式:[`返回带按钮`,`返回不带按钮`]},import:`import { BackTitle } from "@/components/game-ui";`,usage:`<BackTitle title="活动中心" withButton />`,component:`BackTitle`,source:`src/components/game-ui/navigation.tsx`,cssClass:`.g-back-title`,tokens:[`--g-space-3xl`],todo:[`返回图标 59×59 为切图，当前用箭头近似`,`标题与右侧按钮区的字号、内容未被导出`]},{id:`collapse`,name:`展开收起`,enName:`CollapseArrow`,module:`navigation`,status:`partial`,summary:`展开收起箭头 28×25：向上收起 / 向下展开，发光 / 不发光。`,figmaSetIds:[`1:3090`],figmaNodeId:`1-3090`,figmaUrl:`https://www.figma.com/design/oPQq3Y9yvnggsbfOHPGpur/%E4%BA%A4%E4%BA%92%E7%BB%84%E4%BB%B6?node-id=1-3090`,size:{w:28,h:25},variants:[{id:`1:3091`,name:`展开收起箭头=向上收起, 发光和不发光=发光`},{id:`1:3093`,name:`展开收起箭头=向上收起, 发光和不发光=不发光`},{id:`1:3095`,name:`展开收起箭头=向下展开, 发光和不发光=不发光`}],variantProps:{展开收起箭头:[`向上收起`,`向下展开`],发光和不发光:[`发光`,`不发光`]},import:`import { CollapseArrow } from "@/components/game-ui";`,usage:`<CollapseArrow direction="up" glow />`,component:`CollapseArrow`,source:`src/components/game-ui/navigation.tsx`,cssClass:`.g-collapse`,tokens:[`--g-primary-check`,`--g-primary-check-2`],todo:[`发光效果用投影近似`]},{id:`arrow`,name:`箭头`,enName:`Arrow`,module:`navigation`,status:`partial`,summary:`金色箭头：侧屏浮窗展开箭头 23×43、新手教学弹窗左右切换箭头 30×63。`,figmaSetIds:[`1:5195`],figmaNodeId:`1-5195`,figmaUrl:`https://www.figma.com/design/oPQq3Y9yvnggsbfOHPGpur/%E4%BA%A4%E4%BA%92%E7%BB%84%E4%BB%B6?node-id=1-5195`,size:{w:30,h:63},variants:[{id:`1:5196`,name:`箭头图标大小=侧屏浮窗展开箭头`},{id:`1:5198`,name:`箭头图标大小=新手教学弹窗左右切换箭头`}],variantProps:{箭头图标大小:[`侧屏浮窗展开箭头`,`新手教学弹窗左右切换箭头`]},import:`import { Arrow } from "@/components/game-ui";`,usage:`<Arrow type="tutorial" direction="left" />`,component:`Arrow`,source:`src/components/game-ui/navigation.tsx`,cssClass:`.g-arrow`,tokens:[`--g-gold-arrow`,`--g-gold-arrow-2`],todo:[`箭头为切图，当前用描边箭头近似`]},{id:`page-indicator`,name:`页面指示器`,enName:`PageIndicator`,module:`navigation`,status:`placeholder`,summary:`页面指示器 16×16，分选中和未选中。`,figmaSetIds:[`1:58`],figmaNodeId:`1-58`,figmaUrl:`https://www.figma.com/design/oPQq3Y9yvnggsbfOHPGpur/%E4%BA%A4%E4%BA%92%E7%BB%84%E4%BB%B6?node-id=1-58`,size:{w:16,h:16},variants:[{id:`1:59`,name:`名称=页面指示器, 选中和未选中=未选中`},{id:`1:61`,name:`名称=页面指示器, 选中和未选中=选中`}],variantProps:{名称:[`页面指示器`],选中和未选中:[`未选中`,`选中`]},import:`import { PageIndicator } from "@/components/game-ui";`,usage:`<PageIndicator count={4} current={1} />`,component:`PageIndicator`,source:`src/components/game-ui/navigation.tsx`,cssClass:`.g-page-indicator`,tokens:[],todo:[`圆点选中 / 未选中的颜色与尺寸未被导出，当前为推断`]},{id:`currency-bar`,name:`货币`,enName:`CurrencyBar`,module:`display`,status:`partial`,summary:`货币栏：[货币图标 22×22 + 数值]，内边距 4×8、间距 8，可带「+」按钮与黄点。货币类型：点券 / 金币 / 宝石。`,figmaSetIds:[`1:2882`],figmaNodeId:`1-2882`,figmaUrl:`https://www.figma.com/design/oPQq3Y9yvnggsbfOHPGpur/%E4%BA%A4%E4%BA%92%E7%BB%84%E4%BB%B6?node-id=1-2882`,size:{w:null,h:30},variants:[{id:`1:2889`,name:`货币图标=点券, 有加号和无加号=有加号, 是否有黄点=默认`},{id:`1:2883`,name:`货币图标=金币, 有加号和无加号=有加号, 是否有黄点=默认`},{id:`1:2895`,name:`货币图标=宝石, 有加号和无加号=有加号, 是否有黄点=默认`}],variantProps:{货币图标:[`点券`,`金币`,`宝石`],有加号和无加号:[`有加号`],是否有黄点:[`默认`]},import:`import { CurrencyBar } from "@/components/game-ui";`,usage:`<CurrencyBar type="gold" value={9999} withPlus />`,component:`CurrencyBar`,source:`src/components/game-ui/display.tsx`,cssClass:`.g-currency-bar`,tokens:[`--g-text-primary`],todo:[`「+」按钮的样式未被导出`,`货币图标为美术切图，当前用简笔图形近似`]},{id:`currency-icon`,name:`货币`,enName:`CurrencyIcon`,module:`display`,status:`placeholder`,summary:`货币图标：宝石 / 金币 / token1 / 奥义 / 点券。`,figmaSetIds:[`1:2824`],figmaNodeId:`1-2824`,figmaUrl:`https://www.figma.com/design/oPQq3Y9yvnggsbfOHPGpur/%E4%BA%A4%E4%BA%92%E7%BB%84%E4%BB%B6?node-id=1-2824`,size:{w:22,h:22},variants:[{id:`1:2829`,name:`货币图标类型=宝石`},{id:`1:2833`,name:`货币图标类型=金币`},{id:`1:2837`,name:`货币图标类型=token1`},{id:`1:2841`,name:`货币图标类型=奥义`},{id:`1:2845`,name:`货币图标类型=点券`}],variantProps:{货币图标类型:[`宝石`,`金币`,`token1`,`奥义`,`点券`]},import:`import { CurrencyIcon } from "@/components/game-ui";`,usage:`<CurrencyIcon type="gem" size={22} />`,component:`CurrencyIcon`,source:`src/components/game-ui/display.tsx`,cssClass:`.g-currency-icon`,tokens:[],todo:[`五枚货币图标均为美术切图，需要你提供 SVG / PNG；当前为简笔占位图形`]},{id:`price`,name:`价格`,enName:`Price`,module:`display`,status:`placeholder`,summary:`价格 130×26，含「价格有折扣」变体（现价 + 划线原价）。`,figmaSetIds:[`1:626`],figmaNodeId:`1-626`,figmaUrl:`https://www.figma.com/design/oPQq3Y9yvnggsbfOHPGpur/%E4%BA%A4%E4%BA%92%E7%BB%84%E4%BB%B6?node-id=1-626`,size:{w:130,h:26},variants:[{id:`1:627`,name:`Property 1=价格有折扣`}],variantProps:{"Property 1":[`价格有折扣`]},import:`import { Price } from "@/components/game-ui";`,usage:`<Price value={294} original={527} currency="coupon" />`,component:`Price`,source:`src/components/game-ui/display.tsx`,cssClass:`.g-price`,tokens:[],todo:[`现价与原价的字号、颜色、排布未被导出，当前为推断`]},{id:`mall-tag`,name:`商城标签`,enName:`MallTag`,module:`display`,status:`placeholder`,summary:`商城标签：新 / 倒计时 / 热卖 / 折扣 + 倒计时。`,figmaSetIds:[`1:646`],figmaNodeId:`1-646`,figmaUrl:`https://www.figma.com/design/oPQq3Y9yvnggsbfOHPGpur/%E4%BA%A4%E4%BA%92%E7%BB%84%E4%BB%B6?node-id=1-646`,size:{w:null,h:null},variants:[{id:`1:650`,name:`Property 1=新+倒计时`},{id:`1:647`,name:`Property 1=热卖+倒计时`},{id:`1:653`,name:`Property 1=折扣+倒计时`}],variantProps:{"Property 1":[`新+倒计时`,`热卖+倒计时`,`折扣+倒计时`]},import:`import { MallTag } from "@/components/game-ui";`,usage:`<MallTag type="new" />
<MallTag type="discount" text="-50%" />`,component:`MallTag`,source:`src/components/game-ui/display.tsx`,cssClass:`.g-mall-tag`,tokens:[],todo:[`四种标签的切图、文字与尺寸未被导出，需要你补充；当前仅为占位样式`]},{id:`corner-tag`,name:`角标`,enName:`CornerTag`,module:`display`,status:`partial`,summary:`角标 75×47：热卖标签 59×28（红底）+ 倒计时标签 74×21。`,figmaSetIds:[`1:84`],figmaNodeId:`1-84`,figmaUrl:`https://www.figma.com/design/oPQq3Y9yvnggsbfOHPGpur/%E4%BA%A4%E4%BA%92%E7%BB%84%E4%BB%B6?node-id=1-84`,size:{w:75,h:47},variants:[{id:`1:85`,name:`角标类型=热卖+倒计时`}],variantProps:{角标类型:[`热卖+倒计时`]},import:`import { CornerTag } from "@/components/game-ui";`,usage:`<CornerTag label="热卖" countdown="02:30:00" />`,component:`CornerTag`,source:`src/components/game-ui/display.tsx`,cssClass:`.g-corner-tag`,tokens:[`--g-semantic-danger`],todo:[`热卖标签为红底切图，已用形状近似`,`倒计时标签的底色与字号未被导出`]},{id:`countdown-tag`,name:`倒计时标签`,enName:`CountdownTag`,module:`display`,status:`placeholder`,summary:`倒计时标签 74×21，按天数显示。`,figmaSetIds:[`1:636`],figmaNodeId:`1-636`,figmaUrl:`https://www.figma.com/design/oPQq3Y9yvnggsbfOHPGpur/%E4%BA%A4%E4%BA%92%E7%BB%84%E4%BB%B6?node-id=1-636`,size:{w:74,h:21},variants:[{id:`1:637`,name:`Property 1=天数`}],variantProps:{"Property 1":[`天数`]},import:`import { CountdownTag } from "@/components/game-ui";`,usage:`<CountdownTag days={3} />`,component:`CountdownTag`,source:`src/components/game-ui/display.tsx`,cssClass:`.g-countdown-tag`,tokens:[],todo:[`底色、字号与文案格式（如「剩余3天」）未被导出`]},{id:`yellow-dot`,name:`红点`,enName:`YellowDot`,module:`display`,status:`partial`,summary:`提示黄点（红点）：系统小黄点 36×36、活动侧小黄点 34×34、宝箱、灯泡 40×44、NEW 44×20、数字 48×48（文字 12px #201605）。`,figmaSetIds:[`1:2850`],figmaNodeId:`1-2850`,figmaUrl:`https://www.figma.com/design/oPQq3Y9yvnggsbfOHPGpur/%E4%BA%A4%E4%BA%92%E7%BB%84%E4%BB%B6?node-id=1-2850`,size:{w:48,h:48},variants:[{id:`1:2851`,name:`提示黄点的不同类型=提示黄点, Property 2=系统小黄点`},{id:`1:2853`,name:`提示黄点的不同类型=提示黄点, Property 2=活动侧小黄点`},{id:`1:2855`,name:`提示黄点的不同类型=提示黄点, Property 2=系统宝箱黄点`},{id:`1:2857`,name:`提示黄点的不同类型=提示黄点, Property 2=活动侧宝箱黄点`},{id:`1:2859`,name:`提示黄点的不同类型=提示黄点, Property 2=系统侧灯泡黄点`},{id:`1:2861`,name:`提示黄点的不同类型=提示黄点, Property 2=系统侧NEW黄点`},{id:`1:2863`,name:`提示黄点的不同类型=提示黄点, Property 2=系统侧数字黄点`}],variantProps:{提示黄点的不同类型:[`提示黄点`],"Property 2":[`系统小黄点`,`活动侧小黄点`,`系统宝箱黄点`,`活动侧宝箱黄点`,`系统侧灯泡黄点`,`系统侧NEW黄点`,`系统侧数字黄点`]},import:`import { YellowDot } from "@/components/game-ui";`,usage:`<YellowDot type="number" count={2} />`,component:`YellowDot`,source:`src/components/game-ui/display.tsx`,cssClass:`.g-dot`,tokens:[`--g-gold-point`],todo:[`宝箱 / 灯泡 / NEW / 活动侧黄点的图形未导出，用图标近似`,`数字黄点的底图为切图，当前为金色圆形推断`]},{id:`item-icon`,name:`道具图标 / 道具图标`,enName:`ItemIcon`,module:`display`,status:`partial`,summary:`道具图标：大 110×110（品质条 110×26 + 数量 Bebas 24）；小 81×81（品质条 + 名称 13px #A3BBFF + 数量）。含「造型」与「不可领取」变体。`,figmaSetIds:[`1:4353`,`1:153`],figmaNodeId:`1-4353`,figmaUrl:`https://www.figma.com/design/oPQq3Y9yvnggsbfOHPGpur/%E4%BA%A4%E4%BA%92%E7%BB%84%E4%BB%B6?node-id=1-4353`,size:{w:110,h:110},variants:[{id:`1:4354`,name:`底部文本=无文本, 道具状态=不可领取`},{id:`1:4358`,name:`底部文本=有文本, 道具状态=不可领取`},{id:`1:154`,name:`道具图标=造型`}],variantProps:{底部文本:[`无文本`,`有文本`],道具状态:[`不可领取`],道具图标:[`造型`]},import:`import { ItemIcon } from "@/components/game-ui";`,usage:`<ItemIcon size="large" quality="purple" count={999} />
<ItemIcon size="small" name="道具名称" count={999} locked />`,component:`ItemIcon`,source:`src/components/game-ui/display.tsx`,cssClass:`.g-item-icon`,tokens:[`--g-text-secondary`,`--g-font-num-24`,`--g-quality-purple`],todo:[`道具图为美术资源，用占位块表示`,`「不可领取」状态的具体表现（置灰？锁标？）未被导出`]},{id:`quality-bar`,name:`品质色`,enName:`QualityBar`,module:`display`,status:`partial`,summary:`品质色条 110×26，位于道具图标底部。目前仅有「紫色」变体。`,figmaSetIds:[`1:4337`],figmaNodeId:`1-4337`,figmaUrl:`https://www.figma.com/design/oPQq3Y9yvnggsbfOHPGpur/%E4%BA%A4%E4%BA%92%E7%BB%84%E4%BB%B6?node-id=1-4337`,size:{w:110,h:26},variants:[{id:`1:4342`,name:`品质色=紫色`}],variantProps:{品质色:[`紫色`]},import:`import { QualityBar } from "@/components/game-ui";`,usage:`<QualityBar quality="purple" />`,component:`QualityBar`,source:`src/components/game-ui/display.tsx`,cssClass:`.g-quality-bar`,tokens:[`--g-quality-purple`],todo:[`其余品质（白 / 绿 / 蓝 / 橙 / 红）的颜色需你补充；现有 quality 色值为推断`]},{id:`card`,name:`造型卡面`,enName:`Card`,module:`display`,status:`placeholder`,summary:`造型卡面 170×260。`,figmaSetIds:[`1:150`],figmaNodeId:`1-150`,figmaUrl:`https://www.figma.com/design/oPQq3Y9yvnggsbfOHPGpur/%E4%BA%A4%E4%BA%92%E7%BB%84%E4%BB%B6?node-id=1-150`,size:{w:170,h:260},variants:[{id:`1:151`,name:`不同造型卡面=1`}],variantProps:{不同造型卡面:[`1`]},import:`import { Card } from "@/components/game-ui";`,usage:`<Card />`,component:`Card`,source:`src/components/game-ui/placeholders.tsx`,cssClass:`.g-card`,tokens:[],todo:[`造型卡面为美术切图，需要提供素材`]},{id:`skin-nameplate`,name:`皮肤铭牌`,enName:`SkinNameplate`,module:`display`,status:`placeholder`,summary:`皮肤铭牌：神话 142×79、稀世 77×43。`,figmaSetIds:[`1:79`],figmaNodeId:`1-79`,figmaUrl:`https://www.figma.com/design/oPQq3Y9yvnggsbfOHPGpur/%E4%BA%A4%E4%BA%92%E7%BB%84%E4%BB%B6?node-id=1-79`,size:{w:142,h:79},variants:[{id:`1:80`,name:`皮肤类型=神话`},{id:`1:82`,name:`皮肤类型=稀世`}],variantProps:{皮肤类型:[`神话`,`稀世`]},import:`import { SkinNameplate } from "@/components/game-ui";`,usage:`<SkinNameplate type="myth" />`,component:`SkinNameplate`,source:`src/components/game-ui/placeholders.tsx`,cssClass:`.g-nameplate`,tokens:[],todo:[`铭牌为美术切图，需要提供素材`]},{id:`download-progress`,name:`下载进度`,enName:`DownloadProgress`,module:`display`,status:`partial`,summary:`资源下载进度 185×121：未下载（图标 82×82 + 资源大小数值）、下载中（进度环 83×83 + 描述 185×21）。`,figmaSetIds:[`1:161`],figmaNodeId:`1-161`,figmaUrl:`https://www.figma.com/design/oPQq3Y9yvnggsbfOHPGpur/%E4%BA%A4%E4%BA%92%E7%BB%84%E4%BB%B6?node-id=1-161`,size:{w:185,h:121},variants:[{id:`1:162`,name:`状态=未下载`},{id:`1:169`,name:`状态=下载中`}],variantProps:{状态:[`未下载`,`下载中`]},import:`import { DownloadProgress } from "@/components/game-ui";`,usage:`<DownloadProgress state="downloading" percent={62} text="12.5MB" />`,component:`DownloadProgress`,source:`src/components/game-ui/display.tsx`,cssClass:`.g-download`,tokens:[`--g-primary-check`],todo:[`进度环 83×83 的底色与中心文字未被导出`,`下载图标的蓝色箭头为切图，已用矢量近似`]},{id:`caption`,name:`描述`,enName:`Caption`,module:`display`,status:`partial`,summary:`描述文本 185×21，语言：英文。`,figmaSetIds:[`1:5644`],figmaNodeId:`1-5644`,figmaUrl:`https://www.figma.com/design/oPQq3Y9yvnggsbfOHPGpur/%E4%BA%A4%E4%BA%92%E7%BB%84%E4%BB%B6?node-id=1-5644`,size:{w:185,h:21},variants:[{id:`1:5645`,name:`语言=英文`}],variantProps:{语言:[`英文`]},import:`import { Caption } from "@/components/game-ui";`,usage:`<Caption>Resource pack</Caption>`,component:`Caption`,source:`src/components/game-ui/display.tsx`,cssClass:`.g-caption`,tokens:[`--g-text-tertiary`],todo:[`字号与颜色未被导出，当前为 14px #808CCD 推断`]},{id:`item-frame`,name:`ITEM-FRAME-001`,enName:`ItemFrame`,module:`display`,status:`partial`,summary:`ITEM-FRAME-001 道具格 36×36，圆角 2.25，底色 #0B0D2C，细描边。属性：Size=48、Quality、Content=Head/Icon。`,figmaSetIds:[`1:1556`],figmaNodeId:`1-1556`,figmaUrl:`https://www.figma.com/design/oPQq3Y9yvnggsbfOHPGpur/%E4%BA%A4%E4%BA%92%E7%BB%84%E4%BB%B6?node-id=1-1556`,size:{w:36,h:36},variants:[{id:`1:2576`,name:`Size=48, Quality=Default, Content=Head`},{id:`1:2583`,name:`Size=48, Quality=Default, Content=Icon`}],variantProps:{Size:[`48`],Quality:[`Default`],Content:[`Head`,`Icon`]},import:`import { ItemFrame } from "@/components/game-ui";`,usage:`<ItemFrame quality="purple" />`,component:`ItemFrame`,source:`src/components/game-ui/placeholders.tsx`,cssClass:`.g-item-frame`,tokens:[`--g-bg-panel`,`--g-radius-item`],todo:[`Quality（品质）各档对应的描边色未被导出`,`Content=Head / Icon 的内容样式未被导出`]},{id:`avatar-status`,name:`组件/控件/头像状态`,enName:`AvatarStatus`,module:`identity`,status:`placeholder`,summary:`头像状态 75×75：在线 / 变灰。`,figmaSetIds:[`1:13`],figmaNodeId:`1-13`,figmaUrl:`https://www.figma.com/design/oPQq3Y9yvnggsbfOHPGpur/%E4%BA%A4%E4%BA%92%E7%BB%84%E4%BB%B6?node-id=1-13`,size:{w:75,h:75},variants:[{id:`1:14`,name:`状态=变灰`},{id:`1:16`,name:`状态=在线`}],variantProps:{状态:[`变灰`,`在线`]},import:`import { AvatarStatus } from "@/components/game-ui";`,usage:`<AvatarStatus online />`,component:`AvatarStatus`,source:`src/components/game-ui/placeholders.tsx`,cssClass:`.g-avatar-status`,tokens:[],todo:[`在线状态标的样式未被导出；头像为美术资源`]},{id:`avatar-frame`,name:`元素/图标/头像框 / 头像框`,enName:`AvatarFrame`,module:`identity`,status:`placeholder`,summary:`头像框：96×96（灰色）、83×83、97×97 三种。`,figmaSetIds:[`1:18`,`1:1113`],figmaNodeId:`1-18`,figmaUrl:`https://www.figma.com/design/oPQq3Y9yvnggsbfOHPGpur/%E4%BA%A4%E4%BA%92%E7%BB%84%E4%BB%B6?node-id=1-18`,size:{w:96,h:96},variants:[{id:`1:19`,name:`Property 1=灰色`},{id:`1:21`,name:`Property 1=Frame 629`},{id:`1:23`,name:`Property 1=Frame 547`},{id:`1:1157`,name:`Property 1=Frame 557`}],variantProps:{"Property 1":[`灰色`,`Frame 629`,`Frame 547`,`Frame 557`]},import:`import { AvatarFrame } from "@/components/game-ui";`,usage:`<AvatarFrame variant="gray" />`,component:`AvatarFrame`,source:`src/components/game-ui/placeholders.tsx`,cssClass:`.g-avatar-frame`,tokens:[],todo:[`头像框为美术切图，需要提供素材`]},{id:`avatar`,name:`元素/图标/头像`,enName:`Avatar`,module:`identity`,status:`placeholder`,summary:`头像占位组件。`,figmaSetIds:[`1:716`],figmaNodeId:`1-716`,figmaUrl:`https://www.figma.com/design/oPQq3Y9yvnggsbfOHPGpur/%E4%BA%A4%E4%BA%92%E7%BB%84%E4%BB%B6?node-id=1-716`,size:{w:96,h:96},variants:[{id:`1:995`,name:`Property 1=valorpass419`}],variantProps:{"Property 1":[`valorpass419`]},import:`import { Avatar } from "@/components/game-ui";`,usage:`<Avatar />`,component:`Avatar`,source:`src/components/game-ui/placeholders.tsx`,cssClass:`.g-avatar`,tokens:[],todo:[`头像图为美术资源，需要提供素材`]},{id:`rank-frame`,name:`元素/图标/段位框`,enName:`RankFrame`,module:`identity`,status:`placeholder`,summary:`段位框，9 个尺寸约 305×462 至 357×485。`,figmaSetIds:[`1:25`],figmaNodeId:`1-25`,figmaUrl:`https://www.figma.com/design/oPQq3Y9yvnggsbfOHPGpur/%E4%BA%A4%E4%BA%92%E7%BB%84%E4%BB%B6?node-id=1-25`,size:{w:357,h:483},variants:[{id:`1:26`,name:`Property 1=Frame 697`},{id:`1:28`,name:`Property 1=Frame 698`},{id:`1:30`,name:`Property 1=Frame 699`},{id:`1:32`,name:`Property 1=Frame 700`},{id:`1:35`,name:`Property 1=Frame 701`},{id:`1:37`,name:`Property 1=Frame 702`},{id:`1:39`,name:`Property 1=Frame 703`},{id:`1:41`,name:`Property 1=Frame 704`},{id:`1:43`,name:`Property 1=Frame 705`}],variantProps:{"Property 1":[`Frame 697`,`Frame 698`,`Frame 699`,`Frame 700`,`Frame 701`,`Frame 702`,`Frame 703`,`Frame 704`,`Frame 705`]},import:`import { RankFrame } from "@/components/game-ui";`,usage:`<RankFrame />`,component:`RankFrame`,source:`src/components/game-ui/placeholders.tsx`,cssClass:`.g-rank-frame`,tokens:[],todo:[`段位框为美术切图，需要提供素材`]},{id:`summon-skill`,name:`元素/图标/召唤师技能`,enName:`SummonSkill`,module:`identity`,status:`placeholder`,summary:`召唤师技能图标，10 个。`,figmaSetIds:[`1:693`],figmaNodeId:`1-693`,figmaUrl:`https://www.figma.com/design/oPQq3Y9yvnggsbfOHPGpur/%E4%BA%A4%E4%BA%92%E7%BB%84%E4%BB%B6?node-id=1-693`,size:{w:80,h:80},variants:[{id:`1:694`,name:`Property 1=Default`},{id:`1:696`,name:`Property 1=Default`},{id:`1:698`,name:`Property 1=Default`},{id:`1:700`,name:`Property 1=Default`},{id:`1:702`,name:`Property 1=Default`},{id:`1:704`,name:`Property 1=Default`},{id:`1:706`,name:`Property 1=Default`},{id:`1:708`,name:`Property 1=Default`},{id:`1:710`,name:`Property 1=Default`},{id:`1:712`,name:`Property 1=Default`}],variantProps:{"Property 1":[`Default`]},import:`import { SummonSkill } from "@/components/game-ui";`,usage:`<SummonSkill />`,component:`SummonSkill`,source:`src/components/game-ui/placeholders.tsx`,cssClass:`.g-summon-skill`,tokens:[],todo:[`召唤师技能图标为美术切图，需要提供素材`]},{id:`team-avatar`,name:`组队房间头像`,enName:`TeamAvatar`,module:`identity`,status:`placeholder`,summary:`组队房间头像：位置为空 / 房主 110×151 / 队员 160×177。`,figmaSetIds:[`1:88`],figmaNodeId:`1-88`,figmaUrl:`https://www.figma.com/design/oPQq3Y9yvnggsbfOHPGpur/%E4%BA%A4%E4%BA%92%E7%BB%84%E4%BB%B6?node-id=1-88`,size:{w:160,h:177},variants:[{id:`1:89`,name:`玩家身份和空置情况=位置为空`},{id:`1:93`,name:`玩家身份和空置情况=房主`},{id:`1:100`,name:`玩家身份和空置情况=队员`}],variantProps:{玩家身份和空置情况:[`位置为空`,`房主`,`队员`]},import:`import { TeamAvatar } from "@/components/game-ui";`,usage:`<TeamAvatar role="member" />`,component:`TeamAvatar`,source:`src/components/game-ui/placeholders.tsx`,cssClass:`.g-team-avatar`,tokens:[],todo:[`内部结构未被导出，需要补充头像、等级、身份标的布局`]},{id:`team-info`,name:`组队房间信息`,enName:`TeamInfo`,module:`identity`,status:`placeholder`,summary:`组队房间信息：配对中 / 离线 / 在线 败方MVP 235×75 / 在线 胜方MVP 241×73。`,figmaSetIds:[`1:108`],figmaNodeId:`1-108`,figmaUrl:`https://www.figma.com/design/oPQq3Y9yvnggsbfOHPGpur/%E4%BA%A4%E4%BA%92%E7%BB%84%E4%BB%B6?node-id=1-108`,size:{w:241,h:73},variants:[{id:`1:109`,name:`玩家在线状态=配对中`},{id:`1:117`,name:`玩家在线状态=离线`},{id:`1:124`,name:`玩家在线状态=在线 败方MVP`},{id:`1:137`,name:`玩家在线状态=在线 胜方MVP`}],variantProps:{玩家在线状态:[`配对中`,`离线`,`在线 败方MVP`,`在线 胜方MVP`]},import:`import { TeamInfo } from "@/components/game-ui";`,usage:`<TeamInfo state="online" mvp="win" />`,component:`TeamInfo`,source:`src/components/game-ui/placeholders.tsx`,cssClass:`.g-team-info`,tokens:[],todo:[`内部结构未被导出，需要补充昵称、段位、MVP 标的布局`]},{id:`toast`,name:`toast提示`,enName:`Toast`,module:`feedback`,status:`partial`,summary:`Toast 提示 1137 宽：一行 102 / 两行 135 / 三行 165，内边距 39/36/38，文字 22px #D1C39C，居中。`,figmaSetIds:[`1:2765`],figmaNodeId:`1-2765`,figmaUrl:`https://www.figma.com/design/oPQq3Y9yvnggsbfOHPGpur/%E4%BA%A4%E4%BA%92%E7%BB%84%E4%BB%B6?node-id=1-2765`,size:{w:1137,h:102},variants:[{id:`1:2766`,name:`toast提示的三种情况=一行`},{id:`1:2768`,name:`toast提示的三种情况=两行`},{id:`1:2770`,name:`toast提示的三种情况=三行`}],variantProps:{toast提示的三种情况:[`一行`,`两行`,`三行`]},import:`import { Toast } from "@/components/game-ui";`,usage:`<Toast>资源优先下载中，下载成功后方可查看</Toast>`,component:`Toast`,source:`src/components/game-ui/feedback.tsx`,cssClass:`.g-toast`,tokens:[`--g-bg-toast`,`--g-text-gold-soft`,`--g-font-subtitle-22`],todo:[`背景为 1137 宽切图，已用横向渐变近似`,`显示时长与出现 / 消失动效未定义`]},{id:`tip`,name:`Tip`,enName:`Tip`,module:`feedback`,status:`done`,summary:`小提示：高 30，底色 rgba(13,14,44,.95)，描边 2px #353594，圆角 2，内边距 10×34，文字 18px #C8D4FF，带投影。`,figmaSetIds:[`1:2741`],figmaNodeId:`1-2741`,figmaUrl:`https://www.figma.com/design/oPQq3Y9yvnggsbfOHPGpur/%E4%BA%A4%E4%BA%92%E7%BB%84%E4%BB%B6?node-id=1-2741`,size:{w:null,h:30},variants:[],variantProps:{},import:`import { Tip } from "@/components/game-ui";`,usage:`<Tip>描述文本</Tip>`,component:`Tip`,source:`src/components/game-ui/feedback.tsx`,cssClass:`.g-tip`,tokens:[`--g-border-tip`,`--g-text-tip`,`--g-pad-tip`],todo:[]},{id:`loading`,name:`加载中`,enName:`Loading`,module:`feedback`,status:`partial`,summary:`加载中 158×158，可带 24px 描述文字 #8D9CDC（整体 158×208）。`,figmaSetIds:[`1:4749`],figmaNodeId:`1-4749`,figmaUrl:`https://www.figma.com/design/oPQq3Y9yvnggsbfOHPGpur/%E4%BA%A4%E4%BA%92%E7%BB%84%E4%BB%B6?node-id=1-4749`,size:{w:158,h:158},variants:[{id:`1:4750`,name:`是否有文本=没有文本`},{id:`1:4754`,name:`是否有文本=有文本`}],variantProps:{是否有文本:[`没有文本`,`有文本`]},import:`import { Loading } from "@/components/game-ui";`,usage:`<Loading text="加载中" />`,component:`Loading`,source:`src/components/game-ui/feedback.tsx`,cssClass:`.g-loading`,tokens:[`--g-text-loading`],todo:[`加载动画图形未被导出，当前用旋转环近似`]},{id:`empty`,name:`空状态`,enName:`EmptyState`,module:`feedback`,status:`partial`,summary:`空状态 152×171（插图 144×108），分有文本 / 无文本。`,figmaSetIds:[`1:4330`],figmaNodeId:`1-4330`,figmaUrl:`https://www.figma.com/design/oPQq3Y9yvnggsbfOHPGpur/%E4%BA%A4%E4%BA%92%E7%BB%84%E4%BB%B6?node-id=1-4330`,size:{w:152,h:171},variants:[{id:`1:4333`,name:`Property 1=有文本`},{id:`1:4331`,name:`Property 1=无文本`}],variantProps:{"Property 1":[`有文本`,`无文本`]},import:`import { EmptyState } from "@/components/game-ui";`,usage:`<EmptyState text="暂无数据" />`,component:`EmptyState`,source:`src/components/game-ui/feedback.tsx`,cssClass:`.g-empty`,tokens:[],todo:[`空状态插图 144×108 未导出；文本字号与颜色未导出`]},{id:`close`,name:`关闭`,enName:`CloseButton`,module:`feedback`,status:`done`,summary:`关闭按钮：小 21×21（白色叉号）、大 47×47（金色叉号 #A68F5E）。`,figmaSetIds:[`1:5625`],figmaNodeId:`1-5625`,figmaUrl:`https://www.figma.com/design/oPQq3Y9yvnggsbfOHPGpur/%E4%BA%A4%E4%BA%92%E7%BB%84%E4%BB%B6?node-id=1-5625`,size:{w:47,h:47},variants:[{id:`1:5626`,name:`关闭图标大小=小按钮`},{id:`1:5628`,name:`关闭图标大小=大按钮`}],variantProps:{关闭图标大小:[`小按钮`,`大按钮`]},import:`import { CloseButton } from "@/components/game-ui";`,usage:`<CloseButton size="large" onClick={fn} />`,component:`CloseButton`,source:`src/components/game-ui/feedback.tsx`,cssClass:`.g-close`,tokens:[`--g-gold-close`],todo:[]},{id:`dialog`,name:`通用弹窗 / 通用弹窗`,enName:`Dialog`,module:`overlays`,status:`partial`,summary:`通用弹窗（按底板分三级）：S 786×403、M 786×518、L 1154×630。在 1280×720 窄屏中的位置已记录。`,figmaSetIds:[`1:4826`,`1:5214`],figmaNodeId:`1-4826`,figmaUrl:`https://www.figma.com/design/oPQq3Y9yvnggsbfOHPGpur/%E4%BA%A4%E4%BA%92%E7%BB%84%E4%BB%B6?node-id=1-4826`,size:{w:786,h:403},variants:[{id:`1:4827`,name:`通用弹窗底板=三级通用弹窗-S`},{id:`1:4839`,name:`通用弹窗底板=二级通用弹窗-M`},{id:`1:4831`,name:`通用弹窗底板=一级通用弹窗-L`},{id:`1:5215`,name:`Property 1=三级通用弹窗底板`},{id:`1:5218`,name:`Property 1=二级通用弹窗底板`},{id:`1:5221`,name:`Property 1=一级通用弹窗底板`}],variantProps:{通用弹窗底板:[`三级通用弹窗-S`,`二级通用弹窗-M`,`一级通用弹窗-L`],"Property 1":[`三级通用弹窗底板`,`二级通用弹窗底板`,`一级通用弹窗底板`]},import:`import { Dialog } from "@/components/game-ui";`,usage:`<Dialog size="m" title="提示" footer={<><GameButton level={2} color="blue">取消</GameButton><GameButton level={2} color="yellow">确定</GameButton></>}>
  内容
</Dialog>`,component:`Dialog`,source:`src/components/game-ui/overlays.tsx`,cssClass:`.g-dialog`,tokens:[`--g-bg-dialog`,`--g-border-dropdown`,`--g-font-title-28`],todo:[`弹窗底板的边框与底纹为切图（CMP-BASEPLATE），内部结构未被导出，当前为推断布局`,`标题、正文、按钮区的间距需要核对`,`出现 / 关闭动效未定义`]},{id:`dialog-s`,name:`三级通用弹窗S`,enName:`DialogS`,module:`overlays`,status:`partial`,summary:`三级通用弹窗 S 786×403，常用类型：两个按钮右上角无关闭按钮、单个按钮有勾选、类型 5。`,figmaSetIds:[`1:5052`],figmaNodeId:`1-5052`,figmaUrl:`https://www.figma.com/design/oPQq3Y9yvnggsbfOHPGpur/%E4%BA%A4%E4%BA%92%E7%BB%84%E4%BB%B6?node-id=1-5052`,size:{w:786,h:403},variants:[{id:`1:5063`,name:`弹窗常用类型=两个按钮右上角无关闭按钮`},{id:`1:5069`,name:`弹窗常用类型=单个按钮有勾选`},{id:`1:5074`,name:`弹窗常用类型=弹窗常用类型5`}],variantProps:{弹窗常用类型:[`两个按钮右上角无关闭按钮`,`单个按钮有勾选`,`弹窗常用类型5`]},import:`import { DialogS } from "@/components/game-ui";`,usage:`<DialogS variant="single-with-check" title="提示">内容</DialogS>`,component:`DialogS`,source:`src/components/game-ui/overlays.tsx`,cssClass:`.g-dialog.g-dialog--s`,tokens:[],todo:[`「单个按钮有勾选」中勾选框的文案与位置未被导出`,`「弹窗常用类型 5」的内容需要你说明`]},{id:`dialog-m`,name:`二级通用弹窗-M`,enName:`DialogM`,module:`overlays`,status:`partial`,summary:`二级通用弹窗 M 786×518，常用类型：单个按钮、两个按钮、购买道具、规则弹窗。`,figmaSetIds:[`1:4843`],figmaNodeId:`1-4843`,figmaUrl:`https://www.figma.com/design/oPQq3Y9yvnggsbfOHPGpur/%E4%BA%A4%E4%BA%92%E7%BB%84%E4%BB%B6?node-id=1-4843`,size:{w:786,h:518},variants:[{id:`1:4844`,name:`弹窗常用类型=单个按钮`},{id:`1:4848`,name:`弹窗常用类型=两个按钮`},{id:`1:4854`,name:`弹窗常用类型=购买道具`},{id:`1:4872`,name:`弹窗常用类型=规则弹窗`}],variantProps:{弹窗常用类型:[`单个按钮`,`两个按钮`,`购买道具`,`规则弹窗`]},import:`import { DialogM } from "@/components/game-ui";`,usage:`<DialogM variant="two-buttons" title="确认购买">内容</DialogM>`,component:`DialogM`,source:`src/components/game-ui/overlays.tsx`,cssClass:`.g-dialog.g-dialog--m`,tokens:[],todo:[`「购买道具」类型的内部布局（道具、价格、按钮）未被导出`]},{id:`dialog-l`,name:`通用弹窗`,enName:`DialogL`,module:`overlays`,status:`partial`,summary:`一级通用弹窗 L 1154×630 的两种布局：有侧栏、顶部有横向导航。`,figmaSetIds:[`1:5231`],figmaNodeId:`1-5231`,figmaUrl:`https://www.figma.com/design/oPQq3Y9yvnggsbfOHPGpur/%E4%BA%A4%E4%BA%92%E7%BB%84%E4%BB%B6?node-id=1-5231`,size:{w:1154,h:630},variants:[{id:`1:5232`,name:`大弹窗名称=一级通用弹窗-L, 弹窗内不同布局=有侧栏`},{id:`1:5241`,name:`大弹窗名称=一级通用弹窗-L, 弹窗内不同布局=顶部有横向导航`}],variantProps:{大弹窗名称:[`一级通用弹窗-L`],弹窗内不同布局:[`有侧栏`,`顶部有横向导航`]},import:`import { DialogL } from "@/components/game-ui";`,usage:`<DialogL layout="sidebar" title="活动" sidebar={[{ key: "a", label: "页签一" }]}>
  内容
</DialogL>`,component:`DialogL`,source:`src/components/game-ui/overlays.tsx`,cssClass:`.g-dialog.g-dialog--l`,tokens:[],todo:[`侧栏与顶部横向导航的尺寸与内容未被导出，当前复用二级导航 / 横向导航组件`]},{id:`rules-dialog`,name:`规则弹窗`,enName:`RulesDialog`,module:`overlays`,status:`partial`,summary:`规则弹窗 1280×720，显示内容：双页签-规则、活动规则、双页签-教程。`,figmaSetIds:[`1:5262`],figmaNodeId:`1-5262`,figmaUrl:`https://www.figma.com/design/oPQq3Y9yvnggsbfOHPGpur/%E4%BA%A4%E4%BA%92%E7%BB%84%E4%BB%B6?node-id=1-5262`,size:{w:1280,h:720},variants:[{id:`1:5281`,name:`显示内容=双页签-规则`},{id:`1:5292`,name:`显示内容=活动规则`},{id:`1:5263`,name:`显示内容=双页签-教程`}],variantProps:{显示内容:[`双页签-规则`,`活动规则`,`双页签-教程`]},import:`import { RulesDialog } from "@/components/game-ui";`,usage:`<RulesDialog tabs={["规则", "教程"]} active="规则">规则正文</RulesDialog>`,component:`RulesDialog`,source:`src/components/game-ui/overlays.tsx`,cssClass:`.g-rules`,tokens:[],todo:[`正文区域的高度、滚动条样式、字号未被导出`]},{id:`full-dialog`,name:`通屏弹窗`,enName:`FullDialog`,module:`overlays`,status:`placeholder`,summary:`通屏弹窗：窄屏，单个标题 + 两个按钮。`,figmaSetIds:[`1:4875`],figmaNodeId:`1-4875`,figmaUrl:`https://www.figma.com/design/oPQq3Y9yvnggsbfOHPGpur/%E4%BA%A4%E4%BA%92%E7%BB%84%E4%BB%B6?node-id=1-4875`,size:{w:1280,h:720},variants:[{id:`1:4960`,name:`是否宽屏窄屏=窄屏, 标题和按钮数量=单个标题+两个按钮`}],variantProps:{是否宽屏窄屏:[`窄屏`],标题和按钮数量:[`单个标题+两个按钮`]},import:`import { FullDialog } from "@/components/game-ui";`,usage:`<FullDialog title="标题" />`,component:`FullDialog`,source:`src/components/game-ui/overlays.tsx`,cssClass:`.g-full-dialog`,tokens:[],todo:[`该组件没有被导出内部结构，需要你补充布局说明`]},{id:`activity-dialog`,name:`活动专属弹窗`,enName:`ActivityDialog`,module:`overlays`,status:`placeholder`,summary:`活动专属弹窗：窄屏，规则 / 教学。`,figmaSetIds:[`1:5182`],figmaNodeId:`1-5182`,figmaUrl:`https://www.figma.com/design/oPQq3Y9yvnggsbfOHPGpur/%E4%BA%A4%E4%BA%92%E7%BB%84%E4%BB%B6?node-id=1-5182`,size:{w:1280,h:720},variants:[{id:`1:5186`,name:`宽屏和窄屏=窄屏, 教学和规则=规则`}],variantProps:{宽屏和窄屏:[`窄屏`],教学和规则:[`规则`]},import:`import { ActivityDialog } from "@/components/game-ui";`,usage:`<ActivityDialog section="rules" />`,component:`ActivityDialog`,source:`src/components/game-ui/overlays.tsx`,cssClass:`.g-activity-dialog`,tokens:[],todo:[`内部结构未被导出，需要你补充布局说明`]},{id:`tutorial-dialog`,name:`TutorialDialog`,enName:`TutorialDialog`,module:`overlays`,status:`placeholder`,summary:`新手教学弹窗 1057×657，圆角 8/8/0/0，位于窄屏 (112, 32)。`,figmaSetIds:[`1:5200`],figmaNodeId:`1-5200`,figmaUrl:`https://www.figma.com/design/oPQq3Y9yvnggsbfOHPGpur/%E4%BA%A4%E4%BA%92%E7%BB%84%E4%BB%B6?node-id=1-5200`,size:{w:1057,h:657},variants:[],variantProps:{},import:`import { TutorialDialog } from "@/components/game-ui";`,usage:`<TutorialDialog>教学内容</TutorialDialog>`,component:`TutorialDialog`,source:`src/components/game-ui/overlays.tsx`,cssClass:`.g-tutorial`,tokens:[],todo:[`内部结构（插图、左右切换箭头、分页指示器）未被导出，当前为推断`]},{id:`mask`,name:`遮罩`,enName:`Mask`,module:`overlays`,status:`done`,summary:`遮罩：宽屏 1560×720、窄屏 1280×720，深蓝紫纵向渐变。`,figmaSetIds:[`1:4820`],figmaNodeId:`1-4820`,figmaUrl:`https://www.figma.com/design/oPQq3Y9yvnggsbfOHPGpur/%E4%BA%A4%E4%BA%92%E7%BB%84%E4%BB%B6?node-id=1-4820`,size:{w:1280,h:720},variants:[{id:`1:4823`,name:`宽屏和窄屏=窄屏`},{id:`1:4821`,name:`宽屏和窄屏=宽屏`}],variantProps:{宽屏和窄屏:[`窄屏`,`宽屏`]},import:`import { Mask } from "@/components/game-ui";`,usage:`<Mask width={1280} height={720} />`,component:`Mask`,source:`src/components/game-ui/overlays.tsx`,cssClass:`.g-mask`,tokens:[`--g-bg-overlay`],todo:[]},{id:`share`,name:`分享`,enName:`Share`,module:`overlays`,status:`placeholder`,summary:`分享：窄屏-系统分享弹窗、窄屏-活动分享弹窗，1278×720。`,figmaSetIds:[`1:445`],figmaNodeId:`1-445`,figmaUrl:`https://www.figma.com/design/oPQq3Y9yvnggsbfOHPGpur/%E4%BA%A4%E4%BA%92%E7%BB%84%E4%BB%B6?node-id=1-445`,size:{w:1278,h:720},variants:[{id:`1:470`,name:`活动和系统弹窗分享类型=窄屏-系统分享弹窗`},{id:`1:523`,name:`活动和系统弹窗分享类型=窄屏-活动分享弹窗`}],variantProps:{活动和系统弹窗分享类型:[`窄屏-系统分享弹窗`,`窄屏-活动分享弹窗`]},import:`import { Share } from "@/components/game-ui";`,usage:`<Share variant="system" />`,component:`Share`,source:`src/components/game-ui/overlays.tsx`,cssClass:`.g-share`,tokens:[],todo:[`内部分享按钮、标题、底板均为切图且未导出，需要补充`]},{id:`story-overlay`,name:`剧情对话-浮层`,enName:`StoryOverlay`,module:`overlays`,status:`partial`,summary:`剧情对话浮层 1280×720：单人、双人左、双人右。`,figmaSetIds:[`1:5302`],figmaNodeId:`1-5302`,figmaUrl:`https://www.figma.com/design/oPQq3Y9yvnggsbfOHPGpur/%E4%BA%A4%E4%BA%92%E7%BB%84%E4%BB%B6?node-id=1-5302`,size:{w:1280,h:720},variants:[{id:`1:5315`,name:`Property 1=单人`},{id:`1:5303`,name:`Property 1=双人左`},{id:`1:5327`,name:`Property 1=双人右`}],variantProps:{"Property 1":[`单人`,`双人左`,`双人右`]},import:`import { StoryOverlay } from "@/components/game-ui";`,usage:`<StoryOverlay layout="single" speaker="旁白" text="……" />`,component:`StoryOverlay`,source:`src/components/game-ui/overlays.tsx`,cssClass:`.g-story`,tokens:[`--g-bg-panel`,`--g-border-bubble`],todo:[`对话底板为切图，未还原；人物立绘为美术资源`,`说话人名、正文的字号未被导出`]},{id:`story-bubble`,name:`剧情对话-气泡`,enName:`StoryBubble`,module:`overlays`,status:`partial`,summary:`剧情对话气泡：单人、双人左、双人右。`,figmaSetIds:[`1:5339`],figmaNodeId:`1-5339`,figmaUrl:`https://www.figma.com/design/oPQq3Y9yvnggsbfOHPGpur/%E4%BA%A4%E4%BA%92%E7%BB%84%E4%BB%B6?node-id=1-5339`,size:{w:null,h:null},variants:[{id:`1:5364`,name:`人物=双人右`},{id:`1:5340`,name:`人物=单人`},{id:`1:5352`,name:`人物=双人左`}],variantProps:{人物:[`双人右`,`单人`,`双人左`]},import:`import { StoryBubble } from "@/components/game-ui";`,usage:`<StoryBubble side="left" speaker="角色名" text="……" />`,component:`StoryBubble`,source:`src/components/game-ui/overlays.tsx`,cssClass:`.g-story-bubble`,tokens:[`--g-border-bubble`,`--g-border-bubble-2`],todo:[`气泡底图为切图（Common_Bg_Bubble 52×28 / 272×102），已用深底 + 蓝描边近似`]},{id:`reward`,name:`恭喜获得-窄屏`,enName:`RewardDialog`,module:`overlays`,status:`partial`,summary:`恭喜获得-窄屏 1280×720：标题「恭喜」（38px 粗体）、奖励展示、「共获得 N 个奖励」24px、按钮；分一个按钮 / 点击空白处继续，1 个 / 10 个奖励。`,figmaSetIds:[`1:4107`],figmaNodeId:`1-4107`,figmaUrl:`https://www.figma.com/design/oPQq3Y9yvnggsbfOHPGpur/%E4%BA%A4%E4%BA%92%E7%BB%84%E4%BB%B6?node-id=1-4107`,size:{w:1280,h:720},variants:[{id:`1:4243`,name:`按钮数量和点击空白处继续=一个按钮, 奖励数量=1个奖励`},{id:`1:4250`,name:`按钮数量和点击空白处继续=点击空白处继续, 奖励数量=1个奖励`},{id:`1:4108`,name:`按钮数量和点击空白处继续=一个按钮, 奖励数量=10个奖励`}],variantProps:{按钮数量和点击空白处继续:[`一个按钮`,`点击空白处继续`],奖励数量:[`1个奖励`,`10个奖励`]},import:`import { RewardDialog } from "@/components/game-ui";`,usage:`<RewardDialog count={1} continueOnClick />`,component:`RewardDialog`,source:`src/components/game-ui/overlays.tsx`,cssClass:`.g-reward`,tokens:[`--g-font-display-38`,`--g-font-body-24`],todo:[`背景与奖励展示区为切图 / 美术资源，未还原`,`标题「恭喜」的颜色与描边效果未被导出`]},{id:`reward-item`,name:`恭喜获得奖励`,enName:`RewardItem`,module:`overlays`,status:`placeholder`,summary:`恭喜获得奖励展示单元（英雄 3 等）。`,figmaSetIds:[`1:3943`],figmaNodeId:`1-3943`,figmaUrl:`https://www.figma.com/design/oPQq3Y9yvnggsbfOHPGpur/%E4%BA%A4%E4%BA%92%E7%BB%84%E4%BB%B6?node-id=1-3943`,size:{w:null,h:null},variants:[{id:`1:3992`,name:`Property 1=英雄3, Property 2=默认`}],variantProps:{"Property 1":[`英雄3`],"Property 2":[`默认`]},import:`import { RewardItem } from "@/components/game-ui";`,usage:`<RewardItem />`,component:`RewardItem`,source:`src/components/game-ui/placeholders.tsx`,cssClass:`.g-reward-item`,tokens:[],todo:[`为美术资源，需要提供素材`]},{id:`title-button`,name:`标题-按钮`,enName:`TitleButton`,module:`overlays`,status:`partial`,summary:`标题右侧小按钮 46×26（如「设置」）：图标 24×24 + 气泡 40×28（圆角 15），可显示黄点。`,figmaSetIds:[`1:5399`],figmaNodeId:`1-5399`,figmaUrl:`https://www.figma.com/design/oPQq3Y9yvnggsbfOHPGpur/%E4%BA%A4%E4%BA%92%E7%BB%84%E4%BB%B6?node-id=1-5399`,size:{w:46,h:26},variants:[{id:`1:5443`,name:`Property 1=设置`}],variantProps:{"Property 1":[`设置`]},import:`import { TitleButton } from "@/components/game-ui";`,usage:`<TitleButton icon={<Settings />} label="设置" showDot />`,component:`TitleButton`,source:`src/components/game-ui/overlays.tsx`,cssClass:`.g-title-button`,tokens:[],todo:[`气泡 40×28 的底色与文字样式未被导出，图标为切图`]},{id:`screen-layout`,name:`界面布局`,enName:`ScreenLayout`,module:`templates`,status:`done`,summary:`界面布局尺寸：窄屏 1280×720、宽屏 1560×720；通用背景画板 1660×1024，窄屏下居中溢出裁切（偏移 -211,-152）。`,figmaSetIds:[`1:63`],figmaNodeId:`1-63`,figmaUrl:`https://www.figma.com/design/oPQq3Y9yvnggsbfOHPGpur/%E4%BA%A4%E4%BA%92%E7%BB%84%E4%BB%B6?node-id=1-63`,size:{w:1280,h:720},variants:[{id:`1:64`,name:`界面布局的4种尺寸=1280*720`},{id:`1:67`,name:`界面布局的4种尺寸=1560*720`}],variantProps:{界面布局的4种尺寸:[`1280*720`,`1560*720`]},import:`import { Screen } from "@/components/game-ui";`,usage:`<Screen width={1280} height={720}>…</Screen>`,component:`Screen`,source:`src/components/game-ui/overlays.tsx`,cssClass:`.g-screen`,tokens:[],todo:[`另有「界面布局的 4 种尺寸」说法，目前只导出 2 种，其余 2 种需你补充`]},{id:`base-layout`,name:`基础布局`,enName:`BaseLayout`,module:`templates`,status:`placeholder`,summary:`基础布局 1278×720：窄屏 + 通用背景。`,figmaSetIds:[`1:394`],figmaNodeId:`1-394`,figmaUrl:`https://www.figma.com/design/oPQq3Y9yvnggsbfOHPGpur/%E4%BA%A4%E4%BA%92%E7%BB%84%E4%BB%B6?node-id=1-394`,size:{w:1278,h:720},variants:[{id:`1:420`,name:`Property 1=窄屏, Property 2=通用背景`}],variantProps:{"Property 1":[`窄屏`],"Property 2":[`通用背景`]},import:`import { BaseLayout } from "@/components/game-ui";`,usage:`<BaseLayout />`,component:`BaseLayout`,source:`src/components/game-ui/placeholders.tsx`,cssClass:`.g-base-layout`,tokens:[],todo:[`通用背景为整图切图，需要提供素材`]},{id:`baseplate`,name:`BasePlate`,enName:`BasePlate`,module:`templates`,status:`placeholder`,summary:`CMP-BASEPLATE 基础底板：通用弹窗的底板组件。`,figmaSetIds:[`1:1443`],figmaNodeId:`1-1443`,figmaUrl:`https://www.figma.com/design/oPQq3Y9yvnggsbfOHPGpur/%E4%BA%A4%E4%BA%92%E7%BB%84%E4%BB%B6?node-id=1-1443`,size:{w:786,h:403},variants:[],variantProps:{},import:`import { BasePlate } from "@/components/game-ui";`,usage:`<BasePlate />`,component:`BasePlate`,source:`src/components/game-ui/placeholders.tsx`,cssClass:`.g-baseplate`,tokens:[],todo:[`底板的边框、底纹、角标均为切图，需要提供素材`]}]},W=Xn.statusLabel,G=Xn.modules,K=Xn.items,Zn=Object.fromEntries(K.map(e=>[e.id,e])),Qn=e=>G.find(t=>t.id===e);function $n({status:e}){return(0,v.jsx)(`span`,{className:`badge badge--${e}`,children:W[e]})}function q({kind:e=`info`,title:t,children:n}){return(0,v.jsxs)(`div`,{className:`callout callout--${e}`,children:[(0,v.jsx)(`b`,{children:t}),n]})}function J({head:e,rows:t}){return(0,v.jsxs)(`table`,{className:`table`,children:[(0,v.jsx)(`thead`,{children:(0,v.jsx)(`tr`,{children:e.map(e=>(0,v.jsx)(`th`,{children:e},e))})}),(0,v.jsx)(`tbody`,{children:t.map((e,t)=>(0,v.jsx)(`tr`,{children:e.map((e,t)=>(0,v.jsx)(`td`,{children:e},t))},t))})]})}var Y=e=>e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`);function er(e){let t=[],n=0,r=e.length;for(;n<r;){let r=e.slice(n),i=/^\{\/\*[\s\S]*?\*\/\}|^\/\/[^\n]*|^\/\*[\s\S]*?\*\//.exec(r);if(i){t.push(`<span class="tok-c">${Y(i[0])}</span>`),n+=i[0].length;continue}if(i=/^"(?:[^"\\\n]|\\.)*"|^'(?:[^'\\\n]|\\.)*'|^`(?:[^`\\]|\\.)*`/.exec(r)){t.push(`<span class="tok-s">${Y(i[0])}</span>`),n+=i[0].length;continue}if(i=/^(?:<\/?)[A-Za-z][\w.]*/.exec(r)){t.push(`<span class="tok-t">${Y(i[0])}</span>`),n+=i[0].length;continue}if(i=/^\b[A-Za-z_$][\w$]*(?==)/.exec(r)){t.push(`<span class="tok-k">${Y(i[0])}</span>`),n+=i[0].length;continue}if(i=/^\b\d+(?:\.\d+)?\b/.exec(r)){t.push(`<span class="tok-n">${Y(i[0])}</span>`),n+=i[0].length;continue}let a=e[n];t.push(Y(a)),n+=1}return t.join(``)}function X({code:e,title:t,lang:n}){let[r,i]=(0,_.useState)(!1);return(0,v.jsxs)(`div`,{className:`code`,children:[(0,v.jsxs)(`div`,{className:`code__head`,children:[(0,v.jsx)(`span`,{children:t??(n?`${n} 代码`:`代码`)}),(0,v.jsx)(`button`,{type:`button`,className:`code__copy`,onClick:async()=>{try{await navigator.clipboard.writeText(e),i(!0),setTimeout(()=>i(!1),1400)}catch{i(!1)}},children:r?`已复制`:`复制`})]}),(0,v.jsx)(`pre`,{dangerouslySetInnerHTML:{__html:er(e)}})]})}function tr({tabs:e,value:t,onChange:n}){return(0,v.jsx)(`div`,{className:`tabs`,role:`tablist`,children:e.map(e=>(0,v.jsx)(`button`,{type:`button`,role:`tab`,"aria-selected":t===e.key,onClick:()=>n(e.key),children:e.label},e.key))})}var nr=e=>e?(e.w??`自适应`)+` × `+(e.h??`自适应`):`未导出`,rr=Object.assign({"/src/components/game-ui/buttons.tsx":me,"/src/components/game-ui/display.tsx":he,"/src/components/game-ui/feedback.tsx":ge,"/src/components/game-ui/game-ui.css":_e,"/src/components/game-ui/inputs.tsx":ve,"/src/components/game-ui/navigation.tsx":ye,"/src/components/game-ui/overlays.tsx":be,"/src/components/game-ui/placeholders.tsx":xe,"/src/components/game-ui/selection.tsx":Se}),ir=e=>rr[`/src/components/game-ui/${e.split(`/`).pop()}`]??``;function ar(e){let t=[];t.push(`你在为一个 MOBA 游戏生成交互原型稿（React + 纯 CSS）。设计分辨率 1280×720（窄屏），所有尺寸单位 px。`),t.push(`请严格使用下面的组件规范，不要发明新的颜色、圆角或字号；标注「待补充」的部分按占位处理，不要自行发挥。`),t.push(``),t.push(`## 全局约束`),t.push(`- 根节点 className="g-root"，引入 src/components/game-ui/game-ui.css`),t.push(`- 中文 FZYouHei_GBK（回退 PingFang SC），数字 Bebas；一级文字 26/700，正文 20/500，副标题 22/500，说明 18/500`),t.push(`- 背景 #0D0E2C / 面板 #14142D / 面板-2 #241E4B；主色蓝 #4A4AFF；金色 #CDB047；文字 白 / #A3BBFF / #808CCD`),t.push(`- 通用弹窗 S 786×403、M 786×518、L 1154×630；S 级在窄屏中的位置 (247,101)`),t.push(``),t.push(`## 组件：${e.name}（<${e.component} />）`),t.push(e.summary),t.push(`- 尺寸：${nr(e.size)}${e.size?`（设计稿 px）`:``}`),t.push(`- 导入：${e.import}`),t.push(`- 用法：`),t.push(e.usage),t.push(`- CSS 类：${e.cssClass}`),e.tokens.length&&t.push(`- 依赖 token：${e.tokens.join(` `)}`);let n=Object.entries(e.variantProps);if(n.length){t.push(`- 变体属性：`);for(let[e,r]of n)t.push(`  - ${e}：${r.join(` / `)}`)}if(t.push(`- 还原状态：${e.status}${e.status===`done`?`（已还原）`:e.status===`partial`?`（部分还原）`:`（待补充，仅为占位）`}`),e.todo.length){t.push(`- 待补充（生成时请用占位并保留 TODO 注释）：`);for(let n of e.todo)t.push(`  - TODO ${n}`)}return t.push(``),t.push(`## 输出要求`),t.push(`1. 先给出页面结构（哪些区域用了哪些组件），再给出完整 JSX。`),t.push(`2. 所有组件从 "@/components/game-ui" 导入，尺寸不要写死为其它数值。`),t.push(`3. 涉及待补充项的地方写 {/* TODO: ... */} 注释。`),t.join(`
`)}function or({item:e}){return(0,v.jsx)(z,{children:(0,v.jsx)(`div`,{className:`demo g-root`,children:(0,v.jsxs)(`span`,{className:`item item--placeholder`,children:[(0,v.jsx)(`span`,{className:`g-card`,style:{width:e.size?.w??160,height:e.size?.h??120},children:e.component}),(0,v.jsxs)(`span`,{className:`item__cap`,children:[e.component,` · 演示待补充`]})]})})})}function sr({id:e}){let t=Zn[e],[n,r]=(0,_.useState)(`preview`);if(!t)return(0,v.jsxs)(`p`,{className:`lead`,children:[`未找到组件：`,e]});let i=Yn[e],a=Qn(t.module),o=K.findIndex(t=>t.id===e),s=K[o-1],c=K[o+1],l=`${t.import}\n\n${t.usage}`,u=(0,_.useMemo)(()=>ar(t),[t]),d=ir(t.source),f=ir(`src/components/game-ui/game-ui.css`),p=(0,_.useMemo)(()=>{if(!f)return``;let e=t.cssClass.split(` `)[0].replace(/^\./,``);return f.split(`

`).filter(t=>t.includes(`.${e}`)).join(`

`)||f},[f,t.cssClass]);return(0,v.jsxs)(`article`,{children:[(0,v.jsx)(`div`,{className:`doc-head`,children:(0,v.jsxs)(`div`,{children:[(0,v.jsxs)(`h1`,{className:`h1`,children:[t.name,` `,(0,v.jsx)(`span`,{className:`small`,style:{fontSize:15,fontWeight:500},children:t.enName})]}),(0,v.jsxs)(`div`,{className:`doc-head__meta`,children:[(0,v.jsx)($n,{status:t.status}),(0,v.jsx)(`span`,{className:`tag`,children:a?.title}),(0,v.jsx)(`span`,{className:`tag`,children:nr(t.size)}),(0,v.jsx)(`span`,{className:`tag`,children:t.component}),(0,v.jsxs)(`a`,{className:`chip-btn`,href:t.figmaUrl,target:`_blank`,rel:`noreferrer`,children:[(0,v.jsx)(ue,{size:13}),` 在 Figma 中查看`]})]})]})}),(0,v.jsx)(`p`,{className:`lead`,children:t.summary}),(0,v.jsx)(tr,{tabs:[{key:`preview`,label:`预览`},{key:`code`,label:`代码`},{key:`spec`,label:`规格`},{key:`ai`,label:`AI 提示词`}],value:n,onChange:r}),n===`preview`&&(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(z,{children:(0,v.jsx)(`div`,{className:`g-root`,children:i?(0,v.jsx)(i,{}):(0,v.jsx)(or,{item:t})})}),t.todo.length>0&&(0,v.jsx)(q,{kind:`todo`,title:`待补充 ${t.todo.length} 项`,children:(0,v.jsx)(`ul`,{children:t.todo.map(e=>(0,v.jsx)(`li`,{children:e},e))})})]}),n===`code`&&(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(`h3`,{className:`h3`,children:`基本用法`}),(0,v.jsx)(X,{code:l,lang:`tsx`,title:`用法`}),(0,v.jsxs)(`h3`,{className:`h3`,children:[`组件源码 · `,t.source]}),(0,v.jsx)(X,{code:d,lang:`tsx`,title:t.source}),(0,v.jsx)(`h3`,{className:`h3`,children:`相关样式 · game-ui.css`}),(0,v.jsx)(X,{code:p,lang:`css`,title:`${t.cssClass} 相关规则`})]}),n===`spec`&&(0,v.jsxs)(v.Fragment,{children:[(0,v.jsxs)(`div`,{className:`spec-grid`,children:[(0,v.jsxs)(`div`,{className:`kv`,children:[(0,v.jsx)(`span`,{children:`尺寸（设计稿）`}),(0,v.jsx)(`b`,{children:nr(t.size)})]}),(0,v.jsxs)(`div`,{className:`kv`,children:[(0,v.jsx)(`span`,{children:`React 组件`}),(0,v.jsx)(`b`,{children:t.component})]}),(0,v.jsxs)(`div`,{className:`kv`,children:[(0,v.jsx)(`span`,{children:`CSS 类`}),(0,v.jsx)(`b`,{className:`mono`,children:t.cssClass})]}),(0,v.jsxs)(`div`,{className:`kv`,children:[(0,v.jsx)(`span`,{children:`Figma 节点`}),(0,v.jsx)(`b`,{className:`mono`,children:t.figmaNodeId})]})]}),(0,v.jsx)(`h3`,{className:`h3`,children:`变体属性`}),(0,v.jsx)(J,{head:[`属性`,`取值`],rows:Object.entries(t.variantProps).map(([e,t])=>[e,t.join(` / `)])}),(0,v.jsxs)(`h3`,{className:`h3`,children:[`Figma 变体（`,t.variants.length,`）`]}),(0,v.jsx)(J,{head:[`节点`,`变体名`],rows:t.variants.map(e=>[(0,v.jsx)(`code`,{children:e.id}),e.name])}),(0,v.jsx)(`h3`,{className:`h3`,children:`依赖 Token`}),(0,v.jsx)(`div`,{className:`tokens`,children:t.tokens.length?t.tokens.map(e=>(0,v.jsx)(`span`,{className:`tag`,children:e},e)):(0,v.jsx)(`span`,{className:`small`,children:`未记录`})}),t.todo.length>0&&(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(`h3`,{className:`h3`,children:`待补充`}),(0,v.jsx)(q,{kind:`todo`,title:`需要你确认或补充的内容`,children:(0,v.jsx)(`ul`,{children:t.todo.map(e=>(0,v.jsx)(`li`,{children:e},e))})})]})]}),n===`ai`&&(0,v.jsxs)(v.Fragment,{children:[(0,v.jsxs)(`p`,{className:`p`,children:[`把下面这段提示词整段交给 AI（Claude / GPT / Gemini / GLM 等），即可让它按本规范生成包含该组件的原型页面。配合 `,(0,v.jsx)(`a`,{href:`./llms.txt`,target:`_blank`,rel:`noreferrer`,children:`llms.txt`}),` / `,(0,v.jsx)(`a`,{href:`./llms-full.txt`,target:`_blank`,rel:`noreferrer`,children:`llms-full.txt`}),` 一起使用效果更好。`]}),(0,v.jsx)(X,{code:u,lang:`markdown`,title:`提示词 · ${t.name}`})]}),(0,v.jsxs)(`div`,{className:`prevnext`,children:[s?(0,v.jsxs)(`a`,{href:`#/components/${s.id}`,children:[(0,v.jsx)(`span`,{className:`small`,children:`← 上一项`}),(0,v.jsx)(`b`,{children:s.name})]}):(0,v.jsx)(`span`,{}),c?(0,v.jsxs)(`a`,{href:`#/components/${c.id}`,children:[(0,v.jsx)(`span`,{className:`small`,children:`下一项 →`}),(0,v.jsx)(`b`,{children:c.name})]}):(0,v.jsx)(`span`,{})]})]})}function Z({title:e,lead:t,children:n}){return(0,v.jsxs)(`article`,{children:[(0,v.jsx)(`h1`,{className:`h1`,children:e}),t&&(0,v.jsx)(`p`,{className:`lead`,children:t}),n]})}var cr={meta:{name:`Game Interaction Design System / 游戏交互组件规范`,version:`0.1.0`,source:`Figma《交互组件》fileKey=oPQq3Y9yvnggsbfOHPGpur，画布「交互组件库」`,designResolution:{narrow:`1280x720`,wide:`1560x720`,artBoard:`1660x1024`},method:`尺寸/圆角/字重/间距/描边/阴影/渐变取自 Figma 导出数据；切图底色由切图采样得到（取均值），纹理未还原。`,cssFile:`src/components/game-ui/game-ui.css`},color:{bg:{screen:`#0D0E2C`,panel:`#14142D`,"panel-2":`#241E4B`,input:`#0D1027`,"input-filled":`#0D0E20`,toast:`#191F58`,dialog:`#0C0D2A`,overlay:`linear-gradient(180deg,#1C1A42 0%,#201F4A 55%,#322F61 100%)`},border:{subtle:`#191C2C`,default:`#282D59`,filled:`#29314A`,tip:`#353594`,select:`#3647A1`,dropdown:`#4B62E1`,bubble:`#393AC5`,"bubble-2":`#4F67E0`,nav:`#33436E`},primary:{500:`#4A4AFF`,450:`#4D67F3`,pay:`#4A5CFD`,"btn-2":`#3F58EF`,"btn-2-top":`#5A7BFF`,"nav-glow":`#3856FD`,"tab-1":`#3974FE`,"tab-2":`#3F56CD`,switch:`#467CFF`,"switch-2":`#74ACFF`,check:`#1D7DFF`,"check-2":`#5AA0FF`},text:{primary:`#FFFFFF`,secondary:`#A3BBFF`,tertiary:`#808CCD`,muted:`#838591`,placeholder:`#C2CCD1`,gold:`#C1B491`,"gold-soft":`#D1C39C`,link:`#5B84FB`,"on-blue":`#99B8F8`,"icon-label":`#C8E0FE`,tip:`#C8D4FF`,loading:`#8D9CDC`,disabled:`#7A7B8A`},gold:{500:`#CDB047`,400:`#CDAD48`,300:`#D1C39C`,200:`#EAE2BD`,glow:`#FFD553`,"title-2":`#FFA92D`,arrow:`#CCB77A`,"arrow-2":`#B5A065`,close:`#A68F5E`,disabled:`#918E83`,coin:`#B78756`},semantic:{success:`#55E591`,"in-use":`#7797D2`,danger:`#AD2E2C`,"danger-2":`#F4526C`,accent:`#B3FFFA`,"check-mark":`#D3F5FF`,ring:`#91BFFF`,"progress-bg":`#1D1938`,"in-use-bg":`rgba(36,30,75,0.7)`},quality:{_note:`品质色为推断值（取自画布内出现的饱和色），需与美术确认各品质对应关系`,white:`#F2F1FA`,green:`#00F71D`,blue:`#0E90ED`,purple:`#8400FF`,red:`#FF0000`},disabled:{pill:`#838591`,"btn-2":`#797A89`,"btn-2-top":`#888997`,"btn-3-yellow":`#918E83`,text:`#7A7B8A`}},font:{family:{cn:`"FZYouHei_GBK", "FZYouH_509R", "FZLanTingHeiS-R-GB", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans SC", sans-serif`,num:`Bebas, "Bebas Neue", "DIN Alternate", "Arial Narrow", sans-serif`,latin:`Inter, Roboto, "Helvetica Neue", Arial, sans-serif`},scale:{"display-48":{weight:700,size:48,usage:`中文特殊超大字体`},"display-44":{weight:700,size:44,usage:`中文特殊超大字体`},"display-38":{weight:700,size:38,usage:`恭喜获得标题字体`},"display-36":{weight:700,size:36,usage:`中文特殊超大字体`},"display-34":{weight:700,size:34,usage:`特大标题`},"title-32":{weight:700,size:32,usage:`新手教学和通屏弹窗标题`},"title-30":{weight:700,size:30,usage:`标题`},"title-28":{weight:700,size:28,usage:`通用弹窗标题字体`},"button-1":{weight:700,size:26,usage:`系统标题 / 一级按钮文本`},"body-24":{weight:500,size:24,usage:`文本 / 二级按钮`},"subtitle-22":{weight:500,size:22,usage:`副标题 / 三级按钮 / 导航文本`},"body-20":{weight:500,size:20,usage:`最舒适的正文 / 四、五级按钮`},"label-18":{weight:500,size:18,usage:`三级按钮 · 横向+侧栏页签`},"caption-16":{weight:500,size:12,usage:`四级按钮 · 图标说明（Figma 样式名为 16，实际字号 12）`},"caption-13":{weight:500,size:13,usage:`道具名称`},"num-24":{weight:400,size:24,family:`num`,usage:`数字`},"num-22":{weight:400,size:22,family:`num`,usage:`数字`},"search-26":{weight:400,size:26,family:`latin`,usage:`搜索框占位文本`}},effect:{"text-shadow":`0 4px 4px rgba(0,0,0,0.25)`}},radius:{sharp:`0px`,tag:`2px`,item:`2.25px`,control:`4px`,option:`5px`,"pill-s":`16px`,"pill-m":`20px`,"pill-xl":`24px`,"pill-xxl":`31px`,pill:`100px`,circle:`9999px`},space:{xs:`2px`,sm:`4px`,md:`8px`,lg:`12px`,xl:`16px`,"2xl":`25px`,"3xl":`33px`},padding:{"btn-1-x":`24px`,"h-btn-x":`26px`,"seg-l-x":`16px`,"seg-s-x":`12px`,"field-s-x":`14px`,"field-l-x":`18px`,"field-xl-x":`20px`,tip:`10px 34px`,trigger:`6px 10px 6px 14px`,toast:`39px 36px 38px`},effect:{"shadow-1":`0 4px 4px 0 rgba(0,0,0,0.25)`,"shadow-2":`0 3px 10px 0 rgba(0,0,0,0.22)`,"shadow-3":`0 8px 24px 0 rgba(0,0,0,0.35)`,"shadow-4":`0 2px 2px 0 rgba(0,0,0,0.35)`,"shadow-5":`0 10px 28px 0 rgba(0,0,0,0.45)`,"glow-ring":`0 0 12px 0 rgba(145,191,255,0.42)`,"h-btn-new":`0 4px 4px 0 rgba(0,0,0,0.5)`},size:{"btn-1":{h:54,minW:240},"btn-2":{h:46},"btn-3":{h:40},"btn-4":{h:36},"btn-5":{h:32},"pay-1":{w:240,h:54},"pay-2":{w:180,h:46},confirm:{w:112,h:36},"icon-btn-l":{w:92,h:78,icon:53},"icon-btn-m":{w:92,h:73,icon:48},"icon-btn-s":{w:30,h:30,icon:22},"h-btn":{h:41},checkbox:{s:29},radio:{s:34},switch:{w:88,h:36,trackH:28,knob:36},"stepper-btn":{w:72,h:42},"input-s":{h:42},"input-m":{w:632,h:58},"search-s":{h:42},"search-l":{h:58},"seg-l":{w:129,h:40},"seg-s":{w:88,h:32},"tab-h":{h:74},"nav-1":{w:540,h:96},"nav-2":{h:80},"nav-icon":{s:74},"mini-nav":{s:40},lane:{s:29},"bottom-nav":{w:92,h:72},"close-s":{s:21},"close-l":{s:47},collapse:{w:28,h:25},"arrow-side":{w:23,h:43},"arrow-tutorial":{w:30,h:63},"dot-num":{s:48},"item-icon-l":{s:110},"toast-1":{w:1137,h:102},"toast-2":{w:1137,h:135},"toast-3":{w:1137,h:165},loading:{s:158},empty:{w:152,h:171},download:{w:185,h:121},"avatar-status":{s:75},"avatar-frame":{s:96},card:{w:170,h:260},"dialog-s":{w:786,h:403},"dialog-m":{w:786,h:518},"dialog-l":{w:1154,h:630},tutorial:{w:1057,h:657}}};function lr(){let e=e=>K.filter(t=>t.status===e).length,t=G.filter(e=>e.id!==`getting-started`&&e.id!==`foundations`),n=new Set(K.flatMap(e=>e.figmaSetIds)).size;return(0,v.jsxs)(`article`,{children:[(0,v.jsx)(`h1`,{className:`h1`,children:`游戏交互组件规范`}),(0,v.jsxs)(`p`,{className:`lead`,style:{maxWidth:820},children:[`基于 Figma《交互组件》库逐个还原的 MOBA 游戏 UI 规范：`,n,` 个组件集 → `,K.length,` 个可复用 React 组件 + CSS Token，并附带 AI 可读的 `,(0,v.jsx)(`a`,{href:`./llms.txt`,target:`_blank`,rel:`noreferrer`,children:`llms.txt`}),` / `,(0,v.jsx)(`a`,{href:`./ai/manifest.json`,target:`_blank`,rel:`noreferrer`,children:`manifest.json`}),`，用于让 AI 直接按规范输出交互原型稿。标注为「待补充」的地方需要你提供素材或确认。`]}),(0,v.jsxs)(`div`,{className:`hero`,children:[(0,v.jsx)(`div`,{className:`hero__stage`,children:(0,v.jsx)(R,{label:`1280 × 720`,children:(0,v.jsx)(ur,{})})}),(0,v.jsxs)(`div`,{className:`hero__cards`,children:[(0,v.jsxs)(`div`,{className:`stat`,children:[(0,v.jsx)(`b`,{children:n}),(0,v.jsx)(`span`,{children:`Figma 组件集`})]}),(0,v.jsxs)(`div`,{className:`stat`,children:[(0,v.jsx)(`b`,{children:K.length}),(0,v.jsx)(`span`,{children:`文档条目`})]}),(0,v.jsxs)(`div`,{className:`stat`,children:[(0,v.jsx)(`b`,{style:{color:`var(--done)`},children:e(`done`)}),(0,v.jsx)(`span`,{children:W.done})]}),(0,v.jsxs)(`div`,{className:`stat`,children:[(0,v.jsx)(`b`,{style:{color:`var(--partial)`},children:e(`partial`)}),(0,v.jsx)(`span`,{children:W.partial})]}),(0,v.jsxs)(`div`,{className:`stat`,children:[(0,v.jsx)(`b`,{style:{color:`var(--placeholder)`},children:e(`placeholder`)}),(0,v.jsx)(`span`,{children:W.placeholder})]}),(0,v.jsxs)(`a`,{className:`stat`,href:`#/todo`,style:{color:`var(--accent-2)`,textDecoration:`none`},children:[(0,v.jsx)(`b`,{children:(0,v.jsx)(ie,{size:22})}),(0,v.jsx)(`span`,{children:`查看待补充清单 →`})]})]})]}),(0,v.jsx)(`h2`,{className:`h2`,children:`快速入口`}),(0,v.jsxs)(`div`,{className:`grid`,children:[(0,v.jsxs)(`a`,{className:`card`,href:`#/getting-started`,children:[(0,v.jsx)(`h4`,{children:`快速开始`}),(0,v.jsx)(`p`,{children:`如何把组件与样式用到你的原型项目里，以及 3 分钟跑通本地预览。`})]}),(0,v.jsxs)(`a`,{className:`card`,href:`#/ai-guide`,children:[(0,v.jsx)(`h4`,{children:`AI 使用指南`}),(0,v.jsx)(`p`,{children:`llms.txt / manifest.json / tokens 的用途与提示词模板，让 AI 按规范生成页面。`})]}),(0,v.jsxs)(`a`,{className:`card`,href:`#/foundations`,children:[(0,v.jsx)(`h4`,{children:`基础规范`}),(0,v.jsx)(`p`,{children:`颜色、字体、圆角、间距、阴影与屏幕布局，全部来自 Figma 导出数据。`})]}),(0,v.jsxs)(`a`,{className:`card`,href:`#/todo`,children:[(0,v.jsx)(`h4`,{children:`待补充清单`}),(0,v.jsx)(`p`,{children:`素材、未导出的结构、需要确认的颜色与状态，按组件汇总。`})]})]}),(0,v.jsx)(`h2`,{className:`h2`,children:`组件模块`}),(0,v.jsx)(`div`,{className:`grid`,children:t.map(e=>(0,v.jsxs)(`a`,{className:`card`,href:`#/module/${e.id}`,children:[(0,v.jsx)(`h4`,{children:e.title}),(0,v.jsx)(`p`,{children:e.subtitle}),(0,v.jsxs)(`div`,{className:`card__foot`,children:[(0,v.jsxs)(`span`,{className:`small`,children:[K.filter(t=>t.module===e.id).length,` 个组件`]}),(0,v.jsx)(`span`,{className:`small`,children:`进入 →`})]})]},e.id))})]})}function ur(){return(0,v.jsxs)(F,{children:[(0,v.jsx)(`div`,{style:{position:`absolute`,left:40,top:22},children:(0,v.jsx)(qe,{title:`活动中心`,withButton:!0,actions:(0,v.jsx)(dt,{icon:(0,v.jsx)(h,{size:24}),label:`设置`,showDot:!0})})}),(0,v.jsxs)(`div`,{style:{position:`absolute`,right:32,top:34,display:`flex`,gap:12},children:[(0,v.jsx)(b,{type:`coupon`,value:`9,999`,withPlus:!0}),(0,v.jsx)(b,{type:`gem`,value:`88`,withPlus:!0,dot:!0})]}),(0,v.jsx)(`div`,{style:{position:`absolute`,left:40,top:118},children:(0,v.jsx)(k,{items:[{key:`a`,label:`推荐`},{key:`b`,label:`全部活动`},{key:`c`,label:`限时`}],value:`b`})}),(0,v.jsxs)(`div`,{style:{position:`absolute`,left:40,top:228,display:`flex`,gap:18},children:[(0,v.jsx)(Be,{value:`daily`,items:[{key:`daily`,label:`每日任务`,icon:(0,v.jsx)(ne,{size:40})},{key:`rank`,label:`赛季挑战`,icon:(0,v.jsx)(m,{size:40})},{key:`guild`,label:`公会`,icon:(0,v.jsx)(l,{size:40})}]}),(0,v.jsxs)(`div`,{style:{display:`flex`,gap:16,marginLeft:20},children:[(0,v.jsx)(S,{quality:`purple`,count:999,art:(0,v.jsx)(le,{size:44})}),(0,v.jsx)(S,{quality:`blue`,count:5,art:(0,v.jsx)(ae,{size:44})}),(0,v.jsx)(S,{quality:`green`,count:1,art:(0,v.jsx)(o,{size:44})}),(0,v.jsx)(S,{size:`small`,quality:`red`,name:`限定皮肤`,count:1,art:(0,v.jsx)(s,{size:32})})]})]}),(0,v.jsxs)(`div`,{style:{position:`absolute`,right:40,top:236,display:`flex`,flexDirection:`column`,gap:14,alignItems:`flex-end`},children:[(0,v.jsx)(C,{level:1,color:`yellow`,children:`立即参与`}),(0,v.jsx)(C,{level:2,children:`查看规则`}),(0,v.jsx)(E,{hasNewContent:!0,dot:!0,icon:(0,v.jsx)(t,{size:18}),children:`有新任务`}),(0,v.jsxs)(`div`,{style:{display:`flex`,gap:18,alignItems:`center`},children:[(0,v.jsx)(Fe,{checked:!0}),(0,v.jsx)(Ne,{checked:!0})]})]}),(0,v.jsxs)(`div`,{style:{position:`absolute`,left:40,bottom:22,display:`flex`,gap:12},children:[(0,v.jsx)(A,{icon:(0,v.jsx)(f,{size:24}),label:`Home`}),(0,v.jsx)(A,{icon:(0,v.jsx)(s,{size:24}),label:`Peak`,state:`selected`}),(0,v.jsx)(A,{icon:(0,v.jsx)(m,{size:24}),label:`Rank`})]}),(0,v.jsx)(`div`,{style:{position:`absolute`,left:440,bottom:28},children:(0,v.jsx)(N,{style:{width:760,minHeight:72,padding:`20px 28px`},children:`资源优先下载中，下载成功后方可查看`})}),(0,v.jsx)(I,{}),(0,v.jsx)(`div`,{style:{position:`absolute`,left:247,top:101},children:(0,v.jsx)(L,{size:`s`,title:`领取奖励`,footer:(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(C,{level:2,children:`取消`}),(0,v.jsx)(C,{level:2,color:`yellow`,children:`确定`})]}),children:`确认领取「赛季挑战」奖励吗？领取后将直接发放到邮箱。`})})]})}function dr(){return(0,v.jsxs)(Z,{title:`快速开始`,lead:`本规范不是 npm 包：组件是纯 React + 纯 CSS 文件，直接复制到任意 Vite / Next / CDN 项目即可使用。`,children:[(0,v.jsx)(`h2`,{className:`h2`,children:`1. 复制组件与样式`}),(0,v.jsxs)(`p`,{className:`p`,children:[`把下面两个目录复制进你的项目（任意位置均可，建议 `,(0,v.jsx)(`span`,{className:`mono`,children:`src/components/game-ui/`}),`）：`]}),(0,v.jsx)(X,{lang:`text`,title:`目录`,code:`src/components/game-ui/
├── index.ts          # 统一入口（会自动引入 game-ui.css）
├── game-ui.css       # 全部样式 + CSS 变量 Token（:root 下 --g-*）
├── buttons.tsx       # 按钮 / 确认取消 / 付费按钮 / 图标按钮 / 横向按钮
├── selection.tsx     # 复选 / 单选 / 开关 / 切换按钮 / 步进器
├── inputs.tsx        # 输入框 / 搜索框 / 搜索按钮 / 下拉选择器
├── navigation.tsx    # 页签 / 全屏导航 / 返回标题 / 箭头 / 指示器
├── display.tsx       # 货币 / 价格 / 标签 / 黄点 / 道具图标 / 品质条
├── feedback.tsx      # Toast / Tip / Loading / 空状态 / 关闭
├── overlays.tsx      # 屏幕 / 遮罩 / 通用弹窗 / 规则 / 剧情 / 奖励
└── placeholders.tsx  # 美术类占位：卡面 / 头像框 / 段位框 / 底板…`}),(0,v.jsxs)(`p`,{className:`p small`,children:[`依赖：`,(0,v.jsx)(`span`,{className:`mono`,children:`react ≥ 18`}),`、`,(0,v.jsx)(`span`,{className:`mono`,children:`lucide-react`}),`（仅用于图标占位，可替换为美术切图）。`]}),(0,v.jsx)(`h2`,{className:`h2`,children:`2. 包一层 g-root 并开始使用`}),(0,v.jsx)(X,{lang:`tsx`,title:`App.tsx`,code:`import { Screen, GameButton, Dialog, CurrencyBar } from '@/components/game-ui';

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
}`}),(0,v.jsxs)(q,{kind:`info`,title:`为什么要 .g-root`,children:[`组件样式全部以 `,(0,v.jsx)(`span`,{className:`mono`,children:`.g-*`}),` 命名并依赖 `,(0,v.jsx)(`span`,{className:`mono`,children:`--g-*`}),` CSS 变量；`,(0,v.jsx)(`span`,{className:`mono`,children:`.g-root`}),` 负责设置游戏字体栈、白色文字与 `,(0,v.jsx)(`span`,{className:`mono`,children:`box-sizing`}),`，避免被业务页面的全局样式污染。`]}),(0,v.jsx)(`h2`,{className:`h2`,children:`3. 设计分辨率与缩放`}),(0,v.jsxs)(`p`,{className:`p`,children:[`所有尺寸按窄屏 1280×720 设计稿 1:1 输出（宽屏 1560×720 仅左右各扩展 140px）。在非 1280 宽的容器中展示时，请对整个 `,(0,v.jsx)(`span`,{className:`mono`,children:`<Screen>`}),` 做 `,(0,v.jsx)(`span`,{className:`mono`,children:`transform: scale()`}),` 等比缩放，不要单独改组件尺寸。`]}),(0,v.jsx)(`h2`,{className:`h2`,children:`4. 组件状态说明`}),(0,v.jsx)(J,{head:[`状态`,`含义`,`使用建议`],rows:[[(0,v.jsx)(`span`,{className:`badge badge--done`,children:`已还原`}),`尺寸、圆角、颜色、字重均来自 Figma 导出数据，可直接作为规范使用。`,`可放心使用`],[(0,v.jsx)(`span`,{className:`badge badge--partial`,children:`部分还原`}),`结构与尺寸已还原，但切图纹理、部分子样式或 Hover 态为推断。`,`可用；细节以 Figma 为准，按「待补充」逐项确认`],[(0,v.jsx)(`span`,{className:`badge badge--placeholder`,children:`待补充`}),`Figma 中只有切图或未导出内部结构，当前仅为按真实尺寸的占位。`,`请提供素材或说明后再作为规范使用`]]}),(0,v.jsx)(`h2`,{className:`h2`,children:`5. 本地运行文档站`}),(0,v.jsx)(X,{lang:`bash`,title:`终端`,code:`git clone https://github.com/wulinjun007/game-interaction-design-system.git
cd game-interaction-design-system
npm install
npm run dev          # http://localhost:5188
npm run build        # 构建前会自动重新生成 llms.txt / manifest.json / tokens`})]})}function fr(){return(0,v.jsxs)(Z,{title:`AI 使用指南`,lead:`让 AI（Claude / GPT / Gemini / GLM 等）读取本规范并按规范输出交互原型稿，而不是凭想象画游戏 UI。`,children:[(0,v.jsx)(`h2`,{className:`h2`,children:`AI 可读文件`}),(0,v.jsx)(J,{head:[`文件`,`内容`,`怎么用`],rows:[[(0,v.jsx)(`a`,{href:`./llms.txt`,target:`_blank`,rel:`noreferrer`,children:`llms.txt`}),`精简版索引：全局约束 + 每个组件一段（尺寸 / 导入 / 用法 / Token / 待补充）。约 1 万 token。`,`粘贴到对话，或让支持 URL 的 AI 直接读取`],[(0,v.jsx)(`a`,{href:`./llms-full.txt`,target:`_blank`,rel:`noreferrer`,children:`llms-full.txt`}),`完整版：全部 Token、全部变体属性、全部变体清单、待补充项。`,`需要逐变体还原时使用`],[(0,v.jsx)(`a`,{href:`./ai/manifest.json`,target:`_blank`,rel:`noreferrer`,children:`ai/manifest.json`}),`结构化组件清单（JSON），与 <span className="mono">src/data/catalog.json</span> 同源。`,`脚本 / Agent / 低代码平台读取`],[(0,v.jsx)(`a`,{href:`./ai/tokens.json`,target:`_blank`,rel:`noreferrer`,children:`ai/tokens.json`}),`Design Token（颜色 / 字体 / 圆角 / 间距 / 阴影 / 尺寸）。`,`生成主题文件、Figma Token Studio 导入`],[(0,v.jsx)(`a`,{href:`./ai/tokens.css`,target:`_blank`,rel:`noreferrer`,children:`ai/tokens.css`}),`同上的 CSS 变量版本（--g-*）。`,`直接引入项目`],[(0,v.jsx)(`a`,{href:`./ai/figma-spec.json`,target:`_blank`,rel:`noreferrer`,children:`ai/figma-spec.json`}),`从 Figma 解析出的节点级规格（每个变体的图层 / 尺寸 / 填充 / 描边 / 效果）。`,`需要查某一层为什么会是这个颜色时使用`]]}),(0,v.jsx)(`h2`,{className:`h2`,children:`通用提示词模板`}),(0,v.jsx)(X,{lang:`markdown`,title:`system / 首条消息`,code:`你是一个游戏 UI 前端工程师。请严格按照《游戏交互组件规范》生成 React + 纯 CSS 的交互原型稿。

规则：
1. 设计分辨率 1280×720，所有尺寸单位 px；不使用 rem / em / 响应式断点。
2. 只使用规范中列出的组件（从 "@/components/game-ui" 导入）与 Token（--g-*），不要发明新颜色、圆角或字号。
3. 组件从 "@/components/game-ui" 导入；根节点 className="g-root"，容器使用 <Screen>。
4. 规范中标注「待补充」的部分：按占位处理，并在 JSX 中写 {/* TODO: 待补充说明 */}。
5. 输出顺序：先列页面结构（区域 → 组件 → 尺寸位置），再给完整 JSX，最后列出你做了哪些推断。

规范内容如下：
（粘贴 ./llms.txt 全文）`}),(0,v.jsx)(X,{lang:`markdown`,title:`单个组件提示词`,code:`请阅读 https://wulinjun007.github.io/game-interaction-design-system/llms.txt 与 ./ai/manifest.json，
然后生成「商城 - 皮肤详情」页：顶部返回+标题，右侧货币栏，中间道具图标 ×3，底部一级黄色按钮「购买」与二级蓝色按钮「赠送」，
点击购买弹出 S 级通用弹窗（位置 247,101），弹窗内用付费按钮。所有组件尺寸以规范为准。`}),(0,v.jsx)(`p`,{className:`p small`,children:`每个组件页的「AI 提示词」Tab 里还有针对该组件的现成提示词，可直接复制。`}),(0,v.jsx)(`h2`,{className:`h2`,children:`给 AI 的硬性约束（已写入 llms.txt）`}),(0,v.jsxs)(`ul`,{className:`p`,style:{paddingLeft:18},children:[(0,v.jsx)(`li`,{children:`字体：中文 FZYouHei_GBK（商业字体，Web 端回退 PingFang SC / Noto Sans SC），数字 Bebas；`}),(0,v.jsx)(`li`,{children:`颜色只允许使用 Token；品质色（白 / 绿 / 蓝 / 紫 / 红）为推断值，使用时必须标 TODO；`}),(0,v.jsx)(`li`,{children:`切图纹理（按钮高光、弹窗底纹、导航光效）未还原，当前为渐变近似；`}),(0,v.jsx)(`li`,{children:`Figma 未定义 Hover / Pressed / Focus 态，代码中的交互反馈为默认补充，需确认；`}),(0,v.jsx)(`li`,{children:`美术类组件（头像框、段位框、召唤师技能、卡面、底板、货币图标、空状态插图等）为占位，需提供素材。`})]}),(0,v.jsx)(`h2`,{className:`h2`,children:`推荐工作流`}),(0,v.jsx)(J,{head:[`步骤`,`做什么`,`产出`],rows:[[`1`,`在文档站找到要用的组件，复制「AI 提示词」`,`提示词`],[`2`,`把 llms.txt + 组件提示词交给 AI，描述页面区域与跳转关系`,`页面结构 + JSX`],[`3`,`在 1280×720 容器中运行，与 Figma 一比一对照`,`原型稿`],[`4`,`把差异点反馈回文档站（catalog.json 的 todo 字段）`,`规范迭代`]]})]})}function pr(){let e=K.filter(e=>e.todo.length>0||e.status===`placeholder`),t=e.reduce((e,t)=>e+t.todo.length,0),n=e.filter(e=>e.todo.some(e=>/切图|素材|美术|图标|插图|立绘/.test(e))),r=e.filter(e=>e.todo.some(e=>/未导出|结构|布局|样式未|字号|颜色未|需定义/.test(e))),i=e.filter(e=>e.todo.some(e=>/确认|核对|推断|近似|Hover|动效|补充说明/.test(e))),a=(e,t)=>(0,v.jsxs)(v.Fragment,{children:[(0,v.jsxs)(`h2`,{className:`h2`,children:[t,(0,v.jsxs)(`span`,{className:`small`,style:{marginLeft:8},children:[e.length,` 个组件`]})]}),(0,v.jsx)(J,{head:[`组件`,`状态`,`需要你补充 / 确认`],rows:e.map(e=>[(0,v.jsx)(`a`,{href:`#/components/${e.id}`,children:e.name}),(0,v.jsx)(`span`,{className:`badge badge--${e.status}`,children:W[e.status]}),(0,v.jsx)(`ul`,{style:{margin:0,paddingLeft:16},children:e.todo.map(e=>(0,v.jsx)(`li`,{children:e},e))})])})]});return(0,v.jsxs)(Z,{title:`待补充清单`,lead:`共 ${e.length} 个组件、${t} 条待补充项。Figma 中只有切图、或未导出内部结构的部分，我都按真实尺寸做了占位，等你提供素材或说明后再替换。`,children:[(0,v.jsx)(q,{kind:`todo`,title:`最高优先级（影响大部分页面）`,children:(0,v.jsxs)(`ul`,{children:[(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`b`,{children:`字体文件`}),`：FZYouHei_GBK 509R / 512B 与 Bebas 的 Web 字体授权与文件，当前用系统字体回退，字形与 Figma 有差异。`]}),(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`b`,{children:`通用弹窗底板 CMP-BASEPLATE`}),` 的切图与九宫格参数：影响所有弹窗的边框、底纹、角标。`]}),(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`b`,{children:`一、二级按钮与导航选中态的底图`}),`：当前用渐变近似，若要完全一致请提供切图。`]}),(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`b`,{children:`品质色`}),`：目前只有「紫色」一个 Figma 变体，其余四色为推断。`]}),(0,v.jsxs)(`li`,{children:[(0,v.jsx)(`b`,{children:`Hover / Pressed / 弹窗出入场动效`}),`：Figma 未定义，代码中的默认反馈需要你确认或删除。`]})]})}),a(n,`A. 需要提供素材（切图 / 图标 / 插图）`),a(r,`B. 内部结构未导出，需要补充说明`),a(i,`C. 颜色 / 样式为推断，需要确认`),(0,v.jsx)(`p`,{className:`small`,children:`同一个组件可能同时出现在多个分组里。点击组件名可进入详情页查看当前占位效果。`})]})}var mr={bg:`背景 Background`,border:`描边 Border`,primary:`主色（蓝）Primary`,text:`文字 Text`,gold:`金色 Gold`,semantic:`语义色 Semantic`,quality:`品质色 Quality（推断，待确认）`,disabled:`禁用 Disabled`},Q=cr,hr=e=>Object.entries(Q.color[e]).filter(([e])=>!e.startsWith(`_`));function gr({name:e,value:t,group:n}){return(0,v.jsxs)(`div`,{className:`swatch`,children:[(0,v.jsx)(`div`,{className:`swatch__color`,style:{background:t,backgroundImage:typeof t==`string`&&t.startsWith(`linear`)?t:void 0}}),(0,v.jsxs)(`div`,{className:`swatch__meta`,children:[(0,v.jsxs)(`b`,{title:e,children:[`--g-`,n===`bg`?`bg`:n===`border`?`border`:n,`-`,e]}),(0,v.jsx)(`span`,{children:t.length>22?t.slice(0,20)+`…`:t})]})]})}function _r(){return(0,v.jsxs)(Z,{title:`基础规范 Foundations`,lead:`所有数值来自 Figma《交互组件》导出数据；切图底色由切图采样得到（取均值），纹理未还原。`,children:[(0,v.jsxs)(`div`,{className:`grid`,children:[(0,v.jsxs)(`a`,{className:`card`,href:`#/foundations/color`,children:[(0,v.jsx)(`h4`,{children:`颜色`}),(0,v.jsx)(`p`,{children:`背景 / 描边 / 主色 / 文字 / 金色 / 语义色 / 品质色 / 禁用，共 70+ Token。`})]}),(0,v.jsxs)(`a`,{className:`card`,href:`#/foundations/font`,children:[(0,v.jsx)(`h4`,{children:`字体`}),(0,v.jsx)(`p`,{children:`FZYouHei_GBK 509R / 512B 与 Bebas 数字字体，16 档字号与文字阴影。`})]}),(0,v.jsxs)(`a`,{className:`card`,href:`#/foundations/radius-space`,children:[(0,v.jsx)(`h4`,{children:`圆角与间距`}),(0,v.jsx)(`p`,{children:`11 档圆角、8 档间距与常用内边距。`})]}),(0,v.jsxs)(`a`,{className:`card`,href:`#/foundations/effects`,children:[(0,v.jsx)(`h4`,{children:`效果与层级`}),(0,v.jsx)(`p`,{children:`投影、发光与遮罩；弹窗层级与出现位置。`})]}),(0,v.jsxs)(`a`,{className:`card`,href:`#/foundations/screen`,children:[(0,v.jsx)(`h4`,{children:`屏幕布局`}),(0,v.jsx)(`p`,{children:`窄屏 1280×720 / 宽屏 1560×720 / 通用背景画板 1660×1024。`})]})]}),(0,v.jsx)(`h2`,{className:`h2`,children:`设计原则`}),(0,v.jsx)(J,{head:[`原则`,`说明`],rows:[[`尺寸即规范`,`所有组件按 1280×720 设计稿 px 输出，不做响应式缩放；需要适配时整体 scale。`],[`颜色只用 Token`,`组件样式全部引用 --g-* 变量；换肤只改变量。`],[`占位而非猜测`,`Figma 未导出的内容按真实尺寸做虚线占位并标注，不编造细节。`],[`AI 可读`,`catalog.json 是单一事实来源，文档站与 llms.txt / manifest.json 均由它生成。`]]})]})}function vr(){return(0,v.jsx)(Z,{title:`颜色`,lead:`点击色块上的变量名即可在 game-ui.css 中搜索对应 Token。品质色为推断值。`,children:Object.keys(mr).map(e=>(0,v.jsxs)(`div`,{children:[(0,v.jsx)(`h2`,{className:`h2`,children:mr[e]}),(0,v.jsx)(`div`,{className:`swatches`,children:hr(e).map(([t,n])=>(0,v.jsx)(gr,{name:t,value:n,group:e},t))})]},e))})}function yr(){let e=Q.font;return(0,v.jsxs)(Z,{title:`字体`,lead:`Figma 字体 FZYouHei_GBK（方正优黑，商业字体）与 Bebas；Web 端按回退栈渲染，字形有差异，需你确认是否提供授权的 Web 字体文件。`,children:[(0,v.jsx)(`h2`,{className:`h2`,children:`字体族`}),(0,v.jsx)(J,{head:[`用途`,`Figma 字体`,`Web 回退`],rows:[[`中文 / 按钮 / 正文`,`FZYouHei_GBK 509R（500）/ 512B（700）`,(0,v.jsx)(`span`,{className:`mono`,children:e.family.cn})],[`数字`,`Bebas`,(0,v.jsx)(`span`,{className:`mono`,children:e.family.num})],[`英文 / 搜索`,`—`,(0,v.jsx)(`span`,{className:`mono`,children:e.family.latin})]]}),(0,v.jsx)(`h2`,{className:`h2`,children:`字号阶梯`}),(0,v.jsx)(J,{head:[`Token`,`字号 / 字重`,`用途`,`示例`],rows:Object.entries(e.scale).map(([e,t])=>[(0,v.jsxs)(`span`,{className:`mono`,children:[`g-t-`,e]}),`${t.size}px / ${t.weight}${t.family?` · ${t.family}`:``}`,t.usage,(0,v.jsx)(`span`,{className:`g-root g-t-${e}`,style:t.size>=30?{fontSize:28}:void 0,children:`游戏交互 Aa 123`})])}),(0,v.jsx)(`h2`,{className:`h2`,children:`文字阴影`}),(0,v.jsxs)(`p`,{className:`p`,children:[(0,v.jsx)(`span`,{className:`mono`,children:String(e.effect?.[`text-shadow`]??e.textShadow?.[`text-shadow`]??`0 4px 4px rgba(0,0,0,.25)`)}),`：用于一级按钮、弹窗标题、道具数量等叠在底图上的文字。`]})]})}function br(){return(0,v.jsxs)(Z,{title:`圆角与间距`,lead:`圆角 11 档、间距 8 档、内边距按组件记录。`,children:[(0,v.jsx)(`h2`,{className:`h2`,children:`圆角`}),(0,v.jsx)(`div`,{className:`swatches`,children:Object.entries(Q.radius).map(([e,t])=>(0,v.jsxs)(`div`,{className:`swatch`,children:[(0,v.jsx)(`div`,{className:`swatch__color`,style:{background:`linear-gradient(135deg,#4a4aff,#2a2f7a)`,borderRadius:e.includes(`circle`)||e===`pill`?`50%`:t,margin:8,height:40}}),(0,v.jsxs)(`div`,{className:`swatch__meta`,children:[(0,v.jsxs)(`b`,{children:[`--g-radius-`,e]}),(0,v.jsx)(`span`,{children:t})]})]},e))}),(0,v.jsx)(`h2`,{className:`h2`,children:`间距`}),(0,v.jsx)(J,{head:[`Token`,`值`,`刻度`],rows:Object.entries(Q.space).map(([e,t])=>[(0,v.jsxs)(`span`,{className:`mono`,children:[`--g-space-`,e]}),t,(0,v.jsx)(`span`,{style:{display:`inline-block`,width:parseFloat(t)*4,height:10,background:`var(--accent)`,borderRadius:2}})])}),(0,v.jsx)(`h2`,{className:`h2`,children:`内边距`}),(0,v.jsx)(J,{head:[`Token`,`值`],rows:Object.entries(Q.pad??{}).map(([e,t])=>[(0,v.jsxs)(`span`,{className:`mono`,children:[`--g-pad-`,e]}),t])})]})}function xr(){return(0,v.jsxs)(Z,{title:`效果与层级`,lead:`投影、发光与遮罩；以及弹窗在屏幕中的出现位置。`,children:[(0,v.jsx)(`h2`,{className:`h2`,children:`投影与发光`}),(0,v.jsx)(J,{head:[`Token`,`值`,`示例`],rows:Object.entries(Q.effect).map(([e,t])=>[(0,v.jsxs)(`span`,{className:`mono`,children:[`--g-`,e.includes(`glow`)?`glow-ring`:e===`h-btn-new`?`shadow-hbtn-new`:e]}),t,(0,v.jsx)(`span`,{style:{display:`inline-block`,width:56,height:28,background:`#14142d`,borderRadius:6,boxShadow:t}})])}),(0,v.jsx)(`h2`,{className:`h2`,children:`遮罩`}),(0,v.jsx)(`div`,{className:`g-root`,children:(0,v.jsx)(z,{children:(0,v.jsx)(R,{children:(0,v.jsxs)(F,{children:[(0,v.jsxs)(`div`,{style:{position:`absolute`,left:40,top:40,color:`#fff`,display:`flex`,gap:12},children:[(0,v.jsx)(C,{level:2,children:`遮罩下层`}),(0,v.jsx)(b,{type:`coupon`,value:9999})]}),(0,v.jsx)(I,{}),(0,v.jsx)(`div`,{style:{position:`absolute`,left:247,top:101},children:(0,v.jsx)(L,{size:`s`,title:`遮罩上层`,footer:(0,v.jsx)(C,{level:2,color:`yellow`,children:`确定`}),children:`--g-bg-overlay`})})]})})})}),(0,v.jsx)(`h2`,{className:`h2`,children:`层级与位置`}),(0,v.jsx)(J,{head:[`层级`,`组件`,`位置 / 尺寸`],rows:[[`0`,`Screen`,`1280×720，背景 #0D0E2C`],[`1`,`页面内容`,`BackTitle 页头、HorizontalTabs 页签、内容区`],[`2`,`Mask 遮罩`,`全覆盖，linear-gradient(180deg,#1C1A42,#322F61)`],[`3`,`Dialog S / M`,`786×403 / 786×518，窄屏左上角 (247,101)`],[`4`,`Dialog L`,`1154×630，窄屏左上角 (63,45)`],[`5`,`Toast`,`1137 宽，居中显示，自动消失`],[`6`,`TutorialDialog`,`1057×657，窄屏左上角 (112,32)`]]})]})}function Sr(){return(0,v.jsxs)(Z,{title:`屏幕布局`,lead:`窄屏 1280×720 为主设计稿；宽屏 1560×720 仅左右各扩展 140px；通用背景画板 1660×1024 在窄屏下居中溢出裁切（偏移 -211,-152）。`,children:[(0,v.jsxs)(`div`,{className:`g-root`,children:[(0,v.jsx)(z,{className:`stage--screen`,children:(0,v.jsx)(R,{label:`窄屏 1280 × 720`,children:(0,v.jsxs)(F,{children:[(0,v.jsx)(Cr,{}),(0,v.jsx)(`div`,{style:{position:`absolute`,left:247,top:101,opacity:.9},children:(0,v.jsx)(L,{size:`s`,title:`S 弹窗 (247,101)`,footer:null,children:`786×403`})}),(0,v.jsx)(`div`,{style:{position:`absolute`,left:63,top:45,opacity:.35},children:(0,v.jsx)(L,{size:`l`,title:`L 弹窗 (63,45)`,footer:null,children:`1154×630`})})]})})}),(0,v.jsx)(z,{className:`stage--screen`,style:{marginTop:12},children:(0,v.jsx)(R,{label:`宽屏 1560 × 720`,children:(0,v.jsxs)(F,{width:1560,height:720,children:[(0,v.jsx)(Cr,{}),(0,v.jsx)(`div`,{style:{position:`absolute`,left:387,top:101,opacity:.9},children:(0,v.jsx)(L,{size:`s`,title:`S 弹窗（居中）`,footer:null,children:`786×403`})})]})})})]}),(0,v.jsx)(q,{kind:`todo`,title:`待补充`,children:(0,v.jsx)(`ul`,{children:(0,v.jsx)(`li`,{children:`Figma 中提到「界面布局的 4 种尺寸」，目前只导出 1280×720 与 1560×720 两种，其余 2 种需你补充。`})})}),(0,v.jsx)(`h2`,{className:`h2`,children:`基础布局与底板`}),(0,v.jsx)(`div`,{className:`g-root`,children:(0,v.jsx)(z,{children:(0,v.jsx)(R,{children:(0,v.jsx)(wr,{})})})}),(0,v.jsx)(`p`,{className:`small`,children:`BaseLayout（通用背景）与 BasePlate（弹窗底板）为整图切图，当前为纯色占位，需你提供素材。`})]})}function Cr(){return(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(`div`,{style:{position:`absolute`,inset:`0 140px`,borderLeft:`1px dashed #4b62e1`,borderRight:`1px dashed #4b62e1`}}),(0,v.jsx)(`span`,{style:{position:`absolute`,left:12,top:6,color:`#6f79a8`,fontSize:12},children:`窄屏安全区 1280`})]})}function wr(){return(0,v.jsx)(`span`,{className:`g-base-layout`,children:`BaseLayout 1278×720 · 通用背景 1660×1024（待补充素材）`})}function Tr({id:e}){let t=G.find(t=>t.id===e),n=K.filter(t=>t.module===e);return t?(0,v.jsx)(Z,{title:t.title,lead:t.subtitle,children:(0,v.jsx)(`div`,{className:`grid`,children:n.map(e=>(0,v.jsxs)(`a`,{className:`card`,href:`#/components/${e.id}`,children:[(0,v.jsxs)(`h4`,{children:[(0,v.jsx)(`span`,{className:`badge badge--${e.status}`,children:W[e.status]}),e.name]}),(0,v.jsx)(`p`,{children:e.summary}),(0,v.jsxs)(`div`,{className:`card__foot`,children:[(0,v.jsx)(`span`,{className:`small mono`,children:e.component}),(0,v.jsx)(`span`,{className:`small`,children:e.size?`${e.size.w??`自适应`}×${e.size.h??`自适应`}`:`尺寸未导出`})]})]},e.id))})}):(0,v.jsxs)(`p`,{className:`lead`,children:[`未找到模块：`,e]})}function Er(){return(0,v.jsx)(Z,{title:`全部组件`,lead:`${K.length} 个条目，按模块分组。`,children:G.filter(e=>e.id!==`getting-started`&&e.id!==`foundations`).map(e=>(0,v.jsxs)(`div`,{children:[(0,v.jsx)(`h2`,{className:`h2`,children:e.title}),(0,v.jsx)(`div`,{className:`grid`,children:K.filter(t=>t.module===e.id).map(e=>(0,v.jsxs)(`a`,{className:`card`,href:`#/components/${e.id}`,children:[(0,v.jsxs)(`h4`,{children:[(0,v.jsx)(`span`,{className:`badge badge--${e.status}`,children:W[e.status]}),e.name]}),(0,v.jsx)(`p`,{children:e.summary})]},e.id))})]},e.id))})}var Dr=`https://github.com/wulinjun007/game-interaction-design-system`,Or=`https://wulinjun007.github.io/game-interaction-design-system/`;function kr(e){let t=e.replace(/^#\/?/,``).replace(/\/$/,``),n=t.split(`/`);return n[0]===`components`&&n[1]?{view:`component`,id:n[1]}:n[0]===`module`&&n[1]?{view:`module`,id:n[1]}:{view:`page`,page:t||`home`}}var Ar={home:{title:`介绍`,el:lr},"getting-started":{title:`快速开始`,el:dr},"ai-guide":{title:`AI 使用指南`,el:fr},todo:{title:`待补充清单`,el:pr},all:{title:`全部组件`,el:Er},foundations:{title:`基础规范`,el:_r},"foundations/color":{title:`颜色`,el:vr},"foundations/font":{title:`字体`,el:yr},"foundations/radius-space":{title:`圆角与间距`,el:br},"foundations/effects":{title:`效果与层级`,el:xr},"foundations/screen":{title:`屏幕布局`,el:Sr}};function jr(){let[e,t]=(0,_.useState)(()=>window.location.hash);return(0,_.useEffect)(()=>{let e=()=>t(window.location.hash);return window.addEventListener(`hashchange`,e),()=>window.removeEventListener(`hashchange`,e)},[]),e}function $({href:e,active:t,children:n,status:r}){return(0,v.jsxs)(`a`,{className:`nav-item ${t===e?`active`:``}`,href:e,children:[n,r&&(0,v.jsx)(`span`,{className:`dot dot--${r}`})]})}function Mr({current:e}){let t=G.filter(e=>e.id!==`getting-started`&&e.id!==`foundations`),n=e=>K.filter(t=>t.status===e).length;return(0,v.jsxs)(`aside`,{className:`sidebar`,children:[(0,v.jsxs)(`a`,{className:`brand`,href:`#/`,children:[(0,v.jsx)(`span`,{className:`brand__logo`,children:`G`}),(0,v.jsxs)(`span`,{children:[(0,v.jsx)(`span`,{className:`brand__name`,children:`游戏交互组件规范`}),(0,v.jsx)(`br`,{}),(0,v.jsx)(`span`,{className:`brand__sub`,children:`Game Interaction DS · v0.1`})]})]}),(0,v.jsx)(`div`,{className:`nav-group`,children:`快速开始`}),(0,v.jsx)($,{href:`#/`,active:e,children:`介绍`}),(0,v.jsx)($,{href:`#/getting-started`,active:e,children:`快速开始`}),(0,v.jsx)($,{href:`#/ai-guide`,active:e,children:`AI 使用指南`}),(0,v.jsx)($,{href:`#/todo`,active:e,children:`待补充清单`}),(0,v.jsx)($,{href:`#/all`,active:e,children:`全部组件`}),(0,v.jsx)(`div`,{className:`nav-group`,children:`基础规范`}),(0,v.jsx)($,{href:`#/foundations`,active:e,children:`概览`}),(0,v.jsx)($,{href:`#/foundations/color`,active:e,children:`颜色`}),(0,v.jsx)($,{href:`#/foundations/font`,active:e,children:`字体`}),(0,v.jsx)($,{href:`#/foundations/radius-space`,active:e,children:`圆角与间距`}),(0,v.jsx)($,{href:`#/foundations/effects`,active:e,children:`效果与层级`}),(0,v.jsx)($,{href:`#/foundations/screen`,active:e,children:`屏幕布局`}),t.map(t=>{let n=K.filter(e=>e.module===t.id);return(0,v.jsxs)(`div`,{children:[(0,v.jsxs)(`div`,{className:`nav-group`,children:[t.title.replace(/ [A-Za-z]+$/,``),(0,v.jsx)(`span`,{className:`count`,children:n.length})]}),n.map(t=>(0,v.jsx)($,{href:`#/components/${t.id}`,active:e,status:t.status,children:t.name.replace(/^[A-Z]+(-[A-Z0-9]+)+\s+/,``)},t.id))]},t.id)}),(0,v.jsx)(`div`,{className:`nav-group`,style:{marginTop:18},children:`还原状态`}),(0,v.jsx)(`div`,{style:{padding:`4px 10px`,display:`flex`,flexWrap:`wrap`,gap:6},children:Object.keys(W).map(e=>(0,v.jsxs)(`span`,{className:`badge badge--${e}`,children:[W[e],` `,n(e)]},e))})]})}function Nr(){let e=jr(),t=kr(e),n=e.replace(/^#/,``)||`#/`;(0,_.useEffect)(()=>{window.scrollTo({top:0})},[e]);let r,i=``,a=null;if(t.view===`component`){let e=K.find(e=>e.id===t.id),n=G.find(t=>t.id===e?.module);i=e?.name??`组件`,a=(0,v.jsxs)(`span`,{className:`crumbs`,children:[(0,v.jsx)(`a`,{href:`#/module/${n?.id}`,children:n?.title}),(0,v.jsx)(`i`,{children:`/`}),(0,v.jsx)(`b`,{children:e?.name??t.id})]}),r=(0,v.jsx)(sr,{id:t.id})}else if(t.view===`module`){let e=G.find(e=>e.id===t.id);i=e?.title??`模块`,a=(0,v.jsxs)(`span`,{className:`crumbs`,children:[(0,v.jsx)(`a`,{href:`#/all`,children:`全部组件`}),(0,v.jsx)(`i`,{children:`/`}),(0,v.jsx)(`b`,{children:e?.title})]}),r=(0,v.jsx)(Tr,{id:t.id})}else{let e=Ar[t.page]??Ar.home;i=e.title,a=(0,v.jsx)(`span`,{className:`crumbs`,children:(0,v.jsx)(`b`,{children:e.title})}),r=(0,v.jsx)(e.el,{})}return(0,_.useEffect)(()=>{document.title=`${i} · 游戏交互组件规范`},[i]),(0,v.jsxs)(`div`,{className:`app`,children:[(0,v.jsx)(Mr,{current:n}),(0,v.jsxs)(`div`,{className:`main`,children:[(0,v.jsxs)(`header`,{className:`topbar`,children:[a,(0,v.jsxs)(`div`,{className:`topbar__actions`,children:[(0,v.jsxs)(`a`,{className:`chip-btn`,href:`./llms.txt`,target:`_blank`,rel:`noreferrer`,children:[(0,v.jsx)(se,{size:13}),` llms.txt`]}),(0,v.jsx)(`a`,{className:`chip-btn`,href:`${Or}ai/manifest.json`,target:`_blank`,rel:`noreferrer`,children:`manifest.json`}),(0,v.jsxs)(`a`,{className:`chip-btn`,href:Dr,target:`_blank`,rel:`noreferrer`,children:[(0,v.jsx)(ue,{size:13}),` GitHub`]})]})]}),(0,v.jsx)(`main`,{className:`content`,children:r})]})]})}(0,pe.createRoot)(document.getElementById(`root`)).render((0,v.jsx)(_.StrictMode,{children:(0,v.jsx)(Nr,{})}));