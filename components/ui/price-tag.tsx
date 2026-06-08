import { formatCompactIDR, formatPriceIDR } from "@/lib/format";

export function PriceTag({
  priceOTR,
  startingDP,
  monthlyInstallment,
  variant = "default",
}: {
  priceOTR: number;
  startingDP: number;
  monthlyInstallment: number;
  variant?: "default" | "showcase" | "premium";
}) {
  if (variant === "premium" || variant === "showcase") {
    const isPremium = variant === "premium";
    return (
      <div className="mt-5 space-y-3">
        <div>
          <p
            className={
              isPremium
                ? "text-[10px] font-bold uppercase tracking-[0.14em] text-white/45"
                : "text-[10px] font-bold uppercase tracking-[0.14em] text-white/45"
            }
          >
            Harga OTR
          </p>
          <p className="mt-1.5 text-2xl font-semibold tracking-tight text-white md:text-[1.75rem]">
            {formatPriceIDR(priceOTR)}
          </p>
        </div>
        <p className="text-xs leading-relaxed text-white/45 md:text-sm">
          DP mulai {formatCompactIDR(startingDP)} · Cicilan mulai{" "}
          {formatCompactIDR(monthlyInstallment)}/bulan
        </p>
      </div>
    );
  }

  return (
    <div className="mt-4 space-y-3">
      <div className="space-y-1.5">
        <div className="price-accent-bar" aria-hidden="true" />
        <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-muted-foreground">
          Harga OTR
        </p>
        <p className="price-highlight text-[1.375rem] font-semibold tracking-tight md:text-2xl">
          {formatPriceIDR(priceOTR)}
        </p>
      </div>
      <div className="grid grid-cols-1 gap-2 rounded-[var(--dealer-radius)] border border-black/[0.06] px-3.5 py-3 price-block-premium">
        <p className="text-sm text-muted-foreground">
          DP mulai{" "}
          <span className="font-semibold text-foreground">
            {formatCompactIDR(startingDP)}
          </span>
        </p>
        <p className="text-sm text-muted-foreground">
          Cicilan mulai{" "}
          <span className="font-semibold text-foreground">
            {formatCompactIDR(monthlyInstallment)}/bulan
          </span>
        </p>
      </div>
    </div>
  );
}
