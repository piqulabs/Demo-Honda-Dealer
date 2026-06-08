import { Container } from "@/components/ui/container";
import { RevealOnScroll } from "@/components/ui/reveal-on-scroll";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";
import { dealer } from "@/data/dealer";

const TRUST_SIGNALS = [
  dealer.trustLabel,
  "Respon cepat via WhatsApp",
  "Simulasi cicilan gratis",
] as const;

export function WhatsAppCTA({
  title,
  description,
  whatsappUrl,
}: {
  title: string;
  description?: string;
  whatsappUrl: string;
}) {
  return (
    <section className="conversion-premium relative overflow-hidden">
      <div className="conversion-premium-glow" aria-hidden="true" />
      <Container className="relative section-padding">
        <RevealOnScroll className="conversion-premium-inner">
          <div className="conversion-premium-copy max-w-2xl">
            <span className="section-heading-accent" aria-hidden="true" />
            <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-white md:text-4xl">
              {title}
            </h2>
            {description && (
              <p className="mt-3 text-base leading-relaxed text-white/60 md:text-lg md:leading-8">
                {description}
              </p>
            )}
            <ul className="conversion-trust-pills" aria-label="Keunggulan dealer">
              {TRUST_SIGNALS.map((signal) => (
                <li key={signal}>{signal}</li>
              ))}
            </ul>
          </div>
          <WhatsAppButton
            href={whatsappUrl}
            label="Hubungi Sales WhatsApp"
            size="lg"
            placement="conversion_section"
            className="motion-btn-lift hero-cta-whatsapp conversion-premium-btn h-12 w-full min-w-0 px-8 sm:w-auto sm:min-w-[260px]"
          />
        </RevealOnScroll>
      </Container>
    </section>
  );
}
