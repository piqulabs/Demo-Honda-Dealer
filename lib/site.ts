export function getSiteUrl(): string {
  const url = process.env.NEXT_PUBLIC_SITE_URL;
  if (url) return url.replace(/\/$/, "");
  return "http://localhost:3000";
}

export function isProductionSiteUrl(url: string = getSiteUrl()): boolean {
  return !/localhost|127\.0\.0\.1/i.test(url);
}
