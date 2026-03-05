import type { TagType } from '@/types';

interface ServiceTagProps {
  label: string;
  type?: TagType;
}

const tagStyles: Record<NonNullable<TagType>, { bg: string; color: string; border: string; prefix?: string }> = {
  default: { bg: '#EEF2FF', color: '#4338CA', border: '#C7D2FE' },
  pro:     { bg: '#F0FDF4', color: '#15803D', border: '#BBF7D0', prefix: '✓ ' },
  con:     { bg: '#FFF1F2', color: '#BE123C', border: '#FECDD3', prefix: '✗ ' },
};

export default function ServiceTag({ label, type = 'default' }: ServiceTagProps) {
  const style = tagStyles[type];
  return (
    <span
      style={{
        backgroundColor: style.bg,
        color: style.color,
        borderColor: style.border,
      }}
      className="inline-flex items-center border rounded-full px-2.5 py-0.5 text-xs font-medium"
    >
      {style.prefix && <span className="mr-0.5 font-bold">{style.prefix}</span>}
      {label}
    </span>
  );
}
