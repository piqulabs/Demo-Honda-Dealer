import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { RevealOnScroll } from "@/components/ui/reveal-on-scroll";
import { SectionHeading } from "@/components/ui/section-heading";
import { SubtleParallax } from "@/components/ui/subtle-parallax";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";
import type { Service } from "@/types";

export function WorkshopOverview({
  services,
  bengkelHref,
  whatsappUrl,
  imageSrc,
}: {
  services: Service[];
  bengkelHref: string;
  whatsappUrl: string;
  imageSrc: string;
}) {
  return (
    <section id="bengkel" className="section-padding bg-muted scroll-mt-[4.5rem] lg:scroll-mt-20">
      <Container>
        <div className="grid items-center gap-10 md:grid-cols-2 md:gap-12">
          <SubtleParallax className="relative aspect-[4/3] rounded-lg bg-background">
            <Image
              src={imageSrc}
              alt="Bengkel resmi Honda"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </SubtleParallax>

          <RevealOnScroll className="space-y-6">
            <SectionHeading
              title="Bengkel Resmi Honda"
              description="Servis berkala, tune-up, dan penggantian suku cadang original Honda."
              className="mb-0"
            />

            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.id} className="text-sm text-foreground">
                  <span className="font-semibold">{service.title}</span>
                  {" — "}
                  <span className="text-muted-foreground">{service.description}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-col gap-3 sm:flex-row">
              <WhatsAppButton href={whatsappUrl} label="Hubungi Sales WhatsApp" className="motion-btn-lift" />
              <Button href={bengkelHref} variant="outline" className="motion-btn-lift">
                Lihat Layanan Bengkel
              </Button>
            </div>
          </RevealOnScroll>
        </div>
      </Container>
    </section>
  );
}
