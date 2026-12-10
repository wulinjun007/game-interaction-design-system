import type { CSSProperties, ReactNode } from 'react';
import { Download, Lock } from 'lucide-react';

export type CurrencyType = 'gem' | 'gold' | 'coupon' | 'token' | 'aoyi';
export type Quality = 'white' | 'green' | 'blue' | 'purple' | 'red';

/* ---------------------------------------------------------- 货币图标 */
/** ⚠ 简笔占位图形：真实图标为美术切图，拿到素材后替换此处即可 */
export function CurrencyIcon({ type, size = 22 }: { type: CurrencyType; size?: number }) {
  const cls: Record<CurrencyType, string> = { gem: 'g-ci--gem', gold: 'g-ci--gold', coupon: 'g-ci--coupon', token: 'g-ci--token', aoyi: 'g-ci--aoyi' };
  return (
    <span className="g-currency-icon" style={{ width: size, height: size }} role="img" aria-label={type}>
      <span className={`g-ci ${cls[type]}`} />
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
    <span className={`g-currency-bar ${className}`}>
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
    <span className={`g-price ${className}`}>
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
  return <span className={`g-mall-tag g-mall-tag--${type} ${className}`}>{text ?? fallback[type]}</span>;
}

/* --------------------------------------------------------------- 角标 */
export function CornerTag({ label = '热卖', countdown, className = '' }: { label?: ReactNode; countdown?: ReactNode; className?: string }) {
  return (
    <span className={`g-corner-tag ${className}`}>
      <span className="g-corner-tag__hot">{label}</span>
      {countdown && <CountdownTag>{countdown}</CountdownTag>}
    </span>
  );
}
/** 倒计时标签：传入 days 显示「剩余 N 天」，或直接传入文本 */
export function CountdownTag({ days, children, className = '' }: { days?: number; children?: ReactNode; className?: string }) {
  return <span className={`g-countdown-tag ${className}`}>{children ?? (days !== undefined ? `剩余${days}天` : '')}</span>;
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
    <span className={`g-dot g-dot--${type} ${className}`} role="img" aria-label={type === 'number' ? `${count} 条新消息` : '有新内容'}>
      {icon}
      {type === 'number' && <span>{count}</span>}
      {type === 'new' && 'NEW'}
    </span>
  );
}

/* ---------------------------------------------------------- 品质色条 */
export function QualityBar({ quality = 'purple', className = '' }: { quality?: Quality; className?: string }) {
  return <span className={`g-quality-bar ${className}`} data-quality={quality} />;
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
    <span className={`g-item-icon g-item-icon--${size} ${className}`} data-locked={locked}>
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
    <span className={`g-download ${className}`}>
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
  return <span className={`g-caption ${className}`}>{children}</span>;
}

/* ------------------------------------------------------- 道具格 */
export function ItemFrame({ quality, children, className = '' }: { quality?: Quality; children?: ReactNode; className?: string }) {
  const q = quality ? `var(--g-quality-${quality})` : undefined;
  return (
    <span className={`g-item-frame ${className}`} style={{ '--q': q } as CSSProperties}>
      {children}
    </span>
  );
}
