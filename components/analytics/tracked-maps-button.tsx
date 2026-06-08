"use client";

import { Button } from "@/components/ui/button";
import type { MapsPlacement } from "@/lib/analytics/events";
import { trackMapsClick } from "@/lib/analytics/track";

export function TrackedMapsButton({
  href,
  placement,
  children,
  className,
  variant = "outline",
  size = "md",
  fullWidth,
}: {
  href: string;
  placement: MapsPlacement;
  children: React.ReactNode;
  className?: string;
  variant?: "outline" | "primary" | "secondary" | "whatsapp" | "ghost";
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
}) {
  return (
    <Button
      href={href}
      external
      variant={variant}
      size={size}
      fullWidth={fullWidth}
      className={className}
      onClick={() => trackMapsClick(placement)}
    >
      {children}
    </Button>
  );
}
