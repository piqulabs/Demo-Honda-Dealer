import { CategoryExplorer } from "@/components/home/category-explorer";
import { FeaturedMotorcycles } from "@/components/home/featured-motorcycles";
import { HeroSection } from "@/components/home/hero-section";
import { PromoSpotlight } from "@/components/home/promo-spotlight";
import { TrustBar } from "@/components/home/trust-bar";
import { WhatsAppCTA } from "@/components/home/whatsapp-cta";
import { WorkshopOverview } from "@/components/home/workshop-overview";
import { dealer } from "@/data/dealer";
import { featuredMotorcycles, getCategoryCount } from "@/data/motorcycles";
import { highlightPromos } from "@/data/promos";
import { services } from "@/data/services";
import type { MotorCategory } from "@/types";
import {
  buildWhatsAppUrl,
  generalInquiryMessage,
  serviceInquiryMessage,
} from "@/lib/whatsapp";

export default function HomePage() {
  const whatsappUrl = buildWhatsAppUrl(
    dealer.whatsapp,
    generalInquiryMessage(),
  );

  const categoryCounts = {
    matic: getCategoryCount("matic"),
    sport: getCategoryCount("sport"),
    cub: getCategoryCount("cub"),
    electric: getCategoryCount("electric"),
  } satisfies Record<MotorCategory, number>;

  return (
    <>
      <HeroSection
        headline="Dealer Resmi Honda di Bandung"
        subheadline="Katalog motor lengkap, harga OTR transparan, dan bantuan pemilihan unit serta simulasi cicilan."
        imageSrc="/images/hero/hondaPcx.webp"
        imageAlt="Honda PCX — motor unggulan di showroom"
        catalogHref="#motor"
        whatsappUrl={whatsappUrl}
      />
      <TrustBar />
      <CategoryExplorer categoryCounts={categoryCounts} />
      <FeaturedMotorcycles motorcycles={featuredMotorcycles} />
      <PromoSpotlight promos={highlightPromos} />
      <WorkshopOverview
        services={services}
        bengkelHref="#bengkel"
        whatsappUrl={buildWhatsAppUrl(
          dealer.whatsapp,
          serviceInquiryMessage(),
        )}
        imageSrc="/images/workshop/mekanik.jpg"
      />
      <WhatsAppCTA
        title="Butuh bantuan memilih motor?"
        whatsappUrl={whatsappUrl}
      />
    </>
  );
}
