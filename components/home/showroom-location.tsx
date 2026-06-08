import Image from "next/image";
import { TrackedMapsButton } from "@/components/analytics/tracked-maps-button";
import { Container } from "@/components/ui/container";
import { RevealOnScroll } from "@/components/ui/reveal-on-scroll";
import { SectionHeading } from "@/components/ui/section-heading";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";
import {
  dealer,
  getDealerFullAddress,
  getGoogleMapsEmbedUrl,
  getGoogleMapsSearchUrl,
} from "@/data/dealer";
import { getGeneralWhatsAppUrl } from "@/lib/dealer-contact";

function MapPinIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 21s7-4.5 7-11a7 7 0 1 0-14 0c0 6.5 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

function ClockIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function LocationPreview({
  mapsUrl,
  embedUrl,
  fullAddress,
  showroomImage,
}: {
  mapsUrl: string;
  embedUrl: string;
  fullAddress: string;
  showroomImage?: string;
}) {
  if (showroomImage) {
    return (
      <div className="showroom-location-preview">
        <div className="showroom-location-preview-frame showroom-location-photo-frame">
          <Image
            src={showroomImage}
            alt={`Showroom ${dealer.brandLabel} — ${fullAddress}`}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 500px"
          />
        </div>
        <TrackedMapsButton
          href={mapsUrl}
          placement="showroom_preview"
          variant="outline"
          size="md"
          fullWidth
          className="premium-motor-outline motion-btn-lift h-11"
        >
          Buka Google Maps
        </TrackedMapsButton>
      </div>
    );
  }

  return (
    <div className="showroom-location-preview">
      <div className="showroom-location-preview-frame showroom-location-map-frame">
        <iframe
          title={`Peta ${dealer.brandLabel} — ${fullAddress}`}
          src={embedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className="showroom-location-iframe"
        />
      </div>
    </div>
  );
}

export function ShowroomLocation({
  whatsappUrl = getGeneralWhatsAppUrl(),
}: {
  whatsappUrl?: string;
}) {
  const fullAddress = getDealerFullAddress(dealer);
  const mapsUrl = getGoogleMapsSearchUrl(dealer);
  const embedUrl = getGoogleMapsEmbedUrl(dealer);

  return (
    <section
      id="lokasi"
      className="showroom-location-section relative scroll-mt-[4.5rem] lg:scroll-mt-20"
      aria-label="Lokasi showroom"
    >
      <div className="showroom-location-glow" aria-hidden="true" />

      <Container className="relative section-padding">
        <RevealOnScroll>
          <SectionHeading
            tone="dark"
            title="Kunjungi Showroom Kami"
            description={`${dealer.brandLabel} berlokasi strategis di Jalan Hayam Wuruk, depan BRI — mudah dijangkau untuk konsultasi pembelian motor dan layanan dealer resmi Honda.`}
            className="mb-8 md:mb-10"
          />
        </RevealOnScroll>

        <div className="showroom-location-layout">
          <RevealOnScroll delay={60} className="showroom-location-info">
            <div className="showroom-location-primary-card">
              <div className="showroom-location-primary-accent" aria-hidden="true" />

              <div className="showroom-location-primary-block">
                <div className="showroom-location-detail-icon showroom-location-detail-icon-lg">
                  <MapPinIcon className="size-5" />
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-honda-red">
                    Alamat Lengkap
                  </p>
                  <p className="mt-3 text-lg font-semibold tracking-tight text-white md:text-xl">
                    {dealer.name}
                  </p>
                  <address className="mt-3 not-italic text-base leading-relaxed text-white/70 md:text-[1.0625rem] md:leading-8">
                    {dealer.address}
                    <br />
                    {dealer.city}
                  </address>
                </div>
              </div>

              <div className="showroom-location-primary-divider" aria-hidden="true" />

              <div className="showroom-location-primary-block">
                <div className="showroom-location-detail-icon showroom-location-detail-icon-lg">
                  <ClockIcon className="size-5" />
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-honda-red">
                    Jam Operasional
                  </p>
                  <ul className="mt-3 space-y-2 text-sm text-white/65 md:text-[0.9375rem]">
                    <li>{dealer.hours.weekday}</li>
                    <li>{dealer.hours.saturday}</li>
                    <li>{dealer.hours.sunday}</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="showroom-location-actions">
              <WhatsAppButton
                href={whatsappUrl}
                label="Hubungi WhatsApp"
                size="lg"
                placement="showroom"
                className="motion-btn-lift hero-cta-whatsapp h-12 px-8"
              />
              {!dealer.showroomImage && (
                <TrackedMapsButton
                  href={mapsUrl}
                  placement="showroom_primary"
                  variant="outline"
                  size="lg"
                  className="premium-motor-outline motion-btn-lift h-12 px-6"
                >
                  Buka Google Maps
                </TrackedMapsButton>
              )}
            </div>
          </RevealOnScroll>

          <RevealOnScroll delay={100} className="showroom-location-aside">
            <LocationPreview
              mapsUrl={mapsUrl}
              embedUrl={embedUrl}
              fullAddress={fullAddress}
              showroomImage={dealer.showroomImage}
            />
          </RevealOnScroll>
        </div>
      </Container>
    </section>
  );
}
