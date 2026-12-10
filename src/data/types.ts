export interface CatalogVariant {
  id: string;
  name: string;
}
export type ItemStatus = 'done' | 'partial' | 'placeholder';
export interface CatalogItem {
  id: string;
  name: string;
  enName: string;
  module: string;
  status: ItemStatus;
  summary: string;
  figmaSetIds: string[];
  figmaNodeId: string;
  figmaUrl: string;
  size: { w: number | null; h: number | null } | null;
  variants: CatalogVariant[];
  variantProps: Record<string, string[]>;
  import: string;
  usage: string;
  component: string;
  source: string;
  cssClass: string;
  tokens: string[];
  todo: string[];
}
export interface CatalogModule {
  id: string;
  title: string;
  subtitle: string;
}
export interface Catalog {
  modules: CatalogModule[];
  statusLabel: Record<ItemStatus, string>;
  items: CatalogItem[];
}
