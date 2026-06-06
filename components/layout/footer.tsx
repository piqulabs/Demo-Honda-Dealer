import { Container } from "@/components/ui/container";
import { Separator } from "@/components/ui/separator";
import { WhatsAppIcon } from "@/components/ui/whatsapp-button";
import { NAV_LINKS } from "@/lib/constants";
import { buildWhatsAppUrl, generalInquiryMessage } from "@/lib/whatsapp";
import type { Dealer, NavLink } from "@/types";

export function Footer({
  dealer,
  navLinks = NAV_LINKS,
}: {
  dealer: Dealer;
  navLinks?: NavLink[];
}) {
  const whatsappUrl = buildWhatsAppUrl(dealer.whatsapp, generalInquiryMessage());

  return (
    <footer id="kontak" className="scroll-mt-[4.5rem] border-t border-border bg-foreground text-background lg:scroll-mt-20">
      <Container className="py-10 md:py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div className="space-y-3">
            <h3 className="font-bold">{dealer.name}</h3>
            <p className="text-sm text-background/70">{dealer.tagline}</p>
            <address className="not-italic text-sm text-background/70">
              {dealer.address}
              <br />
              {dealer.city}
            </address>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-semibold">Jam Operasional</h4>
            <ul className="space-y-1 text-sm text-background/70">
              <li>{dealer.hours.weekday}</li>
              <li>{dealer.hours.saturday}</li>
              <li>{dealer.hours.sunday}</li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-semibold">Kontak</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="motion-link-underline inline-flex items-center gap-2 text-background/80 hover:text-white"
                >
                  <WhatsAppIcon className="size-4" />
                  WhatsApp Sales
                </a>
              </li>
              <li>
                <a
                  href={`tel:${dealer.phone}`}
                  className="motion-link-underline text-background/70 hover:text-white"
                >
                  {dealer.phone}
                </a>
              </li>
            </ul>
            <nav className="flex flex-wrap gap-4 pt-1" aria-label="Footer navigation">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="motion-link-underline text-sm text-background/60 hover:text-white"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
        </div>

        <Separator className="my-8 bg-background/15" />

        <p className="text-center text-xs text-background/50">
          © {new Date().getFullYear()} {dealer.name}
        </p>
      </Container>
    </footer>
  );
}
