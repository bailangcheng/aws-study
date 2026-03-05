interface StatsBarProps {
  visibleCount: number;
  totalCount: number;
}

export default function StatsBar({ visibleCount, totalCount }: StatsBarProps) {
  return (
    <div className="bg-white border-b border-[#E2E8F0] px-4 py-2">
      <div className="max-w-5xl mx-auto flex items-center gap-4 flex-wrap">
        <div className="flex items-center gap-1.5 text-xs text-[#64748B]">
          <span className="w-2.5 h-2.5 rounded-full bg-[#DC2626] inline-block" />
          超頻出 ★★★
        </div>
        <div className="flex items-center gap-1.5 text-xs text-[#64748B]">
          <span className="w-2.5 h-2.5 rounded-full bg-[#2563EB] inline-block" />
          頻出 ★★
        </div>
        <div className="flex items-center gap-1.5 text-xs text-[#64748B]">
          <span className="w-2.5 h-2.5 rounded-full bg-[#16A34A] inline-block" />
          標準 ★
        </div>
        <span className="ml-auto text-xs font-semibold text-[#232F3E] sm:hidden">
          {visibleCount} / {totalCount} 件
        </span>
      </div>
    </div>
  );
}
