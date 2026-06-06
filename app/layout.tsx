import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { WhatsAppFAB } from "@/components/layout/whatsapp-fab";
import { dealer } from "@/data/dealer";
import { NAV_LINKS } from "@/lib/constants";
import { buildWhatsAppUrl, generalInquiryMessage } from "@/lib/whatsapp";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: `${dealer.name} | Dealer Resmi Honda`,
  description:
    "Katalog motor Honda, promo menarik, bengkel resmi, dan konsultasi via WhatsApp di Bandung.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const whatsappUrl = buildWhatsAppUrl(
    dealer.whatsapp,
    generalInquiryMessage(),
  );

  return (
    <html lang="id" className={`${geistSans.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col pb-20 font-sans md:pb-0">
        <Navbar
          dealerName={dealer.name}
          logoSrc="/images/dealer/frontDealer.jpg"
          phone={dealer.phone}
          navLinks={NAV_LINKS}
          whatsappUrl={whatsappUrl}
        />
        <main className="flex-1">{children}</main>
        <Footer dealer={dealer} />
        <WhatsAppFAB whatsappUrl={whatsappUrl} />
      </body>
    </html>
  );
}
