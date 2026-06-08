"use client";

import { useCallback, useMemo, useState } from "react";
import { CategoryExplorer } from "@/components/home/category-explorer";
import { FeaturedMotorcycles } from "@/components/home/featured-motorcycles";
import { filterMotorcycles } from "@/data/motorcycles";
import { scrollToSection } from "@/lib/scroll";
import { trackCtaClick } from "@/lib/analytics/track";
import type { MotorCategory, Motorcycle, MotorcycleFilter } from "@/types";

export function MotorCatalog({
  motorcycles,
  categoryCounts,
  whatsappUrl,
}: {
  motorcycles: Motorcycle[];
  categoryCounts: Record<MotorCategory, number>;
  whatsappUrl: string;
}) {
  const [activeFilter, setActiveFilter] = useState<MotorcycleFilter>("all");

  const filteredMotorcycles = useMemo(
    () => filterMotorcycles(motorcycles, activeFilter),
    [motorcycles, activeFilter],
  );

  const handleFilterChange = useCallback((filter: MotorcycleFilter) => {
    setActiveFilter(filter);
    trackCtaClick("category_filter", filter);
    requestAnimationFrame(() => {
      scrollToSection("motor");
    });
  }, []);

  return (
    <>
      <CategoryExplorer
        activeFilter={activeFilter}
        onFilterChange={handleFilterChange}
        categoryCounts={categoryCounts}
        totalCount={motorcycles.length}
      />
      <FeaturedMotorcycles
        motorcycles={filteredMotorcycles}
        activeFilter={activeFilter}
        whatsappUrl={whatsappUrl}
      />
    </>
  );
}
