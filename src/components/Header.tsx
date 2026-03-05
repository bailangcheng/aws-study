'use client';

import { useCallback } from 'react';
import { MagnifyingGlassIcon, XMarkIcon } from '@heroicons/react/24/outline';
import type { Frequency } from '@/types';

interface HeaderProps {
  query: string;
  onQueryChange: (q: string) => void;
  activeFreq: Frequency | 'all';
  onFreqChange: (freq: Frequency | 'all') => void;
  totalCount: number;
  visibleCount: number;
}

const FREQ_FILTERS: { value: Frequency | 'all'; label: string }[] = [
  { value: 'all', label: 'すべて' },
  { value: 3,     label: '★★★ 超頻出' },
  { value: 2,     label: '★★ 頻出' },
  { value: 1,     label: '★ 標準' },
];

export default function Header({
  query,
  onQueryChange,
  activeFreq,
  onFreqChange,
  totalCount,
  visibleCount,
}: HeaderProps) {
  const handleClear = useCallback(() => onQueryChange(''), [onQueryChange]);

  return (
    <header
      style={{ backgroundColor: '#232F3E' }}
      className="sticky top-0 z-50 shadow-lg"
    >
      <div className="max-w-5xl mx-auto px-4 py-3">
        {/* Title row */}
        <div className="flex items-baseline justify-between mb-3">
          <div>
            <h1 className="text-white text-lg font-bold tracking-tight">
              AWS SAA 速査表
            </h1>
            <p className="text-white/50 text-xs mt-0.5">
              {totalCount} サービス · 12 カテゴリ
            </p>
          </div>
          <span className="text-white/60 text-xs font-medium hidden sm:block">
            {visibleCount} / {totalCount} 件表示
          </span>
        </div>

        {/* Search bar */}
        <div className="relative mb-3">
          <MagnifyingGlassIcon
            className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none"
            style={{ color: 'rgba(255,255,255,0.5)' }}
            aria-hidden
          />
          <input
            type="search"
            className="search-input w-full pl-9 pr-9 py-2.5 rounded-lg text-sm text-white outline-none focus:ring-2 focus:ring-[#FF9900]/60 transition"
            style={{
              backgroundColor: 'rgba(255,255,255,0.12)',
              border: '1px solid rgba(255,255,255,0.18)',
            }}
            placeholder="サービス名やキーワードで検索..."
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            aria-label="サービス検索"
          />
          {query && (
            <button
              onClick={handleClear}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-white/50 hover:text-white transition"
              aria-label="検索をクリア"
            >
              <XMarkIcon className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Frequency filter pills */}
        <div className="flex gap-2 flex-wrap">
          {FREQ_FILTERS.map(({ value, label }) => (
            <button
              key={value}
              onClick={() => onFreqChange(value)}
              className="px-3 py-1 rounded-full text-xs font-semibold border transition-all duration-150"
              style={
                activeFreq === value
                  ? { backgroundColor: '#FF9900', borderColor: '#FF9900', color: '#232F3E' }
                  : { backgroundColor: 'transparent', borderColor: 'rgba(255,255,255,0.3)', color: 'rgba(255,255,255,0.8)' }
              }
              aria-pressed={activeFreq === value}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
