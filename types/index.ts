export type MotorCategory = "matic" | "sport" | "cub" | "electric";

export type MotorcycleFilter = "all" | MotorCategory;

export interface NavLink {
  label: string;
  href: string;
}

export type StockStatus = "ready" | "limited" | "pre-order";

export interface Motorcycle {
  id: string;
  slug: string;
  name: string;
  category: MotorCategory;
  tagline: string;
  description: string;
  features: string[];
  priceOTR: number;
  startingDP: number;
  monthlyInstallment: number;
  image: string;
  isFeatured: boolean;
  isNew: boolean;
  stockStatus: StockStatus;
  hasPromo: boolean;
}

export interface Promo {
  id: string;
  slug: string;
  title: string;
  description: string;
  image: string;
  validUntil: string;
  highlight: boolean;
}

export interface Service {
  id: string;
  title: string;
  description: string;
}

export interface Dealer {
  name: string;
  brandLabel: string;
  trustLabel: string;
  tagline: string;
  address: string;
  city: string;
  phone?: string;
  whatsapp: string;
  email?: string;
  instagram: string;
  logoSrc: string;
  showroomImage?: string;
  hours: {
    weekday: string;
    saturday: string;
    sunday: string;
  };
}

export interface CategoryItem {
  slug: MotorCategory;
  title: string;
  description: string;
  image: string;
}
