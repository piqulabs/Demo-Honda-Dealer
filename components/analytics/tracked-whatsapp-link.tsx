"use client";

import type { WhatsAppPlacement } from "@/lib/analytics/events";
import { trackWhatsAppClick } from "@/lib/analytics/track";

export function TrackedWhatsAppLink({
  href,
  placement,
  children,
  className,
}: {
  href: string;
  placement: WhatsAppPlacement;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onClick={() => trackWhatsAppClick(placement)}
    >
      {children}
    </a>
  );
}
