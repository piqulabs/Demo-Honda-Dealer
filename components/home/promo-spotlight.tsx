import { Container } from "@/components/ui/container";
import { RevealOnScroll } from "@/components/ui/reveal-on-scroll";
import { SectionHeading } from "@/components/ui/section-heading";
import { PromoCard } from "@/components/promo/promo-card";
import { getPromoWhatsAppUrl } from "@/lib/dealer-contact";
import type { Promo } from "@/types";

export function PromoSpotlight({
  promos,
  whatsappUrl,
}: {
  promos: Promo[];
  whatsappUrl: string;
}) {
  return (
    <section
      id="promo"
      className="promo-campaign-section relative scroll-mt-[4.5rem] lg:scroll-mt-20"
    >
      <div className="promo-campaign-glow" aria-hidden="true" />
      <Container className="relative section-padding">
        <RevealOnScroll>
          <SectionHeading
            tone="dark"
            title="Promo & Program Cicilan"
            description="Penawaran resmi Honda Digital Center Jambi — simulasi cicilan dan info promo terbaru via WhatsApp."
            action={{
              label: "Tanya promo via WhatsApp",
              href: whatsappUrl,
              external: true,
              whatsappPlacement: "promo_section_heading",
            }}
          />
        </RevealOnScroll>

        <div className="grid grid-cols-1 gap-5 md:gap-6">
          {promos.map((promo, index) => (
            <RevealOnScroll key={promo.id} delay={index * 80}>
              <PromoCard
                promo={promo}
                whatsappUrl={getPromoWhatsAppUrl(promo.title)}
              />
            </RevealOnScroll>
          ))}
        </div>
      </Container>
    </section>
  );
}
