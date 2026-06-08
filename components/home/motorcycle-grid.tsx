"use client";

import { useCallback, useState } from "react";
import { MotorCard } from "@/components/motor/motor-card";
import { ProductDetailModal } from "@/components/motor/product-detail-modal";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";
import { getMotorWhatsAppUrl } from "@/lib/dealer-contact";
import { cn } from "@/lib/utils";
import type { Motorcycle, MotorcycleFilter } from "@/types";

export function MotorcycleGrid({
  motorcycles,
  activeFilter,
  whatsappUrl,
}: {
  motorcycles: Motorcycle[];
  activeFilter: MotorcycleFilter;
  whatsappUrl: string;
}) {
  const [selectedMotorcycle, setSelectedMotorcycle] = useState<Motorcycle | null>(
    null,
  );

  const closeModal = useCallback(() => setSelectedMotorcycle(null), []);

  const openModal = useCallback(
    (motorcycle: Motorcycle) => setSelectedMotorcycle(motorcycle),
    [],
  );

  if (motorcycles.length === 0) {
    return (
      <div className="dealer-empty rounded-xl border border-dashed border-white/15 bg-white/[0.03] px-4 py-10 text-center">
        <p className="text-sm text-white/50">
          Belum ada motor untuk kategori ini.
        </p>
        <p className="mt-2 text-sm text-white/40">
          Chat sales untuk cek ketersediaan unit lain.
        </p>
        <WhatsAppButton
          href={whatsappUrl}
          label="Hubungi Sales WhatsApp"
          size="md"
          placement="motor_empty_state"
          className="motion-btn-lift hero-cta-whatsapp mx-auto mt-5"
        />
      </div>
    );
  }

  const modalWhatsappUrl = selectedMotorcycle
    ? getMotorWhatsAppUrl(selectedMotorcycle.name)
    : "";

  if (motorcycles.length === 1) {
    const motorcycle = motorcycles[0];
    return (
      <>
        <div key={activeFilter} className="motion-filter-grid motor-featured-wrap">
          <MotorCard
            variant="featured"
            motorcycle={motorcycle}
            whatsappUrl={getMotorWhatsAppUrl(motorcycle.name)}
            onOpen={() => openModal(motorcycle)}
          />
        </div>

        <ProductDetailModal
          motorcycle={selectedMotorcycle}
          whatsappUrl={modalWhatsappUrl}
          open={selectedMotorcycle !== null}
          onClose={closeModal}
        />
      </>
    );
  }

  return (
    <>
      <div
        key={activeFilter}
        className={cn(
          "motion-filter-grid grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4 lg:gap-5",
        )}
      >
        {motorcycles.map((motorcycle, index) => (
          <div
            key={motorcycle.id}
            className="motion-filter-item flex"
            style={{ "--motion-delay": `${index * 50}ms` } as React.CSSProperties}
          >
            <MotorCard
              motorcycle={motorcycle}
              whatsappUrl={getMotorWhatsAppUrl(motorcycle.name)}
              onOpen={() => openModal(motorcycle)}
            />
          </div>
        ))}
      </div>

      <ProductDetailModal
        motorcycle={selectedMotorcycle}
        whatsappUrl={modalWhatsappUrl}
        open={selectedMotorcycle !== null}
        onClose={closeModal}
      />
    </>
  );
}
