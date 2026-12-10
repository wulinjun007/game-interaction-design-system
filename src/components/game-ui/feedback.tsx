import type { HTMLAttributes, ReactNode } from 'react';
import { X } from 'lucide-react';

/* ------------------------------------------------------------------ Toast */
/** Toast 提示：宽 1137，一行 102 / 两行 135 / 三行 165 由内容自动撑开 */
export interface ToastProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}
export function Toast({ children, className = '', ...rest }: ToastProps) {
  return (
    <div className={`g-toast ${className}`} role="status" {...rest}>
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
    <span className={`g-tip ${className}`} role="tooltip" {...rest}>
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
    <span className={`g-loading ${className}`} role="status" aria-label="加载中">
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
    <span className={`g-empty ${className}`}>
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
    <button type="button" className={`g-close g-close--${size} ${className}`} onClick={onClick} aria-label="关闭">
      <X size={s} strokeWidth={size === 'large' ? 4 : 3} />
    </button>
  );
}
