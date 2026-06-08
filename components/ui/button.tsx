"use client";

import Link from "next/link";
import { getSectionIdFromHref, scrollToSection } from "@/lib/scroll";
import { cn } from "@/lib/utils";

const variants = {
  primary:
    "bg-honda-red text-white hover:bg-honda-red-dark focus-visible:ring-honda-red",
  secondary:
    "bg-foreground text-background hover:bg-foreground/90 focus-visible:ring-foreground",
  outline:
    "border border-border bg-background text-foreground hover:bg-muted focus-visible:ring-foreground",
  whatsapp:
    "bg-whatsapp text-white hover:bg-whatsapp-dark focus-visible:ring-whatsapp",
  ghost: "text-foreground hover:bg-muted focus-visible:ring-foreground",
} as const;

const sizes = {
  sm: "h-9 px-4 text-sm",
  md: "h-10 px-5 text-sm",
  lg: "h-11 px-6 text-sm",
} as const;

type ButtonProps = {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  href?: string;
  external?: boolean;
  fullWidth?: boolean;
  className?: string;
  children: React.ReactNode;
} & React.ButtonHTMLAttributes<HTMLButtonElement> &
  React.AnchorHTMLAttributes<HTMLAnchorElement>;

export function Button({
  variant = "primary",
  size = "md",
  href,
  external,
  fullWidth,
  className,
  children,
  onClick,
  ...props
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
    variants[variant],
    sizes[size],
    fullWidth && "w-full",
    className,
  );

  if (href) {
    const sectionId = getSectionIdFromHref(href);

    if (sectionId) {
      return (
        <a
          href={href}
          className={classes}
          onClick={(event) => {
            event.preventDefault();
            scrollToSection(sectionId);
            onClick?.(event);
          }}
        >
          {children}
        </a>
      );
    }

    if (external) {
      return (
        <a
          href={href}
          className={classes}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onClick}
        >
          {children}
        </a>
      );
    }

    return (
      <Link href={href} className={classes} onClick={onClick}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} onClick={onClick} {...props}>
      {children}
    </button>
  );
}
