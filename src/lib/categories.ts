import type { Category } from '@/types';

export const CATEGORIES: Category[] = [
  { id: 'compute',     labelJa: 'コンピューティング',     order: 1 },
  { id: 'storage',     labelJa: 'ストレージ',             order: 2 },
  { id: 'database',    labelJa: 'データベース',           order: 3 },
  { id: 'networking',  labelJa: 'ネットワーク & CDN',     order: 4 },
  { id: 'security',    labelJa: 'セキュリティ & ID管理',  order: 5 },
  { id: 'management',  labelJa: '管理 & モニタリング',    order: 6 },
  { id: 'integration', labelJa: 'アプリ統合',             order: 7 },
  { id: 'analytics',   labelJa: 'アナリティクス',         order: 8 },
  { id: 'migration',   labelJa: '移行 & 転送',            order: 9 },
  { id: 'devtools',    labelJa: '開発者ツール & IaC',     order: 10 },
  { id: 'dr',          labelJa: '災害対策 & 高可用性',    order: 11 },
  { id: 'cost',        labelJa: 'コスト管理',             order: 12 },
];

export function getCategoryLabel(id: string): string {
  return CATEGORIES.find((c) => c.id === id)?.labelJa ?? id;
}
