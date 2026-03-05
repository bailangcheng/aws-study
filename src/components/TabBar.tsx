'use client';

interface TabBarProps {
  activeTab: 'services' | 'quickref';
  onTabChange: (tab: 'services' | 'quickref') => void;
}

const TABS = [
  { id: 'services' as const, label: 'サービス一覧' },
  { id: 'quickref' as const, label: '速記カード' },
];

export default function TabBar({ activeTab, onTabChange }: TabBarProps) {
  return (
    <div className="sticky top-[127px] z-40 bg-white border-b border-[#E2E8F0] shadow-sm">
      <div className="max-w-5xl mx-auto px-4">
        <div className="tabs-scroll flex overflow-x-auto" role="tablist">
          {TABS.map(({ id, label }) => (
            <button
              key={id}
              role="tab"
              aria-selected={activeTab === id}
              onClick={() => onTabChange(id)}
              className="px-5 py-3 text-sm font-semibold whitespace-nowrap border-b-2 transition-all duration-150"
              style={{
                color: activeTab === id ? '#232F3E' : '#94A3B8',
                borderBottomColor: activeTab === id ? '#FF9900' : 'transparent',
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
