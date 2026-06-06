import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";
import { cn } from "@/lib/utils";

const TRUST_SIGNALS = [
  { label: "Dealer Resmi Honda", badge: true },
  { label: "Simulasi Kredit Tersedia", badge: false },
  { label: "Stok Update", badge: false },
  { label: "Konsultasi Gratis", badge: false },
] as const;

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      className={className}
      aria-hidden="true"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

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
    <section className="relative overflow-hidden border-b border-border bg-background">
      <div className="hero-section-bg pointer-events-none absolute inset-0" aria-hidden="true" />

      <Container className="relative z-10 grid items-center gap-10 py-10 md:grid-cols-2 md:gap-12 md:py-16">
        <div className="order-2 space-y-7 md:order-1">
          <div className="space-y-5">
            <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight text-foreground md:text-5xl lg:text-[3.25rem]">
              {headline}
            </h1>
            <p className="max-w-lg text-base leading-relaxed text-muted-foreground md:text-lg">
              {subheadline}
            </p>

            <ul className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:gap-3">
              {TRUST_SIGNALS.map((item, index) => (
                <li
                  key={item.label}
                  className={cn(
                    "motion-hero-badge flex items-center gap-2 text-sm font-medium",
                    `motion-hero-badge-${index}`,
                    item.badge
                      ? "col-span-2 w-fit rounded-md border border-honda-red/25 bg-honda-red/5 px-3 py-2 text-honda-red sm:col-span-1"
                      : "rounded-md border border-border bg-muted/50 px-3 py-2 text-foreground",
                  )}
                >
                  <CheckIcon
                    className={cn(
                      "size-4 shrink-0",
                      item.badge ? "text-honda-red" : "text-stock",
                    )}
                  />
                  {item.label}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Button href={catalogHref} size="lg" fullWidth className="motion-btn-lift sm:w-auto">
              Lihat Katalog Motor
            </Button>
            <WhatsAppButton href={whatsappUrl} size="lg" fullWidth className="motion-btn-lift sm:w-auto" />
          </div>
        </div>

        <div className="relative order-1 aspect-[4/3] md:order-2 md:aspect-square">
          <div className="hero-image-glow" aria-hidden="true" />
          <div className="hero-image-floor" aria-hidden="true" />
          <div className="hero-image-frame">
            <div className="motion-float relative z-[2] h-full w-full">
              <Image
                src={imageSrc}
                alt={imageAlt}
                fill
                priority
                className="hero-image-product relative z-[2] object-contain p-4 md:p-6"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
