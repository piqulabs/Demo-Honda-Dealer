import type { StockStatus } from "@/types";

export const STOCK_LABELS: Record<
  StockStatus,
  { label: string; variant: "stock" | "limited" | "preorder" }
> = {
  ready: { label: "Stok Ready", variant: "stock" },
  limited: { label: "Stok Terbatas", variant: "limited" },
  "pre-order": { label: "Pre-Order", variant: "preorder" },
};
