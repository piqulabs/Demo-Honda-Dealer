/**
 * Bump when assets under /public/images/motorcycles/ are replaced.
 * Appended as a query param so Next.js image optimization fetches fresh files.
 */
export const MOTOR_IMAGE_CACHE_VERSION = "202606071";

export function resolveMotorImageSrc(path: string): string {
  if (!path.startsWith("/images/motorcycles/")) {
    return path;
  }

  const [base, existingQuery] = path.split("?");
  const params = new URLSearchParams(existingQuery ?? "");
  params.set("v", MOTOR_IMAGE_CACHE_VERSION);
  return `${base}?${params.toString()}`;
}
