import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { AnalyticsScripts } from "@/components/analytics/analytics-scripts";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { WhatsAppFAB } from "@/components/layout/whatsapp-fab";
import {
  getLocalBusinessDescription,
  LocalBusinessJsonLd,
} from "@/components/seo/local-business-jsonld";
import { dealer } from "@/data/dealer";
import { getGeneralWhatsAppUrl } from "@/lib/dealer-contact";
import { NAV_LINKS } from "@/lib/constants";
import { getSiteUrl, isProductionSiteUrl } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const siteTitle = `${dealer.brandLabel} | ${dealer.trustLabel}`;
const siteDescription = getLocalBusinessDescription();
const ogImage = "/images/hero/hondaPcx.webp";

const siteUrl = getSiteUrl();
const allowIndexing = isProductionSiteUrl(siteUrl);

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: `%s | ${dealer.brandLabel}`,
  },
  description: siteDescription,
  keywords: [
    "dealer Honda Jambi",
    "Honda Digital Center Jambi",
    "motor Honda Jambi",
    "harga OTR Honda",
    "cicilan motor Honda",
    "bengkel resmi Honda",
    dealer.city,
  ],
  alternates: {
    canonical: "/",
  },
  robots: allowIndexing
    ? {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          "max-image-preview": "large",
          "max-snippet": -1,
        },
      }
    : {
        index: false,
        follow: false,
      },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: "/",
    siteName: dealer.brandLabel,
    locale: "id_ID",
    type: "website",
    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: `Honda PCX — motor unggulan di ${dealer.brandLabel}, Jambi`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: [ogImage],
  },
  category: "automotive",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const whatsappUrl = getGeneralWhatsAppUrl();

  return (
    <html lang="id" className={`${geistSans.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col pb-20 font-sans md:pb-0">
        <a href="#main-content" className="skip-link">
          Lewati ke konten utama
        </a>
        <AnalyticsScripts />
        <LocalBusinessJsonLd />
        <Navbar
          brandLabel={dealer.brandLabel}
          trustLabel={dealer.trustLabel}
          logoSrc={dealer.logoSrc}
          phone={dealer.phone}
          navLinks={NAV_LINKS}
          whatsappUrl={whatsappUrl}
        />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer dealer={dealer} />
        <WhatsAppFAB whatsappUrl={whatsappUrl} />
      </body>
    </html>
  );
}
