import { Container } from "@/components/ui/container";
import { RevealOnScroll } from "@/components/ui/reveal-on-scroll";
import { SectionHeading } from "@/components/ui/section-heading";
import { PromoCard } from "@/components/promo/promo-card";
import { dealer } from "@/data/dealer";
import { buildWhatsAppUrl, promoInquiryMessage } from "@/lib/whatsapp";
import type { Promo } from "@/types";

export function PromoSpotlight({ promos }: { promos: Promo[] }) {
  return (
    <section id="promo" className="section-padding bg-background scroll-mt-[4.5rem] lg:scroll-mt-20">
      <Container>
        <RevealOnScroll>
          <SectionHeading
            title="Promo & Program Cicilan"
            action={{ label: "Lihat semua promo", href: "#promo" }}
          />
        </RevealOnScroll>

        <div className="grid gap-6 md:grid-cols-2">
          {promos.map((promo, index) => (
            <RevealOnScroll key={promo.id} delay={index * 100}>
              <PromoCard
                promo={promo}
                whatsappUrl={buildWhatsAppUrl(
                  dealer.whatsapp,
                  promoInquiryMessage(promo.title),
                )}
              />
            </RevealOnScroll>
          ))}
        </div>
      </Container>
    </section>
  );
}
