import Link from "next/link";
import { SectionHeadingAction } from "@/components/ui/section-heading-action";
import type { WhatsAppPlacement } from "@/lib/analytics/events";
import { cn } from "@/lib/utils";

export function SectionHeading({
  title,
  description,
  action,
  tone = "default",
  className,
}: {
  title: string;
  description?: string;
  action?: {
    label: string;
    href: string;
    external?: boolean;
    whatsappPlacement?: WhatsAppPlacement;
  };
  tone?: "default" | "light" | "dark";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "section-heading mb-8 flex flex-col gap-4 md:mb-14",
        action && "md:flex-row md:items-end md:justify-between",
        tone === "dark" && "section-heading-dark",
        tone === "light" && "section-heading-light",
        className,
      )}
    >
      <div className="space-y-3 md:space-y-4">
        <span className="section-heading-accent" aria-hidden="true" />
        <h2 className="section-heading-title text-3xl font-semibold tracking-tight md:text-4xl md:leading-[1.08] lg:text-[2.75rem]">
          {title}
        </h2>
        {description && (
          <p className="section-heading-desc max-w-2xl text-base leading-relaxed md:text-lg md:leading-8">
            {description}
          </p>
        )}
      </div>
      {action &&
        (action.external ? (
          <SectionHeadingAction
            href={action.href}
            label={action.label}
            whatsappPlacement={action.whatsappPlacement}
          />
        ) : (
          <Link
            href={action.href}
            className="section-heading-action motion-link-underline shrink-0 text-sm font-semibold uppercase tracking-wider"
          >
            {action.label}
          </Link>
        ))}
    </div>
  );
}
