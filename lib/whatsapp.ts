export function buildWhatsAppUrl(phone: string, message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${phone}?text=${encoded}`;
}

export function motorInquiryMessage(name: string): string {
  return `Halo, saya tertarik dengan ${name}. Mohon info stok dan harga terbaru. Terima kasih.`;
}

export function promoInquiryMessage(title: string): string {
  return `Halo, saya ingin mengetahui detail promo "${title}". Mohon informasinya. Terima kasih.`;
}

export function generalInquiryMessage(): string {
  return "Halo, saya ingin konsultasi pembelian motor Honda di Honda Digital Center Jambi. Mohon bantuannya. Terima kasih.";
}

export function serviceInquiryMessage(): string {
  return "Halo, saya ingin booking service/bengkel Honda. Mohon info jadwal dan layanan yang tersedia. Terima kasih.";
}
