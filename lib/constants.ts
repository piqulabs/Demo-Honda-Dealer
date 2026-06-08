import type {
  CategoryItem,
  MotorCategory,
  MotorcycleFilter,
  NavLink,
} from "@/types";

export const NAV_LINKS: NavLink[] = [
  { label: "Motor", href: "#motor" },
  { label: "Promo", href: "#promo" },
  { label: "Bengkel", href: "#bengkel" },
  { label: "Lokasi", href: "#lokasi" },
  { label: "Kontak", href: "#kontak" },
];

export const TRUST_ITEMS = [
  "Dealer Resmi Honda Sejak 1995",
  "Sparepart Original",
  "Bengkel Resmi",
  "Konsultasi Kredit",
  "Fast WhatsApp Response",
] as const;

export const CATEGORIES: CategoryItem[] = [
  {
    slug: "matic",
    title: "Matic",
    description: "Praktis untuk harian",
    image: "/images/motorcycles/scoopy.webp",
  },
  {
    slug: "sport",
    title: "Sport",
    description: "Performa dan gaya",
    image: "/images/motorcycles/cbr150r.webp",
  },
  {
    slug: "cub",
    title: "Cub",
    description: "Irit dan andal",
    image: "/images/motorcycles/hondaBeat.webp",
  },
  {
    slug: "electric",
    title: "Electric",
    description: "Hemat dan ramah lingkungan",
    image: "/images/motorcycles/cuvE.webp",
  },
];

export const CATEGORY_LABELS: Record<MotorCategory, string> = {
  matic: "Matic",
  sport: "Sport",
  cub: "Cub",
  electric: "Electric",
};

export const MOTOR_FILTER_TABS: { value: MotorcycleFilter; label: string }[] = [
  { value: "all", label: "All Motor" },
  { value: "matic", label: "Matic" },
  { value: "sport", label: "Sport" },
  { value: "cub", label: "Cub" },
  { value: "electric", label: "Electric" },
];
