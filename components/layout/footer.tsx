import { Container } from "@/components/ui/container";
import { TrackedWhatsAppLink } from "@/components/analytics/tracked-whatsapp-link";
import { FooterSectionLink } from "@/components/layout/footer-section-link";
import { WhatsAppIcon } from "@/components/ui/whatsapp-button";
import { dealer, getInstagramUrl } from "@/data/dealer";
import { getGeneralWhatsAppUrl } from "@/lib/dealer-contact";
import type { Dealer } from "@/types";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className={className} aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

function MapPinIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className={className} aria-hidden="true">
      <path d="M12 21s7-4.5 7-11a7 7 0 1 0-14 0c0 6.5 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

export function Footer({ dealer: dealerInfo = dealer }: { dealer?: Dealer }) {
  const whatsappUrl = getGeneralWhatsAppUrl();
  const instagramUrl = getInstagramUrl(dealerInfo.instagram);
  const instagramHandle = `@${dealerInfo.instagram.replace(/^@/, "")}`;

  return (
    <footer id="kontak" className="footer-premium scroll-mt-[4.5rem] lg:scroll-mt-20">
      <Container className="footer-premium-inner">
        <div className="footer-premium-brand">
          <p className="footer-premium-trust">{dealerInfo.trustLabel}</p>
          <p className="footer-premium-name">{dealerInfo.brandLabel}</p>
          <p className="footer-premium-legal">{dealerInfo.name}</p>
        </div>

        <div className="footer-premium-grid">
          <section className="footer-premium-block footer-premium-contact" aria-labelledby="footer-contact-heading">
            <h4 id="footer-contact-heading" className="footer-premium-heading">
              Kontak
            </h4>
            <ul className="footer-premium-list">
              <li>
                <TrackedWhatsAppLink
                  href={whatsappUrl}
                  placement="footer"
                  className="footer-premium-link footer-premium-link-primary motion-link-underline inline-flex items-center gap-2"
                >
                  <WhatsAppIcon className="size-4 shrink-0" />
                  WhatsApp Sales
                </TrackedWhatsAppLink>
              </li>
              {dealerInfo.phone && (
                <li>
                  <a
                    href={`tel:${dealerInfo.phone}`}
                    className="footer-premium-link motion-link-underline"
                  >
                    {dealerInfo.phone}
                  </a>
                </li>
              )}
              <li>
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-premium-link motion-link-underline inline-flex items-center gap-2"
                >
                  <InstagramIcon className="size-4 shrink-0" />
                  {instagramHandle}
                </a>
              </li>
            </ul>
          </section>

          <section className="footer-premium-block footer-premium-address" aria-labelledby="footer-address-heading">
            <h4 id="footer-address-heading" className="footer-premium-heading">
              Alamat
            </h4>
            <address className="footer-premium-address-text not-italic">
              {dealerInfo.address}
              <br />
              {dealerInfo.city}
            </address>
            <FooterSectionLink
              href="#lokasi"
              className="footer-premium-link footer-premium-link-inline motion-link-underline mt-2 inline-flex items-center gap-1.5"
            >
              <MapPinIcon className="size-3.5 shrink-0 text-honda-red" />
              Lihat peta showroom
            </FooterSectionLink>
          </section>

          <section className="footer-premium-block footer-premium-hours" aria-labelledby="footer-hours-heading">
            <h4 id="footer-hours-heading" className="footer-premium-heading">
              Jam Operasional
            </h4>
            <ul className="footer-premium-hours-list">
              <li>{dealerInfo.hours.weekday}</li>
              <li>{dealerInfo.hours.saturday}</li>
              <li>{dealerInfo.hours.sunday}</li>
            </ul>
          </section>
        </div>

        <p className="footer-premium-copyright">
          © {new Date().getFullYear()} {dealerInfo.brandLabel}
          <span className="footer-premium-copyright-sep" aria-hidden="true"> · </span>
          <span className="footer-premium-copyright-legal">{dealerInfo.name}</span>
        </p>
      </Container>
    </footer>
  );
}
