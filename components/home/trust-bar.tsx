"use client";

import { Container } from "@/components/ui/container";
import { RevealOnScroll } from "@/components/ui/reveal-on-scroll";
import { TRUST_ITEMS } from "@/lib/constants";

export function TrustBar() {
  return (
    <section className="border-b border-border bg-muted">
      <Container className="py-6 md:py-8">
        <ul className="grid grid-cols-2 gap-x-4 gap-y-3 md:grid-cols-5 md:gap-6">
          {TRUST_ITEMS.map((item, index) => (
            <li key={item}>
              <RevealOnScroll delay={index * 80}>
                <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                  <span className="size-1.5 shrink-0 rounded-full bg-honda-red" aria-hidden="true" />
                  {item}
                </div>
              </RevealOnScroll>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
