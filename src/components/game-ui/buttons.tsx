import type { ButtonHTMLAttributes, ReactNode } from 'react';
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
    `g-btn--l${level}`,
    `g-btn--${color}`,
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
    <button className={`g-confirm ${className}`} aria-label={type === 'confirm' ? '确认' : '取消'} {...rest}>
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
      className={`g-pay g-pay--${level} g-pay--${color} ${className}`}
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
    <button className={`g-icon-btn g-icon-btn--${size} ${className}`} {...rest} aria-label={typeof label === 'string' ? label : undefined}>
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
    <button className={`g-hbtn ${hasNewContent ? 'g-hbtn--new' : ''} ${className}`} {...rest}>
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
    <button className={`g-top-btn ${className}`} {...rest}>
      {icon}
      {label}
      {unseen && <span className="g-top-btn__unseen" aria-label="未读" />}
    </button>
  );
}
