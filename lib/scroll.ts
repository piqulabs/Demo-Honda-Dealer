export const NAVBAR_OFFSET = 72;

export const NAV_SECTION_IDS = ["motor", "promo", "bengkel", "lokasi", "kontak"] as const;

export type NavSectionId = (typeof NAV_SECTION_IDS)[number];

export function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;

  const prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  const top =
    el.getBoundingClientRect().top + window.scrollY - NAVBAR_OFFSET;

  window.scrollTo({
    top,
    behavior: prefersReduced ? "auto" : "smooth",
  });

  window.history.pushState(null, "", `#${id}`);
}

export function getSectionIdFromHref(href: string): string | null {
  if (!href.startsWith("#")) return null;
  return href.slice(1);
}
