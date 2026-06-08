"use client";

import { cn } from "@/lib/utils";
import type { MotorcycleFilter } from "@/types";

export function CategoryFilterTab({
  label,
  count,
  value,
  isActive,
  onSelect,
}: {
  label: string;
  count?: number;
  value: MotorcycleFilter;
  isActive: boolean;
  onSelect: (value: MotorcycleFilter) => void;
}) {
  const displayLabel = count !== undefined ? `${label} (${count})` : label;

  return (
    <button
      type="button"
      aria-pressed={isActive}
      onClick={() => onSelect(value)}
      className={cn(
        "discover-tab motion-category-tab min-h-11 shrink-0 cursor-pointer rounded-lg px-4 py-2.5 text-sm font-medium tracking-wide transition-all duration-300",
        isActive
          ? "discover-tab-active bg-honda-red text-white shadow-lg shadow-honda-red/25"
          : "text-white/55 hover:bg-white/[0.06] hover:text-white/90",
      )}
    >
      {displayLabel}
    </button>
  );
}
