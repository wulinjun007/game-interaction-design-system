import type { ReactNode } from 'react';

/* 本文件全部为「待补充」的美术类组件：Figma 中只有切图、没有可还原的结构。
   统一渲染为按真实尺寸的虚线占位框，拿到素材后替换对应实现即可。 */

/* ---------------------------------------------------------- 造型卡面 */
/** ⚠ 170×260 美术切图，占位 */
export function Card({ art, className = '' }: { art?: ReactNode; className?: string }) {
  return <span className={`g-card ${className}`}>{art ?? '造型卡面 170×260'}</span>;
}

/* ---------------------------------------------------------- 皮肤铭牌 */
/** ⚠ 神话 142×79 / 稀世 77×43 美术切图，当前为形状近似 */
export function SkinNameplate({ type = 'myth', children, className = '' }: { type?: 'myth' | 'rare'; children?: ReactNode; className?: string }) {
  return <span className={`g-nameplate g-nameplate--${type} ${className}`}>{children ?? (type === 'myth' ? '神话' : '稀世')}</span>;
}

/* -------------------------------------------------------------- 头像 */
/** ⚠ 头像图为美术资源，占位 */
export function Avatar({ src, alt = '头像', className = '' }: { src?: string; alt?: string; className?: string }) {
  return (
    <span className={`g-avatar ${className}`}>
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
    <span className={`g-avatar-frame ${className}`} style={{ width: s, height: s }}>
      {children ?? <Avatar src={undefined} />}
    </span>
  );
}

/* ---------------------------------------------------------- 头像状态 */
/** ⚠ 在线 / 变灰 的状态标样式未导出 */
export function AvatarStatus({ online = true, src, className = '' }: { online?: boolean; src?: string; className?: string }) {
  return (
    <span className={`g-avatar-status ${className}`} data-online={online}>
      {src ? <img src={src} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%', filter: online ? 'none' : 'grayscale(1)' }} /> : <Avatar src={undefined} />}
    </span>
  );
}

/* ---------------------------------------------------------- 段位框 */
/** ⚠ 9 个尺寸约 305×462 ~ 357×485，美术切图，占位 */
export function RankFrame({ className = '' }: { className?: string }) {
  return <span className={`g-rank-frame ${className}`}>段位框 357×483</span>;
}

/* ------------------------------------------------------ 召唤师技能 */
/** ⚠ 10 个技能图标为美术切图，占位 */
export function SummonSkill({ art, className = '' }: { art?: ReactNode; className?: string }) {
  return <span className={`g-summon-skill ${className}`}>{art ?? '技能'}</span>;
}

/* ------------------------------------------------------ 组队房间头像 */
/** ⚠ 内部结构未导出：位置为空 110×151 / 房主 110×151 / 队员 160×177 */
export function TeamAvatar({ role = 'empty', className = '' }: { role?: 'empty' | 'owner' | 'member'; className?: string }) {
  return <span className={`g-team-avatar g-team-avatar--${role} ${className}`}>{role === 'empty' ? '+ 空位' : role === 'owner' ? '房主' : '队员'}</span>;
}

/* ------------------------------------------------------ 组队房间信息 */
export type TeamInfoState = 'matching' | 'offline' | 'lose' | 'win';
/** ⚠ 内部结构未导出：配对中 / 离线 / 在线 败方MVP 235×75 / 在线 胜方MVP 241×73 */
export function TeamInfo({ state = 'offline', className = '' }: { state?: TeamInfoState; className?: string }) {
  const label = { matching: '配对中', offline: '离线', lose: '在线 · 败方 MVP', win: '在线 · 胜方 MVP' }[state];
  return <span className={`g-team-info ${className}`}>{label}</span>;
}

/* ---------------------------------------------------------- 基础布局 */
/** ⚠ 1278×720 窄屏 + 通用背景（整图切图，占位） */
export function BaseLayout({ children, className = '' }: { children?: ReactNode; className?: string }) {
  return (
    <span className={`g-base-layout ${className}`}>
      {children ?? '通用背景 1660×1024（窄屏居中裁切，偏移 -211,-152）'}
    </span>
  );
}

/* ---------------------------------------------------------- 基础底板 */
/** ⚠ CMP-BASEPLATE 786×403：通用弹窗底板，边框 / 底纹 / 角标均为切图 */
export function BasePlate({ children, className = '' }: { children?: ReactNode; className?: string }) {
  return <span className={`g-baseplate ${className}`}>{children ?? 'CMP-BASEPLATE 786×403'}</span>;
}
