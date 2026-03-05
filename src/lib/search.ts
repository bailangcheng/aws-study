/**
 * 検索ロジック — Fuse.js ラッパー
 *
 * 将来サーバーサイド検索 (API Route / Algolia) に切り替える場合は
 * このファイルの実装を変更する。インターフェースは変わらない。
 */

import Fuse from 'fuse.js';
import type { Service } from '@/types';

let fuseInstance: Fuse<Service> | null = null;

function getFuse(services: Service[]): Fuse<Service> {
  if (!fuseInstance) {
    fuseInstance = new Fuse(services, {
      keys: [
        { name: 'name',     weight: 0.4 },
        { name: 'keywords', weight: 0.3 },
        { name: 'purpose',  weight: 0.2 },
        { name: 'tags.label', weight: 0.1 },
      ],
      threshold: 0.3,
      includeScore: true,
    });
  }
  return fuseInstance;
}

export function searchServices(services: Service[], query: string): Service[] {
  if (!query.trim()) return services;
  const fuse = getFuse(services);
  return fuse.search(query).map((r) => r.item);
}

export function resetSearchCache() {
  fuseInstance = null;
}
