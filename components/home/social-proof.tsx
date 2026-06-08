"use client";

import { AnimatedCounter } from "@/components/ui/animated-counter";
import { Container } from "@/components/ui/container";
import { RevealOnScroll } from "@/components/ui/reveal-on-scroll";
import { SectionHeading } from "@/components/ui/section-heading";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";
import { dealer } from "@/data/dealer";

const DEALER_SINCE = 1995;
const YEARS_EXPERIENCE = new Date().getFullYear() - DEALER_SINCE;

const SUPPORTING_METRICS = [
  {
    id: "experience",
    value: YEARS_EXPERIENCE,
    suffix: "+",
    label: "Tahun Pengalaman",
    context: `Melayani pelanggan sejak ${DEALER_SINCE}`,
    numeric: true,
  },
  {
    id: "official",
    label: "Dealer Resmi Honda",
    context: dealer.name,
    numeric: false,
  },
  {
    id: "customers",
    label: "Ribuan Pelanggan",
    context: `Di ${dealer.city} & sekitarnya`,
    numeric: false,
  },
] as const;

export function SocialProof({ whatsappUrl }: { whatsappUrl: string }) {
  return (
    <section className="social-proof-section relative" aria-label="Social proof">
      <div className="social-proof-glow" aria-hidden="true" />
      <Container className="relative section-padding">
        <RevealOnScroll>
          <SectionHeading
            tone="dark"
            title="Dipercaya Ribuan Pelanggan"
            description="Rekam jejak dealer resmi Honda — bukti pengalaman, volume penjualan, dan kepercayaan pelanggan di Jambi."
            className="mb-8 md:mb-10"
          />
        </RevealOnScroll>

        <div className="social-proof-layout">
          <RevealOnScroll delay={40}>
            <article className="social-proof-stat social-proof-hero">
              <p className="social-proof-hero-value">
                <AnimatedCounter value={1000} suffix="+" />
              </p>
              <p className="social-proof-hero-label">Unit Terjual</p>
              <p className="social-proof-hero-context">
                Volume penjualan motor Honda melalui {dealer.brandLabel}
              </p>
            </article>
          </RevealOnScroll>

          <ul className="social-proof-metrics" aria-label="Indikator kepercayaan">
            {SUPPORTING_METRICS.map((metric, index) => (
              <li key={metric.id}>
                <RevealOnScroll delay={80 + index * 60}>
                  <article className="social-proof-stat social-proof-metric">
                    {metric.numeric && "value" in metric ? (
                      <>
                        <p className="social-proof-metric-value">
                          <AnimatedCounter
                            value={metric.value}
                            suffix={metric.suffix}
                          />
                        </p>
                        <p className="social-proof-metric-label">{metric.label}</p>
                        <p className="social-proof-metric-context">{metric.context}</p>
                      </>
                    ) : (
                      <>
                        <p className="social-proof-metric-label social-proof-metric-label-emphasis">
                          {metric.label}
                        </p>
                        <p className="social-proof-metric-context">{metric.context}</p>
                      </>
                    )}
                  </article>
                </RevealOnScroll>
              </li>
            ))}
          </ul>
        </div>

        <RevealOnScroll delay={200}>
          <div className="social-proof-footer">
            <p className="social-proof-credentials">
              <span>{dealer.trustLabel}</span>
              <span className="social-proof-credentials-sep" aria-hidden="true">
                ·
              </span>
              <span>{dealer.name}</span>
              <span className="social-proof-credentials-sep" aria-hidden="true">
                ·
              </span>
              <span>Sparepart &amp; bengkel resmi Honda</span>
            </p>
            <WhatsAppButton
              href={whatsappUrl}
              label="Konsultasi Pembelian via WhatsApp"
              size="lg"
              placement="social_proof"
              className="motion-btn-lift hero-cta-whatsapp social-proof-cta-btn"
            />
          </div>
        </RevealOnScroll>
      </Container>
    </section>
  );
}
