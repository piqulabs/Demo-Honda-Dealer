"use client";

import type { WhatsAppPlacement } from "@/lib/analytics/events";
import { trackWhatsAppClick } from "@/lib/analytics/track";

export function SectionHeadingAction({
  href,
  label,
  whatsappPlacement,
}: {
  href: string;
  label: string;
  whatsappPlacement?: WhatsAppPlacement;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="section-heading-action motion-link-underline shrink-0 text-sm font-semibold uppercase tracking-wider"
      onClick={() => {
        if (whatsappPlacement) {
          trackWhatsAppClick(whatsappPlacement);
        }
      }}
    >
      {label}
    </a>
  );
}
