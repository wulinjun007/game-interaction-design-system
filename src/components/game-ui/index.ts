/**
 * 游戏 UI 交互组件库 —— 统一入口
 * 设计分辨率 1280×720（窄屏），所有尺寸单位 px。
 * 使用前请用 <div className="g-root"> 包裹（或给根节点加 .g-root），以保证字号与盒模型隔离。
 */
import './game-ui.css';

export * from './buttons';
export * from './selection';
export * from './inputs';
export * from './navigation';
export * from './display';
export * from './feedback';
export * from './overlays';
export * from './placeholders';
