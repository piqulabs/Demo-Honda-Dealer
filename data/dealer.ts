import type { Dealer } from "@/types";

export const dealer: Dealer = {
  name: "PT Citra Karya Inti Sentosa",
  brandLabel: "Honda Digital Center Jambi",
  trustLabel: "Dealer Resmi Honda Sejak 1995",
  tagline: "Honda Digital Center Jambi",
  address: "Jl. Hayam Wuruk No.160 (Depan BRI)",
  city: "Jambi",
  whatsapp: "6281274985509",
  phone: "081274985509",
  instagram: "hondadigitalcenterjambi",
  logoSrc: "/images/dealer/frontDealer.jpg",
  showroomImage: "/images/hero/showroomHonda.jpg",
  hours: {
    weekday: "Senin–Jumat: 08.00–20.00",
    saturday: "Sabtu: 08.00–17.00",
    sunday: "Minggu: 10.00–16.00",
  },
};

export function getDealerFullAddress(d: Dealer = dealer): string {
  return `${d.address}, ${d.city}`;
}

export function getInstagramUrl(handle: string): string {
  return `https://www.instagram.com/${handle.replace(/^@/, "")}/`;
}

export function getGoogleMapsSearchUrl(d: Dealer = dealer): string {
  const query = encodeURIComponent(`${d.name}, ${getDealerFullAddress(d)}`);
  return `https://www.google.com/maps/search/?api=1&query=${query}`;
}

export function getGoogleMapsEmbedUrl(d: Dealer = dealer): string {
  const query = encodeURIComponent(`${d.name}, ${getDealerFullAddress(d)}`);
  return `https://maps.google.com/maps?q=${query}&z=16&ie=UTF8&iwloc=&output=embed`;
}
