/**
 * Data Access Layer — サービスデータの取得
 *
 * このファイルだけが MDX ファイルの存在を知っている。
 * 将来 CMS (Sanity / Contentful) や DB (Supabase) に切り替える場合は
 * このファイルの実装だけを変更すれば OK。
 * コンポーネント側は Service[] を受け取るだけで、データソースを意識しない。
 */

import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { remark } from 'remark';
import remarkHtml from 'remark-html';
import type { Service } from '@/types';
import { CATEGORIES } from './categories';

const SERVICES_DIR = path.join(process.cwd(), 'src', 'content', 'services');

async function mdxToHtml(markdown: string): Promise<string> {
  const result = await remark().use(remarkHtml, { sanitize: false }).process(markdown);
  return result.toString();
}

export async function getAllServices(): Promise<Service[]> {
  if (!fs.existsSync(SERVICES_DIR)) return [];

  const files = fs.readdirSync(SERVICES_DIR).filter((f) => f.endsWith('.mdx'));

  const services = await Promise.all(
    files.map(async (filename) => {
      const slug = filename.replace(/\.mdx$/, '');
      const raw = fs.readFileSync(path.join(SERVICES_DIR, filename), 'utf-8');
      const { data, content } = matter(raw);
      const examTipsHtml = await mdxToHtml(content);

      return {
        slug,
        name: data.name ?? slug,
        category: data.category ?? 'compute',
        frequency: (data.frequency ?? 1) as 1 | 2 | 3,
        purpose: data.purpose ?? '',
        tags: (data.tags ?? []) as Service['tags'],
        keywords: (data.keywords ?? []) as string[],
        examTipsHtml,
      } satisfies Service;
    })
  );

  // カテゴリ順 → 同カテゴリ内は頻出度降順でソート
  const categoryOrder = Object.fromEntries(CATEGORIES.map((c) => [c.id, c.order]));
  return services.sort((a, b) => {
    const catDiff = (categoryOrder[a.category] ?? 99) - (categoryOrder[b.category] ?? 99);
    if (catDiff !== 0) return catDiff;
    return b.frequency - a.frequency;
  });
}

export async function getServicesByCategory(category: string): Promise<Service[]> {
  const all = await getAllServices();
  return all.filter((s) => s.category === category);
}
