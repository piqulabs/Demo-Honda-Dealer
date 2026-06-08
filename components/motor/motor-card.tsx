"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MotorShowcaseImage } from "@/components/motor/motor-showcase-image";
import { PriceTag } from "@/components/ui/price-tag";
import { WhatsAppIcon } from "@/components/ui/whatsapp-button";
import { CATEGORY_LABELS } from "@/lib/constants";
import { trackCtaClick, trackWhatsAppClick } from "@/lib/analytics/track";
import { STOCK_LABELS } from "@/lib/motor-display";
import type { Motorcycle } from "@/types";

function MotorCardActions({
  onOpen,
  whatsappUrl,
  layout,
  motorcycle,
}: {
  onOpen?: () => void;
  whatsappUrl: string;
  layout?: "grid" | "featured";
  motorcycle: Motorcycle;
}) {
  const isFeatured = layout === "featured";

  return (
    <div
      className={
        isFeatured
          ? "mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center"
          : "mt-auto flex flex-col gap-2.5 pt-6"
      }
    >
      {onOpen && (
        <Button
          type="button"
          variant="outline"
          fullWidth={!isFeatured}
          size="md"
          className={
            isFeatured
              ? "premium-motor-outline h-11 min-w-[180px] sm:w-auto"
              : "premium-motor-outline h-10"
          }
          onClick={() => {
            onOpen?.();
            trackCtaClick("motor_detail", "Lihat Detail");
          }}
        >
          Lihat Detail
        </Button>
      )}
      <Button
        href={whatsappUrl}
        external
        variant="whatsapp"
        fullWidth={!isFeatured}
        size="md"
        className={
          isFeatured
            ? "motion-motor-cta h-11 min-w-[180px] sm:w-auto"
            : "motion-motor-cta h-10"
        }
        onClick={() =>
          trackWhatsAppClick("motor_card", {
            motorId: motorcycle.id,
            motorName: motorcycle.name,
          })
        }
      >
        <WhatsAppIcon className="size-4" />
        Tanya Sales
      </Button>
    </div>
  );
}

function MotorFeaturedCard({
  motorcycle,
  whatsappUrl,
  onOpen,
}: {
  motorcycle: Motorcycle;
  whatsappUrl: string;
  onOpen?: () => void;
}) {
  const stock = STOCK_LABELS[motorcycle.stockStatus];

  return (
    <article className="premium-motor-featured group mx-auto w-full max-w-2xl overflow-hidden rounded-2xl">
      <div className="premium-motor-image relative aspect-[4/3] overflow-hidden">
        <MotorShowcaseImage
          src={motorcycle.image}
          alt={motorcycle.name}
          priority
          sizes="(max-width: 768px) 90vw, 672px"
          variant="featured"
        />
        <div className="absolute left-5 top-5 z-10">
          <Badge variant={stock.variant}>{stock.label}</Badge>
        </div>
      </div>

      <div className="premium-motor-body px-8 py-10 text-center sm:px-10 sm:py-12">
        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-honda-red">
          {CATEGORY_LABELS[motorcycle.category]}
        </p>
        <h3 className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
          {motorcycle.name}
        </h3>
        {motorcycle.tagline && (
          <p className="mt-2 text-base text-white/55 md:text-lg">{motorcycle.tagline}</p>
        )}

        <div className="mx-auto max-w-md">
          <PriceTag
            variant="premium"
            priceOTR={motorcycle.priceOTR}
            startingDP={motorcycle.startingDP}
            monthlyInstallment={motorcycle.monthlyInstallment}
          />
        </div>

        <MotorCardActions
          onOpen={onOpen}
          whatsappUrl={whatsappUrl}
          layout="featured"
          motorcycle={motorcycle}
        />
      </div>
    </article>
  );
}

export function MotorCard({
  motorcycle,
  whatsappUrl,
  onOpen,
  variant = "grid",
}: {
  motorcycle: Motorcycle;
  whatsappUrl: string;
  onOpen?: () => void;
  variant?: "grid" | "featured";
}) {
  if (variant === "featured") {
    return (
      <MotorFeaturedCard
        motorcycle={motorcycle}
        whatsappUrl={whatsappUrl}
        onOpen={onOpen}
      />
    );
  }

  const stock = STOCK_LABELS[motorcycle.stockStatus];

  return (
    <article className="premium-motor-card group flex h-full w-full flex-col overflow-hidden rounded-2xl">
      <div className="premium-motor-image relative aspect-[4/5] overflow-hidden">
        <MotorShowcaseImage
          src={motorcycle.image}
          alt={motorcycle.name}
          sizes="(max-width: 768px) 80vw, 25vw"
          variant="grid"
        />
        <div className="absolute left-4 top-4 z-10">
          <Badge variant={stock.variant}>{stock.label}</Badge>
        </div>
      </div>

      <div className="premium-motor-body flex flex-1 flex-col px-5 py-6 md:px-6 md:py-7">
        <h3 className="text-lg font-semibold leading-snug tracking-tight text-white md:text-xl">
          {motorcycle.name}
        </h3>
        {motorcycle.tagline && (
          <p className="mt-2 text-sm leading-relaxed text-white/50">{motorcycle.tagline}</p>
        )}
        <p className="mt-3 text-[10px] font-bold uppercase tracking-[0.14em] text-honda-red">
          {CATEGORY_LABELS[motorcycle.category]}
        </p>

        <PriceTag
          variant="premium"
          priceOTR={motorcycle.priceOTR}
          startingDP={motorcycle.startingDP}
          monthlyInstallment={motorcycle.monthlyInstallment}
        />

        <MotorCardActions
          onOpen={onOpen}
          whatsappUrl={whatsappUrl}
          layout="grid"
          motorcycle={motorcycle}
        />
      </div>
    </article>
  );
}
