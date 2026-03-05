'use client';

import { useState, useMemo, useCallback } from 'react';
import type { Service } from '@/types';
import type { QuickRefData } from '@/lib/getQuickRef';
import { CATEGORIES } from '@/lib/categories';
import { searchServices } from '@/lib/search';
import Header from './Header';
import TabBar from './TabBar';
import StatsBar from './StatsBar';
import CategorySection from './CategorySection';
import QuickRefPage from './QuickRefPage';

interface ServicesPageProps {
  services: Service[];
  quickRefData: QuickRefData;
}

export default function ServicesPage({ services, quickRefData }: ServicesPageProps) {
  const [query, setQuery] = useState('');
  const [activeFreq, setActiveFreq] = useState<1 | 2 | 3 | 'all'>('all');
  const [activeTab, setActiveTab] = useState<'services' | 'quickref'>('services');

  const handleQueryChange = useCallback((q: string) => setQuery(q), []);
  const handleFreqChange = useCallback((f: 1 | 2 | 3 | 'all') => setActiveFreq(f), []);
  const handleTabChange = useCallback((tab: 'services' | 'quickref') => setActiveTab(tab), []);

  const filteredServices = useMemo(() => {
    let result = activeFreq === 'all'
      ? services
      : services.filter((s) => s.frequency === activeFreq);

    if (query.trim()) {
      result = searchServices(result, query);
    }
    return result;
  }, [services, activeFreq, query]);

  const groupedByCategory = useMemo(() => {
    const map = new Map<string, Service[]>();
    for (const cat of CATEGORIES) {
      const catServices = filteredServices.filter((s) => s.category === cat.id);
      if (catServices.length > 0) {
        map.set(cat.id, catServices);
      }
    }
    return map;
  }, [filteredServices]);

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F0F4F8' }}>
      <Header
        query={query}
        onQueryChange={handleQueryChange}
        activeFreq={activeFreq}
        onFreqChange={handleFreqChange}
        totalCount={services.length}
        visibleCount={filteredServices.length}
      />

      <TabBar activeTab={activeTab} onTabChange={handleTabChange} />

      {activeTab === 'services' && (
        <>
          <StatsBar visibleCount={filteredServices.length} totalCount={services.length} />
          <main className="max-w-5xl mx-auto px-4 py-6">
            {filteredServices.length === 0 ? (
              <div className="text-center py-20 text-[#94A3B8]">
                <div className="text-4xl mb-3">🔍</div>
                <p className="text-base font-medium">「{query}」に一致するサービスが見つかりませんでした</p>
                <p className="text-sm mt-1">別のキーワードで検索してみてください</p>
              </div>
            ) : (
              CATEGORIES.map((cat) => {
                const catServices = groupedByCategory.get(cat.id);
                if (!catServices) return null;
                return (
                  <CategorySection
                    key={cat.id}
                    categoryId={cat.id}
                    categoryLabel={cat.labelJa}
                    services={catServices}
                  />
                );
              })
            )}
          </main>
        </>
      )}

      {activeTab === 'quickref' && (
        <main>
          <QuickRefPage data={quickRefData} />
        </main>
      )}
    </div>
  );
}
