export function formatPriceIDR(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatCompactIDR(amount: number): string {
  if (amount >= 1_000_000) {
    const juta = amount / 1_000_000;
    const formatted =
      juta % 1 === 0 ? String(juta) : juta.toFixed(1).replace(".", ",");
    return `Rp ${formatted} juta`;
  }
  const ribu = Math.round(amount / 1_000);
  return `Rp ${ribu} ribu`;
}

export function formatPromoDate(isoDate: string): string {
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(isoDate));
}
