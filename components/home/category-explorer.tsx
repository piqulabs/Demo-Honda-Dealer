import { Container } from "@/components/ui/container";
import { RevealOnScroll } from "@/components/ui/reveal-on-scroll";
import { SectionHeading } from "@/components/ui/section-heading";
import { CategoryCard } from "@/components/ui/category-card";
import { CATEGORIES } from "@/lib/constants";
import type { MotorCategory } from "@/types";

export function CategoryExplorer({
  categoryCounts,
}: {
  categoryCounts: Record<MotorCategory, number>;
}) {
  return (
    <section className="section-padding bg-background">
      <Container>
        <RevealOnScroll>
          <SectionHeading title="Kategori Motor" />
        </RevealOnScroll>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {CATEGORIES.map((category, index) => (
            <RevealOnScroll key={category.slug} delay={index * 80}>
              <CategoryCard
                category={category}
                modelCount={categoryCounts[category.slug]}
              />
            </RevealOnScroll>
          ))}
        </div>
      </Container>
    </section>
  );
}
