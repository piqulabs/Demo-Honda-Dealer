import Image from "next/image";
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
    <article className="promo-campaign-card group overflow-hidden rounded-2xl">
      <div className="promo-campaign-media relative aspect-[16/9] overflow-hidden md:aspect-[2/1]">
        <Image
          src={promo.image}
          alt={promo.title}
          fill
          className="motion-img-zoom object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
        <div className="promo-campaign-overlay" aria-hidden="true" />
        <div className="promo-campaign-scrim" aria-hidden="true" />

        <div className="promo-campaign-content">
          <div className="promo-campaign-copy">
            <p className="promo-campaign-eyebrow">Program Promo</p>
            <h3 className="promo-campaign-title">{promo.title}</h3>
            <p className="promo-campaign-description">{promo.description}</p>
            <p className="promo-campaign-validity">
              Berlaku hingga {formatPromoDate(promo.validUntil)}
            </p>
          </div>
          <div className="promo-campaign-actions">
            <WhatsAppButton
              href={whatsappUrl}
              label="Hubungi Sales WhatsApp"
              size="lg"
              promoId={promo.id}
              promoTitle={promo.title}
              placement="promo_card"
              className="motion-cta-glow h-12 px-8"
            />
          </div>
        </div>
      </div>
    </article>
  );
}
