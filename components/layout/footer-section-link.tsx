"use client";

import { scrollToSection } from "@/lib/scroll";

export function FooterSectionLink({
  href,
  children,
  className,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  const sectionId = href.startsWith("#") ? href.slice(1) : null;

  if (!sectionId) {
    return (
      <a href={href} className={className}>
        {children}
      </a>
    );
  }

  return (
    <a
      href={href}
      className={className}
      onClick={(event) => {
        event.preventDefault();
        scrollToSection(sectionId);
      }}
    >
      {children}
    </a>
  );
}
