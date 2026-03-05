'use client';

import { motion } from 'framer-motion';
import type { Service } from '@/types';
import FreqBadge from './ui/FreqBadge';
import ServiceTag from './ui/ServiceTag';

interface ServiceCardProps {
  service: Service;
}

export default function ServiceCard({ service }: ServiceCardProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.18 }}
      className="group relative bg-white border border-[#E2E8F0] rounded-xl p-4 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
    >
      {/* Top row: name + badge */}
      <div className="flex items-start justify-between gap-3 mb-2">
        <h3 className="text-[15px] font-bold text-[#232F3E] leading-tight">{service.name}</h3>
        <FreqBadge frequency={service.frequency} />
      </div>

      {/* Purpose */}
      <p className="text-sm text-[#64748B] italic mb-3 leading-snug">{service.purpose}</p>

      {/* Tags */}
      {service.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-3">
          {service.tags.map((tag, i) => (
            <ServiceTag key={i} label={tag.label} type={tag.type} />
          ))}
        </div>
      )}

      {/* Exam tips */}
      {service.examTipsHtml && (
        <div className="bg-[#FFFBEB] border-l-4 border-[#F59E0B] rounded-r-lg px-3 py-2.5">
          <div className="text-[10px] font-bold uppercase tracking-wider text-[#D97706] mb-1">
            ⚡ 試験ポイント
          </div>
          <div
            className="text-xs text-[#78350F] leading-relaxed exam-tips-prose"
            dangerouslySetInnerHTML={{ __html: service.examTipsHtml }}
          />
        </div>
      )}
    </motion.div>
  );
}
