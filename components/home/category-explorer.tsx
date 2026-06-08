"use client";

import { CategoryFilterTab } from "@/components/ui/category-filter-tab";
import { CategoryCard } from "@/components/ui/category-card";
import { Container } from "@/components/ui/container";
import { RevealOnScroll } from "@/components/ui/reveal-on-scroll";
import { SectionHeading } from "@/components/ui/section-heading";
import { CATEGORIES, MOTOR_FILTER_TABS } from "@/lib/constants";
import type { MotorCategory, MotorcycleFilter } from "@/types";

export function CategoryExplorer({
  activeFilter,
  onFilterChange,
  categoryCounts,
  totalCount,
}: {
  activeFilter: MotorcycleFilter;
  onFilterChange: (filter: MotorcycleFilter) => void;
  categoryCounts: Record<MotorCategory, number>;
  totalCount: number;
}) {
  const tabCounts: Partial<Record<MotorcycleFilter, number>> = {
    all: totalCount,
    ...categoryCounts,
  };

  return (
    <section className="discover-section relative">
      <div className="discover-section-glow" aria-hidden="true" />
      <Container className="relative section-padding">
        <RevealOnScroll>
          <SectionHeading
            tone="dark"
            title="Kategori Motor"
            description="Pilih kelas kendaraan Honda sesuai gaya berkendara — atau chat sales untuk rekomendasi unit terbaik."
            className="mb-8 md:mb-10"
          />
        </RevealOnScroll>

        <RevealOnScroll delay={40}>
          <div
            role="group"
            aria-label="Filter kategori motor"
            className="discover-tablist mb-8 flex gap-2 overflow-x-auto rounded-xl border border-white/[0.08] bg-white/[0.03] p-1.5 scrollbar-none md:mb-10 md:inline-flex md:gap-1"
          >
            {MOTOR_FILTER_TABS.map((tab) => (
              <CategoryFilterTab
                key={tab.value}
                label={tab.label}
                count={tabCounts[tab.value]}
                value={tab.value}
                isActive={activeFilter === tab.value}
                onSelect={onFilterChange}
              />
            ))}
          </div>
        </RevealOnScroll>

        <div className="discover-tile-grid grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4 lg:gap-5">
          {CATEGORIES.map((category, index) => (
            <RevealOnScroll key={category.slug} delay={index * 80}>
              <CategoryCard
                category={category}
                modelCount={categoryCounts[category.slug]}
                isActive={activeFilter === category.slug}
                onSelect={() => onFilterChange(category.slug)}
              />
            </RevealOnScroll>
          ))}
        </div>
      </Container>
    </section>
  );
}
