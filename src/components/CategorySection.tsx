'use client';

import { AnimatePresence } from 'framer-motion';
import type { Service } from '@/types';
import ServiceCard from './ServiceCard';

interface CategorySectionProps {
  categoryId: string;
  categoryLabel: string;
  services: Service[];
}

export default function CategorySection({ categoryId, categoryLabel, services }: CategorySectionProps) {
  if (services.length === 0) return null;

  return (
    <section className="mb-6" aria-label={categoryLabel}>
      {/* Category header */}
      <div className="flex items-center gap-3 mb-3">
        <div className="h-5 w-1 rounded-full bg-[#FF9900]" aria-hidden />
        <h2 className="text-sm font-bold text-[#232F3E] uppercase tracking-wider">
          {categoryLabel}
        </h2>
        <span className="text-xs text-[#94A3B8] font-medium">
          {services.length} サービス
        </span>
      </div>

      {/* Service cards */}
      <div className="grid gap-3 sm:grid-cols-1 lg:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
}
