import Image from "next/image";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import type { CategoryItem } from "@/types";

export function CategoryCard({
  category,
  modelCount,
}: {
  category: CategoryItem;
  modelCount: number;
}) {
  return (
    <Link href={`/motor?category=${category.slug}`} className="group block">
      <Card className="motion-card-lift overflow-hidden border-border">
        <div className="relative aspect-[4/3] overflow-hidden bg-muted">
          <Image
            src={category.image}
            alt={category.title}
            fill
            className="motion-img-zoom object-cover"
            sizes="(max-width: 768px) 50vw, 25vw"
          />
        </div>
        <div className="space-y-1 p-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-semibold text-foreground">{category.title}</h3>
            <span className="text-xs text-muted-foreground">{modelCount} model</span>
          </div>
          <p className="text-sm text-muted-foreground">{category.description}</p>
        </div>
      </Card>
    </Link>
  );
}
