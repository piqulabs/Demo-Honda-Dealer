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
  className,
}: {
  href: string;
  label: string;
  isActive: boolean;
  onNavigate: (href: string) => void;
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
        "motion-nav-link text-sm font-medium transition-colors",
        isActive ? "text-honda-red" : "text-foreground hover:text-honda-red",
        className,
      )}
    >
      {label}
    </a>
  );
}

export function Navbar({
  dealerName,
  logoSrc,
  phone,
  navLinks,
  whatsappUrl,
}: {
  dealerName: string;
  logoSrc: string;
  phone: string;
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

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b border-border transition-[background-color,box-shadow,backdrop-filter] duration-500 ease-out",
        scrolled ? "bg-background/90 shadow-sm backdrop-blur-md" : "bg-background",
      )}
    >
      <Container>
        <div className="hidden h-16 items-center lg:grid lg:grid-cols-[1fr_auto_1fr] lg:gap-8">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src={logoSrc}
              alt={dealerName}
              width={44}
              height={44}
              className="size-11 rounded object-cover"
            />
            <div className="leading-tight">
              <p className="text-sm font-bold text-foreground">{dealerName}</p>
              <p className="text-xs text-honda-red">Dealer Resmi Honda</p>
            </div>
          </Link>

          <nav className="flex items-center gap-8" aria-label="Navigasi utama">
            {navLinks.map((link) => (
              <NavAnchor
                key={link.href}
                href={link.href}
                label={link.label}
                isActive={isLinkActive(link.href)}
                onNavigate={handleNavigate}
              />
            ))}
          </nav>

          <div className="flex items-center justify-end gap-4">
            <a
              href={`tel:${phone}`}
              className="motion-nav-link text-sm font-medium text-foreground hover:text-honda-red"
            >
              {phone}
            </a>
            <WhatsAppButton
              href={whatsappUrl}
              label="Hubungi Sales WhatsApp"
              size="sm"
              className="motion-nav-cta"
            />
          </div>
        </div>

        <div className="flex h-14 items-center justify-between lg:hidden">
          <Link href="/" className="flex items-center gap-2">
            <Image src={logoSrc} alt={dealerName} width={36} height={36} className="size-9 rounded object-cover" />
            <span className="text-sm font-bold">Dealer Resmi Honda</span>
          </Link>
          <div className="flex items-center gap-2">
            <WhatsAppButton
              href={whatsappUrl}
              label="Hubungi Sales WhatsApp"
              size="sm"
              iconOnly
              className="motion-nav-cta"
            />
            <button
              type="button"
              className="inline-flex size-9 items-center justify-center rounded border border-border"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-label={open ? "Tutup menu" : "Buka menu"}
            >
              {open ? <CloseIcon className="size-5" /> : <MenuIcon className="size-5" />}
            </button>
          </div>
        </div>

        <div className={cn("border-t border-border pb-4 lg:hidden", open ? "block" : "hidden")}>
          <nav className="flex flex-col gap-1 pt-3">
            {navLinks.map((link) => (
              <NavAnchor
                key={link.href}
                href={link.href}
                label={link.label}
                isActive={isLinkActive(link.href)}
                onNavigate={handleNavigate}
                className="px-2 py-2.5"
              />
            ))}
            <a
              href={`tel:${phone}`}
              className="motion-nav-link px-2 py-2.5 text-sm font-medium text-foreground hover:text-honda-red"
            >
              {phone}
            </a>
            <Button href={whatsappUrl} external variant="whatsapp" fullWidth className="motion-nav-cta mt-2">
              Hubungi Sales WhatsApp
            </Button>
          </nav>
        </div>
      </Container>
    </header>
  );
}
