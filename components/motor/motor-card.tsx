import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { PriceTag } from "@/components/ui/price-tag";
import { WhatsAppIcon } from "@/components/ui/whatsapp-button";
import { CATEGORY_LABELS } from "@/lib/constants";
import type { Motorcycle, StockStatus } from "@/types";

const STOCK_LABELS: Record<StockStatus, { label: string; variant: "stock" | "limited" | "preorder" }> = {
  ready: { label: "Stok Ready", variant: "stock" },
  limited: { label: "Stok Terbatas", variant: "limited" },
  "pre-order": { label: "Pre-Order", variant: "preorder" },
};

export function MotorCard({
  motorcycle,
  whatsappUrl,
}: {
  motorcycle: Motorcycle;
  whatsappUrl: string;
}) {
  const stock = STOCK_LABELS[motorcycle.stockStatus];

  return (
    <Card className="group motion-card-lift flex h-full flex-col overflow-hidden border-border">
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        <Image
          src={motorcycle.image}
          alt={motorcycle.name}
          fill
          className="motion-img-zoom object-contain p-3"
          sizes="(max-width: 768px) 80vw, 25vw"
        />
        <div className="absolute left-3 top-3">
          <Badge variant={stock.variant}>{stock.label}</Badge>
        </div>
      </div>

      <CardContent className="flex flex-1 flex-col gap-0 p-4">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {CATEGORY_LABELS[motorcycle.category]}
        </p>
        <h3 className="mt-1 text-lg font-bold text-foreground">{motorcycle.name}</h3>

        <PriceTag
          priceOTR={motorcycle.priceOTR}
          startingDP={motorcycle.startingDP}
          monthlyInstallment={motorcycle.monthlyInstallment}
        />

        <div className="mt-4 pt-2">
          <Button
            href={whatsappUrl}
            external
            variant="whatsapp"
            fullWidth
            size="md"
            className="motion-motor-cta"
          >
            <WhatsAppIcon className="size-4" />
            Tanya Sales
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
