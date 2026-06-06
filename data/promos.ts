import type { Promo } from "@/types";

export const promos: Promo[] = [
  {
    id: "dp-ringan",
    slug: "dp-ringan",
    title: "DP Ringan & Cicilan Spesial",
    description:
      "Dapatkan simulasi cicilan ringan untuk motor Honda pilihan Anda. Syarat dan ketentuan berlaku.",
    image: "/images/promotions/dpRingan.png",
    validUntil: "2026-06-30",
    highlight: true,
  },
  {
    id: "cashback",
    slug: "cashback",
    title: "Cashback & Bonus Aksesoris",
    description:
      "Beli motor Honda bulan ini dan nikmati cashback menarik serta bonus aksesoris resmi.",
    image: "/images/promotions/cashback.png",
    validUntil: "2026-06-30",
    highlight: true,
  },
  {
    id: "bunga-rendah",
    slug: "bunga-rendah",
    title: "Bunga Rendah Khusus Pembeli Baru",
    description: "Program bunga rendah untuk pembelian motor Honda selama periode promo.",
    image: "/images/promotions/bungaRendah.png",
    validUntil: "2026-07-15",
    highlight: false,
  },
];

export const highlightPromos = promos.filter((p) => p.highlight);
