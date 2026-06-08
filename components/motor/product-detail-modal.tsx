"use client";

import Image from "next/image";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/ui/whatsapp-button";
import { CATEGORY_LABELS } from "@/lib/constants";
import { formatCompactIDR, formatPriceIDR } from "@/lib/format";
import { STOCK_LABELS } from "@/lib/motor-display";
import { resolveMotorImageSrc } from "@/lib/motor-image";
import { trackMotorDetailView, trackWhatsAppClick } from "@/lib/analytics/track";
import { cn } from "@/lib/utils";
import type { Motorcycle } from "@/types";

const MODAL_CLOSE_MS = 250;

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M16.704 5.29a1 1 0 0 1 .006 1.414l-7.25 7.333a1 1 0 0 1-1.435.02L3.29 10.02a1 1 0 1 1 1.414-1.414l3.012 3.012 6.543-6.61a1 1 0 0 1 1.445-.018Z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function CloseIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className={className}
      aria-hidden="true"
    >
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}

export function ProductDetailModal({
  motorcycle,
  whatsappUrl,
  open,
  onClose,
}: {
  motorcycle: Motorcycle | null;
  whatsappUrl: string;
  open: boolean;
  onClose: () => void;
}) {
  const titleId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const [displayMotorcycle, setDisplayMotorcycle] = useState<Motorcycle | null>(
    null,
  );
  const [isClosing, setIsClosing] = useState(false);

  const isMounted = displayMotorcycle !== null && (open || isClosing);

  const finishClose = useCallback(() => {
    setIsClosing(false);
    setDisplayMotorcycle(null);
    onClose();
    returnFocusRef.current?.focus();
  }, [onClose]);

  const beginClose = useCallback(() => {
    if (isClosing) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReduced) {
      finishClose();
      return;
    }

    setIsClosing(true);
  }, [isClosing, finishClose]);

  useEffect(() => {
    if (open && motorcycle) {
      trackMotorDetailView({
        id: motorcycle.id,
        name: motorcycle.name,
        category: motorcycle.category,
      });
    }
  }, [open, motorcycle]);

  /* Keep motorcycle data mounted while exit animation runs */
  useEffect(() => {
    if (open && motorcycle) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- sync open props into local state for exit animation
      setDisplayMotorcycle(motorcycle);
      setIsClosing(false);
    }
  }, [open, motorcycle]);

  useEffect(() => {
    if (!isClosing) return;

    const timer = window.setTimeout(finishClose, MODAL_CLOSE_MS);
    return () => window.clearTimeout(timer);
  }, [isClosing, finishClose]);

  useEffect(() => {
    if (!isMounted) return;

    returnFocusRef.current = document.activeElement as HTMLElement | null;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const timer = window.setTimeout(() => closeButtonRef.current?.focus(), 0);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        beginClose();
        return;
      }

      if (isClosing || event.key !== "Tab" || !dialogRef.current) return;

      const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
      );
      const elements = Array.from(focusable).filter(
        (el) => !el.hasAttribute("disabled"),
      );

      if (elements.length === 0) return;

      const first = elements[0];
      const last = elements[elements.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = originalOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isMounted, isClosing, beginClose]);

  if (!isMounted || !displayMotorcycle) return null;

  const stock = STOCK_LABELS[displayMotorcycle.stockStatus];

  return createPortal(
    <div
      className={cn(
        "fixed inset-0 z-[100] flex items-end justify-center p-0 sm:items-center sm:p-4",
        isClosing && "pointer-events-none",
      )}
    >
      <button
        type="button"
        className={cn(
          "absolute inset-0 bg-foreground/60",
          isClosing ? "motion-modal-backdrop-out" : "motion-modal-backdrop-in",
        )}
        aria-label="Tutup detail motor"
        onClick={beginClose}
        tabIndex={isClosing ? -1 : 0}
      />

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-hidden={isClosing}
        inert={isClosing ? true : undefined}
        className={cn(
          "relative z-10 flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-t-2xl border border-border/80 bg-background shadow-2xl sm:max-h-[90vh] sm:rounded-2xl",
          isClosing ? "motion-modal-panel-out" : "motion-modal-panel-in",
        )}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={beginClose}
          aria-label="Tutup"
          disabled={isClosing}
          className="absolute right-3 top-3 z-20 inline-flex size-9 items-center justify-center rounded-full border border-border bg-background/95 text-foreground shadow-sm transition-colors hover:bg-muted disabled:opacity-60"
        >
          <CloseIcon className="size-4" />
        </button>

        <div className="grid overflow-y-auto lg:grid-cols-2">
          <div className="relative aspect-[4/3] shrink-0 bg-muted lg:aspect-auto lg:min-h-[28rem]">
            <Image
              src={resolveMotorImageSrc(displayMotorcycle.image)}
              alt={displayMotorcycle.name}
              fill
              className="object-contain p-6 lg:p-10"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
          </div>

          <div className="flex flex-col gap-6 p-6 pt-10 lg:p-8 lg:pt-8">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="default">
                  {CATEGORY_LABELS[displayMotorcycle.category]}
                </Badge>
                <Badge variant={stock.variant}>{stock.label}</Badge>
              </div>
              <div>
                <h2 id={titleId} className="text-2xl font-bold tracking-tight text-foreground">
                  {displayMotorcycle.name}
                </h2>
                <p className="mt-1 text-sm font-medium text-honda-red">
                  {displayMotorcycle.tagline}
                </p>
              </div>
            </div>

            <div className="space-y-3 rounded-lg border border-border bg-muted/40 p-4">
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                  Harga OTR
                </p>
                <p className="text-2xl font-bold text-foreground">
                  {formatPriceIDR(displayMotorcycle.priceOTR)}
                </p>
              </div>
              <div className="grid gap-2 sm:grid-cols-2">
                <div>
                  <p className="text-xs text-muted-foreground">DP mulai dari</p>
                  <p className="font-semibold text-foreground">
                    {formatCompactIDR(displayMotorcycle.startingDP)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Cicilan mulai dari</p>
                  <p className="font-semibold text-foreground">
                    {formatCompactIDR(displayMotorcycle.monthlyInstallment)}/bulan
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-foreground">Deskripsi</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {displayMotorcycle.description}
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-foreground">Fitur Unggulan</h3>
              <ul className="grid gap-2 sm:grid-cols-2">
                {displayMotorcycle.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2 text-sm text-foreground"
                  >
                    <CheckIcon className="mt-0.5 size-4 shrink-0 text-honda-red" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-auto flex flex-col gap-3 border-t border-border pt-4 sm:flex-row">
              <Button
                href={whatsappUrl}
                external
                variant="whatsapp"
                size="lg"
                fullWidth
                className={cn("sm:flex-1")}
                onClick={() => {
                  if (!displayMotorcycle) return;
                  trackWhatsAppClick("motor_modal", {
                    motorId: displayMotorcycle.id,
                    motorName: displayMotorcycle.name,
                  });
                }}
              >
                <WhatsAppIcon className="size-4" />
                Hubungi Sales via WhatsApp
              </Button>
              <Button
                type="button"
                variant="outline"
                size="lg"
                fullWidth
                className="sm:flex-1"
                disabled={isClosing}
                onClick={beginClose}
              >
                Tutup
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
