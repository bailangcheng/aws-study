export type Frequency = 1 | 2 | 3;
export type TagType = 'default' | 'pro' | 'con';

export interface ServiceTag {
  label: string;
  type?: TagType;
}

export interface Service {
  slug: string;
  name: string;
  category: string;
  frequency: Frequency;
  purpose: string;
  tags: ServiceTag[];
  keywords: string[];
  examTipsHtml: string;
}

export interface Category {
  id: string;
  labelJa: string;
  order: number;
}

export interface QuickRefRow {
  key: string;
  value: string;
}

export interface QuickRefTable {
  id: string;
  title: string;
  headers?: string[];
  rows: QuickRefRow[] | string[][];
}
