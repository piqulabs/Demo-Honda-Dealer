import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";

export function HeroSection({
  headline,
  subheadline,
  imageSrc,
  imageAlt,
  catalogHref,
  whatsappUrl,
}: {
  headline: string;
  subheadline: string;
  imageSrc: string;
  imageAlt: string;
  catalogHref: string;
  whatsappUrl: string;
}) {
  return (
    <section className="hero-premium relative flex min-h-[100svh] flex-col">
      <div className="hero-premium-bg" aria-hidden="true" />
      <div className="hero-premium-ambient" aria-hidden="true" />
      <div className="hero-premium-grain" aria-hidden="true" />
      <div className="hero-premium-vignette" aria-hidden="true" />

      <Container className="relative z-10 flex flex-1 flex-col justify-end pb-16 pt-32 sm:pb-20 sm:pt-36 lg:justify-center lg:pb-28 lg:pt-40">
        <div className="grid items-end gap-12 lg:grid-cols-[minmax(0,42%)_minmax(0,58%)] lg:items-center lg:gap-16 xl:gap-20">
          <div className="hero-premium-copy order-2 lg:order-1">
            <div className="hero-premium-accent" aria-hidden="true" />

            <h1 className="hero-premium-display mt-12 text-[2.625rem] font-semibold leading-[0.96] tracking-[-0.025em] text-white sm:text-5xl lg:mt-14 lg:text-[3.5rem] xl:text-[4.25rem]">
              {headline}
            </h1>

            <p className="hero-premium-lead mt-8 max-w-md text-base leading-[1.75] text-white/55 sm:text-lg lg:mt-10 lg:max-w-lg lg:text-xl lg:leading-8">
              {subheadline}
            </p>

            <div className="hero-premium-actions mt-14 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4 lg:mt-16">
              <WhatsAppButton
                href={whatsappUrl}
                size="lg"
                placement="hero"
                className="motion-btn-lift hero-cta-whatsapp h-12 px-8 sm:min-w-[220px]"
              />
              <Button
                href={catalogHref}
                variant="outline"
                size="md"
                className="motion-btn-lift hero-cta-secondary h-11 px-6 text-sm font-medium sm:min-w-[200px]"
              >
                Lihat Katalog Motor
              </Button>
            </div>
          </div>

          <div className="hero-premium-visual order-1 lg:order-2">
            <div className="hero-premium-visual-inner">
              <div className="hero-premium-image-frame">
                <Image
                  src={imageSrc}
                  alt={imageAlt}
                  fill
                  priority
                  className="hero-premium-image object-contain object-center"
                  sizes="(max-width: 1024px) 90vw, 52vw"
                />
              </div>
            </div>
          </div>
        </div>
      </Container>

      <div className="hero-premium-fade" aria-hidden="true" />
    </section>
  );
}
