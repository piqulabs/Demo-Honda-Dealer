import { MotorCatalog } from "@/components/home/motor-catalog";
import { HeroSection } from "@/components/home/hero-section";
import { PromoSpotlight } from "@/components/home/promo-spotlight";
import { SocialProof } from "@/components/home/social-proof";
import { TrustBar } from "@/components/home/trust-bar";
import { ShowroomLocation } from "@/components/home/showroom-location";
import { WhatsAppCTA } from "@/components/home/whatsapp-cta";
import { WorkshopOverview } from "@/components/home/workshop-overview";
import { dealer } from "@/data/dealer";
import { getCategoryCount, motorcycles } from "@/data/motorcycles";
import { highlightPromos } from "@/data/promos";
import { services } from "@/data/services";
import {
  getGeneralWhatsAppUrl,
  getServiceWhatsAppUrl,
} from "@/lib/dealer-contact";
import type { MotorCategory } from "@/types";

export default function HomePage() {
  const whatsappUrl = getGeneralWhatsAppUrl();
  const serviceWhatsAppUrl = getServiceWhatsAppUrl();

  const categoryCounts = {
    matic: getCategoryCount("matic"),
    sport: getCategoryCount("sport"),
    cub: getCategoryCount("cub"),
    electric: getCategoryCount("electric"),
  } satisfies Record<MotorCategory, number>;

  return (
    <>
      <HeroSection
        headline={dealer.brandLabel}
        subheadline={`${dealer.trustLabel} — katalog motor lengkap, harga OTR transparan, dan bantuan pemilihan unit serta simulasi cicilan di Jambi.`}
        imageSrc="/images/hero/hondaPcx.webp"
        imageAlt={`Honda PCX — motor unggulan di ${dealer.brandLabel}`}
        catalogHref="#motor"
        whatsappUrl={whatsappUrl}
      />
      <TrustBar whatsappUrl={whatsappUrl} />
      <SocialProof whatsappUrl={whatsappUrl} />
      <MotorCatalog
        motorcycles={motorcycles}
        categoryCounts={categoryCounts}
        whatsappUrl={whatsappUrl}
      />
      <PromoSpotlight promos={highlightPromos} whatsappUrl={whatsappUrl} />
      <WorkshopOverview
        services={services}
        whatsappUrl={serviceWhatsAppUrl}
        imageSrc="/images/workshop/mekanik.jpg"
      />
      <WhatsAppCTA
        title="Siap Membawa Pulang Honda Impian Anda?"
        description="Konsultasikan kebutuhan Anda dengan tim sales Honda Digital Center Jambi sekarang."
        whatsappUrl={whatsappUrl}
      />
      <ShowroomLocation whatsappUrl={whatsappUrl} />
    </>
  );
}
