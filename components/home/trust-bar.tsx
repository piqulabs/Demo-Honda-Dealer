"use client";

import { Container } from "@/components/ui/container";
import { RevealOnScroll } from "@/components/ui/reveal-on-scroll";
import { SectionHeading } from "@/components/ui/section-heading";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";
import { TRUST_ITEMS } from "@/lib/constants";

const TRUST_ICONS = [
  (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" {...props}>
      <path d="M12 2 3 7v5c0 5 3.8 9.7 9 11 5.2-1.3 9-6 9-11V7l-9-5Z" />
      <path d="m9 12 2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" {...props}>
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76Z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" {...props}>
      <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4" strokeLinecap="round" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ),
  (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" {...props}>
      <rect x="2" y="5" width="20" height="14" rx="2" />
      <path d="M2 10h20" strokeLinecap="round" />
    </svg>
  ),
  (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" {...props}>
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M8 10h.01M12 10h.01M16 10h.01" strokeLinecap="round" />
    </svg>
  ),
];

export function TrustBar({ whatsappUrl }: { whatsappUrl: string }) {
  return (
    <section className="benefits-section relative" aria-label="Keunggulan dealer">
      <div className="benefits-section-glow" aria-hidden="true" />
      <Container className="relative section-padding">
        <RevealOnScroll>
          <SectionHeading
            tone="dark"
            title="Mengapa Memilih Dealer Kami"
            description="Pengalaman pembelian motor Honda yang transparan, terpercaya, dan didukung layanan resmi."
            className="mb-8 md:mb-10"
          />
        </RevealOnScroll>

        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-5 lg:grid-cols-5">
          {TRUST_ITEMS.map((item, index) => {
            const Icon = TRUST_ICONS[index] ?? TRUST_ICONS[0];
            return (
              <li key={item}>
                <RevealOnScroll delay={index * 60}>
                  <div className="benefit-glass-card group flex h-full min-h-[7rem] flex-col gap-3 p-5 md:min-h-[8rem] md:gap-4 md:p-6">
                    <div className="benefit-glass-icon">
                      <Icon className="size-5" aria-hidden="true" />
                    </div>
                    <span className="text-sm font-semibold leading-snug text-white/92 md:text-[0.9375rem]">
                      {item}
                    </span>
                  </div>
                </RevealOnScroll>
              </li>
            );
          })}
        </ul>

        <RevealOnScroll delay={280}>
          <div className="trust-bar-cta">
            <p className="trust-bar-cta-text">
              Butuh bantuan memilih motor atau simulasi cicilan?
            </p>
            <WhatsAppButton
              href={whatsappUrl}
              label="Chat Sales Sekarang"
              size="md"
              placement="trust_bar"
              className="motion-btn-lift hero-cta-whatsapp shrink-0"
            />
          </div>
        </RevealOnScroll>
      </Container>
    </section>
  );
}
