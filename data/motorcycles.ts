import type { Motorcycle, MotorcycleFilter } from "@/types";

export const motorcycles: Motorcycle[] = [
  {
    id: "pcx-160",
    slug: "pcx-160",
    name: "Honda PCX 160",
    category: "matic",
    tagline: "Premium Urban Matic",
    description:
      "PCX 160 menghadirkan kenyamanan berkendara premium untuk mobilitas harian di kota. Desain elegan, mesin responsif, dan fitur canggih membuatnya pilihan ideal untuk pengguna yang mengutamakan gaya sekaligus efisiensi.",
    features: [
      "Smart Key System",
      "ABS Braking",
      "USB Charger",
      "LED Lighting",
      "Spacious Luggage Compartment",
    ],
    priceOTR: 32_500_000,
    startingDP: 2_000_000,
    monthlyInstallment: 1_200_000,
    image: "/images/motorcycles/pcx.webp",
    isFeatured: true,
    isNew: false,
    stockStatus: "ready",
    hasPromo: true,
  },
  {
    id: "vario-160",
    slug: "vario-160",
    name: "Honda Vario 160",
    category: "matic",
    tagline: "Stylish & Powerful",
    description:
      "Vario 160 menggabungkan desain sporty dengan performa mesin 160cc yang lincah. Cocok untuk pengendara aktif yang membutuhkan motor matic stylish dengan akselerasi responsif dan fitur keamanan modern.",
    features: [
      "Smart Key System",
      "ABS Braking",
      "USB Charger",
      "LED Lighting",
      "Idling Stop System",
    ],
    priceOTR: 26_900_000,
    startingDP: 1_500_000,
    monthlyInstallment: 1_000_000,
    image: "/images/motorcycles/vario160webp.webp",
    isFeatured: true,
    isNew: true,
    stockStatus: "ready",
    hasPromo: true,
  },
  {
    id: "cb150x",
    slug: "cb150x",
    name: "Honda CB150X",
    category: "sport",
    tagline: "Adventure Street Bike",
    description:
      "CB150X dirancang untuk pengendara yang suka petualangan urban dan touring ringan. Posisi berkendara tegak, suspensi travel panjang, dan karakter mesin sport-adventure memberikan kepercayaan diri di berbagai kondisi jalan.",
    features: [
      "Adventure Street Design",
      "Digital Panel",
      "LED Headlight",
      "Upside-down Front Suspension",
      "CBS Braking",
    ],
    priceOTR: 35_800_000,
    startingDP: 2_500_000,
    monthlyInstallment: 1_400_000,
    image: "/images/motorcycles/cb150x.webp",
    isFeatured: true,
    isNew: false,
    stockStatus: "limited",
    hasPromo: false,
  },
  {
    id: "cbr150r",
    slug: "cbr150r",
    name: "Honda CBR150R",
    category: "sport",
    tagline: "Sport Fairing Premium",
    description:
      "CBR150R membawa DNA sport fairing Honda ke segmen 150cc dengan tampilan agresif dan performa mesin yang tajam. Pilihan tepat bagi penggemar motor sport yang menginginkan gaya racing sehari-hari.",
    features: [
      "Full Fairing Sport Design",
      "ABS Braking",
      "LED Headlight & Taillight",
      "Digital Speedometer",
      "Slipper Clutch",
    ],
    priceOTR: 36_500_000,
    startingDP: 2_500_000,
    monthlyInstallment: 1_450_000,
    image: "/images/motorcycles/cbr150r.webp",
    isFeatured: true,
    isNew: false,
    stockStatus: "ready",
    hasPromo: true,
  },
  {
    id: "beat",
    slug: "beat",
    name: "Honda BeAT",
    category: "cub",
    tagline: "Irit BBM, Ringan",
    description:
      "BeAT adalah motor cub andalan untuk kebutuhan harian yang praktis dan irit. Ringan, mudah dikendarai, dan biaya perawatan terjangkau — ideal untuk pelajar, pekerja, dan keluarga.",
    features: [
      "eSP+ Technology",
      "Idling Stop System",
      "Combi Brake System",
      "Fuel Injection",
      "Large Under-seat Storage",
    ],
    priceOTR: 18_200_000,
    startingDP: 1_000_000,
    monthlyInstallment: 750_000,
    image: "/images/motorcycles/hondaBeat.webp",
    isFeatured: false,
    isNew: false,
    stockStatus: "ready",
    hasPromo: false,
  },
  {
    id: "cuv-e",
    slug: "cuv-e",
    name: "Honda CUV e:",
    category: "electric",
    tagline: "Motor Listrik Modern",
    description:
      "CUV e: menghadirkan pengalaman berkendara listrik modern dengan desain futuristik dan operasional ramah lingkungan. Solusi mobilitas urban untuk pengguna yang ingin beralih ke kendaraan elektrik.",
    features: [
      "Removable Battery",
      "Connected App Features",
      "Regenerative Braking",
      "LED Lighting",
      "Walk Mode Assist",
    ],
    priceOTR: 24_500_000,
    startingDP: 1_800_000,
    monthlyInstallment: 950_000,
    image: "/images/motorcycles/cuvE.webp",
    isFeatured: false,
    isNew: true,
    stockStatus: "pre-order",
    hasPromo: false,
  },
];

export const featuredMotorcycles = motorcycles.filter((m) => m.isFeatured);

export function getCategoryCount(category: Motorcycle["category"]): number {
  return motorcycles.filter((m) => m.category === category).length;
}

export function filterMotorcycles(
  list: Motorcycle[],
  filter: MotorcycleFilter,
): Motorcycle[] {
  if (filter === "all") return list;
  return list.filter((m) => m.category === filter);
}
