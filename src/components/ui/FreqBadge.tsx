import type { Frequency } from '@/types';

interface FreqBadgeProps {
  frequency: Frequency;
}

const config = {
  3: { stars: '★★★', label: '超頻出', bg: '#FEE2E2', color: '#DC2626' },
  2: { stars: '★★',  label: '頻出',   bg: '#DBEAFE', color: '#2563EB' },
  1: { stars: '★',   label: '標準',   bg: '#DCFCE7', color: '#16A34A' },
} as const;

export default function FreqBadge({ frequency }: FreqBadgeProps) {
  const { stars, label, bg, color } = config[frequency];
  return (
    <span
      style={{ backgroundColor: bg, color }}
      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold flex-shrink-0 whitespace-nowrap"
      aria-label={`出題頻度: ${label}`}
    >
      <span className="tracking-tight">{stars}</span>
      <span>{label}</span>
    </span>
  );
}
