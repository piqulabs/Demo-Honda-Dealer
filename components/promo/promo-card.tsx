import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";
import { formatPromoDate } from "@/lib/format";
import type { Promo } from "@/types";

export function PromoCard({
  promo,
  whatsappUrl,
}: {
  promo: Promo;
  whatsappUrl: string;
}) {
  return (
    <Card className="group motion-card-lift overflow-hidden border-border">
      <div className="relative aspect-[16/9] overflow-hidden bg-muted">
        <Image
          src={promo.image}
          alt={promo.title}
          fill
          className="motion-img-zoom object-cover"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>
      <CardContent className="space-y-4 p-5">
        <div className="space-y-1">
          <h3 className="text-xl font-bold text-foreground">{promo.title}</h3>
          <p className="text-sm text-muted-foreground">
            Berlaku hingga {formatPromoDate(promo.validUntil)}
          </p>
        </div>
        <WhatsAppButton
          href={whatsappUrl}
          label="Hubungi Sales WhatsApp"
          fullWidth
          className="motion-cta-glow"
        />
      </CardContent>
    </Card>
  );
}
