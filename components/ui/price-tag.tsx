import { formatCompactIDR, formatPriceIDR } from "@/lib/format";

export function PriceTag({
  priceOTR,
  startingDP,
  monthlyInstallment,
}: {
  priceOTR: number;
  startingDP: number;
  monthlyInstallment: number;
}) {
  return (
    <div className="space-y-2 border-t border-border pt-4">
      <div>
        <p className="text-xs font-medium text-muted-foreground">Harga OTR</p>
        <p className="text-xl font-bold text-foreground">{formatPriceIDR(priceOTR)}</p>
      </div>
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
  );
}
