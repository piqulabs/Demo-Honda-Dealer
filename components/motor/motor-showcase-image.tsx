import Image from "next/image";
import { resolveMotorImageSrc } from "@/lib/motor-image";
import { cn } from "@/lib/utils";

export function MotorShowcaseImage({
  src,
  alt,
  priority = false,
  sizes,
  variant = "grid",
  className,
}: {
  src: string;
  alt: string;
  priority?: boolean;
  sizes: string;
  variant?: "grid" | "featured";
  className?: string;
}) {
  const imageSrc = resolveMotorImageSrc(src);

  return (
    <div
      className={cn(
        "motor-showcase-stage",
        variant === "featured" && "motor-showcase-stage-featured",
        className,
      )}
    >
      <div className="motor-showcase-spotlight" aria-hidden="true" />
      <div className="motor-showcase-floor-glow" aria-hidden="true" />
      <Image
        src={imageSrc}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className="motor-showcase-image"
      />
    </div>
  );
}
