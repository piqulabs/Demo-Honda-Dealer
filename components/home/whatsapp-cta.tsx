import { Container } from "@/components/ui/container";
import { RevealOnScroll } from "@/components/ui/reveal-on-scroll";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";

export function WhatsAppCTA({
  title,
  whatsappUrl,
}: {
  title: string;
  whatsappUrl: string;
}) {
  return (
    <section className="border-t border-border bg-background py-10 md:py-12">
      <Container>
        <RevealOnScroll className="mx-auto flex max-w-xl flex-col items-center gap-5 text-center">
          <h2 className="text-2xl font-bold text-foreground md:text-3xl">{title}</h2>
          <WhatsAppButton href={whatsappUrl} size="lg" className="motion-btn-lift" />
        </RevealOnScroll>
      </Container>
    </section>
  );
}
