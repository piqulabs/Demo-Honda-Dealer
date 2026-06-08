export type WhatsAppPlacement =
  | "hero"
  | "navbar_desktop"
  | "navbar_mobile_icon"
  | "navbar_mobile_menu"
  | "fab"
  | "trust_bar"
  | "social_proof"
  | "motor_section_heading"
  | "motor_catalog_band"
  | "motor_card"
  | "motor_modal"
  | "motor_empty_state"
  | "promo_card"
  | "promo_section_heading"
  | "workshop"
  | "conversion_section"
  | "showroom"
  | "footer";

export type MapsPlacement = "showroom_primary" | "showroom_preview";

export type CtaPlacement =
  | "hero_catalog"
  | "motor_detail"
  | "category_filter";

export type AnalyticsEvent =
  | {
      name: "whatsapp_click";
      placement: WhatsAppPlacement;
      motor_id?: string;
      motor_name?: string;
      promo_id?: string;
      promo_title?: string;
    }
  | {
      name: "motor_detail_view";
      motor_id: string;
      motor_name: string;
      category: string;
    }
  | {
      name: "promo_click";
      promo_id: string;
      promo_title: string;
      action: "whatsapp";
    }
  | {
      name: "maps_click";
      placement: MapsPlacement;
    }
  | {
      name: "cta_click";
      placement: CtaPlacement;
      label: string;
    };
