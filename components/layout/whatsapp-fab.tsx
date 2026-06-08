import { WhatsAppButton } from "@/components/ui/whatsapp-button";

export function WhatsAppFAB({ whatsappUrl }: { whatsappUrl: string }) {
  return (
    <div className="whatsapp-fab-wrap fixed bottom-5 right-5 z-50 md:bottom-6 md:right-6">
      <WhatsAppButton
        href={whatsappUrl}
        label="Hubungi Sales WhatsApp"
        size="lg"
        iconOnly
        placement="fab"
        className="motion-fab size-12 shadow-md"
      />
    </div>
  );
}
