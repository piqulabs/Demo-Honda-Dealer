import Image from "next/image";
import { resolveMotorImageSrc } from "@/lib/motor-image";
import { cn } from "@/lib/utils";
import type { CategoryItem } from "@/types";

export function CategoryCard({
  category,
  modelCount,
  isActive = false,
  onSelect,
}: {
  category: CategoryItem;
  modelCount: number;
  isActive?: boolean;
  onSelect?: () => void;
}) {
  const content = (
    <div
      className={cn(
        "discover-tile group relative aspect-[3/4] overflow-hidden rounded-xl md:aspect-[4/5]",
        isActive && "discover-tile-active",
      )}
    >
      <Image
        src={resolveMotorImageSrc(category.image)}
        alt={category.title}
        fill
        className="motion-img-zoom object-cover object-center"
        sizes="(max-width: 768px) 50vw, 25vw"
      />
      <div className="discover-tile-overlay" aria-hidden="true" />
      <div className="discover-tile-scrim" aria-hidden="true" />
      <div className="discover-tile-text absolute inset-x-0 bottom-0 z-10 p-5 md:p-6">
        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-honda-red">
          {modelCount} model
        </p>
        <p className="mt-2 text-xl font-semibold tracking-tight text-white md:text-2xl">
          {category.title}
        </p>
        <p className="mt-2 text-sm leading-relaxed text-white/85">{category.description}</p>
      </div>
      {isActive && (
        <div className="discover-tile-indicator" aria-hidden="true" />
      )}
    </div>
  );

  if (onSelect) {
    return (
      <button
        type="button"
        onClick={onSelect}
        aria-pressed={isActive}
        aria-label={`Filter kategori ${category.title}, ${modelCount} model`}
        className="block w-full cursor-pointer text-left"
      >
        {content}
      </button>
    );
  }

  return <div className="block">{content}</div>;
}
