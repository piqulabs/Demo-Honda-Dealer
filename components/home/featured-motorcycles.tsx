import { Container } from "@/components/ui/container";
import { RevealOnScroll } from "@/components/ui/reveal-on-scroll";
import { SectionHeading } from "@/components/ui/section-heading";
import { MotorCard } from "@/components/motor/motor-card";
import { buildWhatsAppUrl, motorInquiryMessage } from "@/lib/whatsapp";
import { dealer } from "@/data/dealer";
import type { Motorcycle } from "@/types";

export function FeaturedMotorcycles({
  motorcycles,
}: {
  motorcycles: Motorcycle[];
}) {
  return (
    <section id="motor" className="section-padding bg-muted scroll-mt-[4.5rem] lg:scroll-mt-20">
      <Container>
        <RevealOnScroll>
          <SectionHeading
            title="Motor Unggulan"
            description="Harga OTR dan ketersediaan stok dapat berubah — hubungi sales untuk info terbaru."
            action={{ label: "Lihat semua motor", href: "#motor" }}
          />
        </RevealOnScroll>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {motorcycles.map((motorcycle, index) => (
            <RevealOnScroll key={motorcycle.id} delay={index * 80}>
              <MotorCard
                motorcycle={motorcycle}
                whatsappUrl={buildWhatsAppUrl(
                  dealer.whatsapp,
                  motorInquiryMessage(motorcycle.name),
                )}
              />
            </RevealOnScroll>
          ))}
        </div>
      </Container>
    </section>
  );
}
