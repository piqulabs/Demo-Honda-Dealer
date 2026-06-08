import { Container } from "@/components/ui/container";
import { RevealOnScroll } from "@/components/ui/reveal-on-scroll";
import { SectionHeading } from "@/components/ui/section-heading";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";
import { MotorcycleGrid } from "@/components/home/motorcycle-grid";
import { CATEGORY_LABELS } from "@/lib/constants";
import type { Motorcycle, MotorcycleFilter } from "@/types";

function filterDescription(activeFilter: MotorcycleFilter): string {
  if (activeFilter === "all") {
    return "Harga OTR dan ketersediaan stok dapat berubah — hubungi sales untuk info terbaru.";
  }
  return `Menampilkan motor kategori ${CATEGORY_LABELS[activeFilter]}. Harga OTR dan stok dapat berubah — hubungi sales untuk info terbaru.`;
}

export function FeaturedMotorcycles({
  motorcycles,
  activeFilter,
  whatsappUrl,
}: {
  motorcycles: Motorcycle[];
  activeFilter: MotorcycleFilter;
  whatsappUrl: string;
}) {
  return (
    <section
      id="motor"
      className="motor-catalog-section relative scroll-mt-[4.5rem] lg:scroll-mt-20"
    >
      <div className="motor-catalog-glow" aria-hidden="true" />
      <Container className="relative section-padding">
        <RevealOnScroll>
          <SectionHeading
            tone="dark"
            title="Motor Unggulan"
            description={filterDescription(activeFilter)}
            action={{
              label: "Konsultasi via WhatsApp",
              href: whatsappUrl,
              external: true,
              whatsappPlacement: "motor_section_heading",
            }}
          />
        </RevealOnScroll>

        <MotorcycleGrid
          motorcycles={motorcycles}
          activeFilter={activeFilter}
          whatsappUrl={whatsappUrl}
        />

        <RevealOnScroll delay={120}>
          <div className="catalog-conversion-band">
            <div className="catalog-conversion-copy">
              <p className="catalog-conversion-title">
                Belum menemukan motor yang pas?
              </p>
              <p className="catalog-conversion-desc">
                Tim sales kami siap bantu pilih unit, cek stok, dan simulasi cicilan — gratis via WhatsApp.
              </p>
            </div>
            <WhatsAppButton
              href={whatsappUrl}
              label="Hubungi Sales WhatsApp"
              size="lg"
              placement="motor_catalog_band"
              className="motion-btn-lift hero-cta-whatsapp catalog-conversion-btn"
            />
          </div>
        </RevealOnScroll>
      </Container>
    </section>
  );
}
