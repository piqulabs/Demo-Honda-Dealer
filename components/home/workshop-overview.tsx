import Image from "next/image";
import { Container } from "@/components/ui/container";
import { RevealOnScroll } from "@/components/ui/reveal-on-scroll";
import { SectionHeading } from "@/components/ui/section-heading";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";
import type { Service } from "@/types";

const WORKSHOP_BENEFITS = [
  "Teknisi Bersertifikat Honda",
  "Sparepart Original",
  "Booking via WhatsApp",
  "Garansi Pengerjaan",
] as const;

export function WorkshopOverview({
  services,
  whatsappUrl,
  imageSrc,
}: {
  services: Service[];
  whatsappUrl: string;
  imageSrc: string;
}) {
  return (
    <section
      id="bengkel"
      className="workshop-section relative scroll-mt-[4.5rem] lg:scroll-mt-20"
    >
      <div className="workshop-section-glow" aria-hidden="true" />

      <Container className="relative workshop-section-inner">
        <RevealOnScroll>
          <SectionHeading
            tone="dark"
            title="Bengkel Resmi Honda"
            description="Servis berkala, tune-up, dan suku cadang original — standar dealer resmi Honda."
            className="workshop-section-heading"
          />
        </RevealOnScroll>

        <RevealOnScroll delay={40}>
          <ul className="workshop-benefit-grid" aria-label="Keunggulan bengkel">
            {WORKSHOP_BENEFITS.map((benefit) => (
              <li key={benefit} className="workshop-benefit-item">
                <span className="workshop-benefit-check" aria-hidden="true">
                  ✓
                </span>
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        </RevealOnScroll>

        <RevealOnScroll delay={80}>
          <div className="workshop-services">
            <p className="workshop-services-label">Layanan tersedia</p>
            <ul className="workshop-services-list">
              {services.map((service) => (
                <li key={service.id} className="workshop-service-item">
                  <p className="workshop-service-title">{service.title}</p>
                  <p className="workshop-service-desc">{service.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </RevealOnScroll>

        <RevealOnScroll delay={120}>
          <div className="workshop-cta">
            <WhatsAppButton
              href={whatsappUrl}
              label="Booking via WhatsApp"
              size="lg"
              placement="workshop"
              className="motion-btn-lift hero-cta-whatsapp h-11 w-full min-w-[220px] px-7 sm:w-auto"
            />
          </div>
        </RevealOnScroll>

        <RevealOnScroll delay={160}>
          <figure className="workshop-support-image">
            <div className="workshop-support-image-frame">
              <Image
                src={imageSrc}
                alt="Teknisi bengkel resmi Honda"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 80vw, 320px"
              />
            </div>
            <figcaption className="workshop-support-caption">
              Bengkel resmi Honda — standar servis dealer terpercaya
            </figcaption>
          </figure>
        </RevealOnScroll>
      </Container>
    </section>
  );
}
