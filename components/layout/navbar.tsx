"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";
import {
  getSectionIdFromHref,
  NAV_SECTION_IDS,
  NAVBAR_OFFSET,
  scrollToSection,
  type NavSectionId,
} from "@/lib/scroll";
import { cn } from "@/lib/utils";
import { trackWhatsAppClick } from "@/lib/analytics/track";
import type { NavLink } from "@/types";

function MenuIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true">
      <path d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  );
}

function CloseIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true">
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}

function NavAnchor({
  href,
  label,
  isActive,
  onNavigate,
  darkNav,
  className,
}: {
  href: string;
  label: string;
  isActive: boolean;
  onNavigate: (href: string) => void;
  darkNav?: boolean;
  className?: string;
}) {
  return (
    <a
      href={href}
      onClick={(e) => {
        e.preventDefault();
        onNavigate(href);
      }}
      aria-current={isActive ? "true" : undefined}
      className={cn(
        "motion-nav-link nav-link-item font-medium transition-colors",
        isActive
          ? "text-honda-red"
          : darkNav
            ? "text-white/80 hover:text-white"
            : "text-foreground/80 hover:text-honda-red",
        className,
      )}
    >
      {label}
    </a>
  );
}

export function Navbar({
  brandLabel,
  trustLabel,
  logoSrc,
  phone,
  navLinks,
  whatsappUrl,
}: {
  brandLabel: string;
  trustLabel: string;
  logoSrc: string;
  phone?: string;
  navLinks: NavLink[];
  whatsappUrl: string;
}) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(() => {
    if (typeof window === "undefined") return null;
    const hash = window.location.hash.slice(1);
    return NAV_SECTION_IDS.includes(hash as NavSectionId) ? hash : null;
  });
  const ratiosRef = useRef<Record<string, number>>({});

  const handleNavigate = useCallback((href: string) => {
    const id = getSectionIdFromHref(href);
    if (id) {
      scrollToSection(id);
      setActiveSection(id);
    }
    setOpen(false);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (NAV_SECTION_IDS.includes(hash as NavSectionId)) {
      requestAnimationFrame(() => scrollToSection(hash));
    }
  }, []);

  useEffect(() => {
    const sections = NAV_SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null,
    );

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          ratiosRef.current[entry.target.id] = entry.intersectionRatio;
        });

        let bestId = "";
        let bestRatio = 0;

        NAV_SECTION_IDS.forEach((id) => {
          const ratio = ratiosRef.current[id] ?? 0;
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        });

        if (bestId && bestRatio > 0) {
          setActiveSection(bestId);
        }
      },
      {
        rootMargin: `-${NAVBAR_OFFSET}px 0px -50% 0px`,
        threshold: [0, 0.15, 0.35, 0.55, 0.75, 1],
      },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const isLinkActive = (href: string) => {
    const id = getSectionIdFromHref(href);
    return id !== null && id === activeSection;
  };

  const darkNav = !scrolled;

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-[background-color,box-shadow,backdrop-filter,border-color] duration-500 ease-out",
        scrolled
          ? "nav-glass border-border/60"
          : "nav-glass-dark border-white/5",
      )}
    >
      <Container>
        <div className="hidden h-[4.25rem] items-center lg:grid lg:grid-cols-[1fr_auto_1fr] lg:gap-10 xl:gap-12">
          <Link href="/" className="nav-brand-lockup flex items-center transition-opacity hover:opacity-90">
            <Image
              src={logoSrc}
              alt={brandLabel}
              width={44}
              height={44}
              className={cn("size-10 rounded-md object-cover ring-1", darkNav ? "ring-white/12" : "ring-black/8")}
            />
            <div className="leading-snug">
              <p className={cn("nav-brand-name text-sm font-semibold", darkNav ? "text-white" : "text-foreground")}>
                {brandLabel}
              </p>
              <p className="nav-brand-tag text-[11px] font-medium uppercase text-honda-red">{trustLabel}</p>
            </div>
          </Link>

          <nav className="flex items-center gap-9 xl:gap-11" aria-label="Navigasi utama">
            {navLinks.map((link) => (
              <NavAnchor
                key={link.href}
                href={link.href}
                label={link.label}
                isActive={isLinkActive(link.href)}
                onNavigate={handleNavigate}
                darkNav={darkNav}
              />
            ))}
          </nav>

          <div className="flex items-center justify-end gap-5">
            {phone && (
              <a
                href={`tel:${phone}`}
                className={cn(
                  "motion-nav-link nav-phone text-sm font-medium",
                  darkNav ? "text-white/70 hover:text-white" : "text-foreground/75 hover:text-honda-red",
                )}
              >
                {phone}
              </a>
            )}
            {phone && (
              <span
                className={cn("nav-actions-divider hidden sm:block", !darkNav && "nav-actions-divider-light")}
                aria-hidden="true"
              />
            )}
            <WhatsAppButton
              href={whatsappUrl}
              label="Hubungi Sales WhatsApp"
              size="sm"
              placement="navbar_desktop"
              className="motion-nav-cta shrink-0"
            />
          </div>
        </div>

        <div className="flex h-[3.75rem] items-center justify-between lg:hidden">
          <Link href="/" className="nav-brand-lockup flex items-center">
            <Image src={logoSrc} alt={brandLabel} width={36} height={36} className={cn("size-9 rounded-md object-cover ring-1", darkNav ? "ring-white/12" : "ring-black/8")} />
            <span className={cn("nav-brand-name text-sm font-semibold", darkNav ? "text-white" : "text-foreground")}>
              {brandLabel}
            </span>
          </Link>
          <div className="flex items-center gap-2">
            <WhatsAppButton
              href={whatsappUrl}
              label="Hubungi Sales WhatsApp"
              size="sm"
              iconOnly
              placement="navbar_mobile_icon"
              className="motion-nav-cta"
            />
            <button
              type="button"
              className={cn(
                "inline-flex size-11 min-h-11 min-w-11 items-center justify-center rounded-lg border transition-colors",
                darkNav
                  ? "border-white/15 bg-white/5 text-white hover:bg-white/10"
                  : "border-border/80 bg-background hover:bg-muted",
              )}
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-label={open ? "Tutup menu" : "Buka menu"}
            >
              {open ? <CloseIcon className="size-5" /> : <MenuIcon className="size-5" />}
            </button>
          </div>
        </div>

        <div className={cn("border-t pb-5 lg:hidden", darkNav ? "border-white/8" : "border-border", open ? "block" : "hidden")}>
          <nav className="flex flex-col gap-0.5 pt-4">
            {navLinks.map((link) => (
              <NavAnchor
                key={link.href}
                href={link.href}
                label={link.label}
                isActive={isLinkActive(link.href)}
                onNavigate={handleNavigate}
                darkNav={darkNav}
                className="px-2 py-2.5"
              />
            ))}
            {phone && (
              <a
                href={`tel:${phone}`}
                className={cn(
                  "motion-nav-link px-2 py-2.5 text-sm font-medium",
                  darkNav ? "text-white/85 hover:text-white" : "text-foreground hover:text-honda-red",
                )}
              >
                {phone}
              </a>
            )}
            <Button
              href={whatsappUrl}
              external
              variant="whatsapp"
              fullWidth
              className="motion-nav-cta mt-2"
              onClick={() => trackWhatsAppClick("navbar_mobile_menu")}
            >
              Hubungi Sales WhatsApp
            </Button>
          </nav>
        </div>
      </Container>
    </header>
  );
}
