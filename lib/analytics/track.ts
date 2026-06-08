import type { AnalyticsEvent, CtaPlacement, MapsPlacement, WhatsAppPlacement } from "./events";

function pushDataLayer(payload: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push(payload);
}

function trackGaEvent(eventName: string, params?: Record<string, string | number | boolean>) {
  if (typeof window === "undefined" || !window.gtag) return;
  window.gtag("event", eventName, params);
}

function trackMetaCustom(eventName: string, params?: Record<string, string | number | boolean>) {
  if (typeof window === "undefined" || !window.fbq) return;
  window.fbq("trackCustom", eventName, params);
}

function trackMetaStandard(
  eventName: string,
  params?: Record<string, string | number | boolean>,
) {
  if (typeof window === "undefined" || !window.fbq) return;
  window.fbq("track", eventName, params);
}

export function trackEvent(event: AnalyticsEvent): void {
  if (typeof window === "undefined") return;

  switch (event.name) {
    case "whatsapp_click": {
      const payload = {
        event: "whatsapp_click",
        placement: event.placement,
        motor_id: event.motor_id,
        motor_name: event.motor_name,
        promo_id: event.promo_id,
        promo_title: event.promo_title,
      };
      pushDataLayer(payload);
      trackGaEvent("generate_lead", {
        lead_type: "whatsapp",
        placement: event.placement,
        ...(event.motor_id ? { item_id: event.motor_id } : {}),
        ...(event.promo_id ? { promotion_id: event.promo_id } : {}),
      });
      trackMetaStandard("Contact");
      trackMetaCustom("WhatsAppClick", {
        placement: event.placement,
        ...(event.motor_id ? { motor_id: event.motor_id } : {}),
        ...(event.promo_id ? { promo_id: event.promo_id } : {}),
      });
      break;
    }
    case "motor_detail_view": {
      const payload = {
        event: "motor_detail_view",
        motor_id: event.motor_id,
        motor_name: event.motor_name,
        category: event.category,
      };
      pushDataLayer(payload);
      trackGaEvent("view_item", {
        item_id: event.motor_id,
        item_name: event.motor_name,
        item_category: event.category,
      });
      trackMetaStandard("ViewContent", {
        content_ids: event.motor_id,
        content_name: event.motor_name,
        content_category: event.category,
      });
      break;
    }
    case "promo_click": {
      const payload = {
        event: "promo_click",
        promo_id: event.promo_id,
        promo_title: event.promo_title,
        action: event.action,
      };
      pushDataLayer(payload);
      trackGaEvent("select_promotion", {
        promotion_id: event.promo_id,
        promotion_name: event.promo_title,
      });
      trackMetaCustom("PromoClick", {
        promo_id: event.promo_id,
        promo_title: event.promo_title,
      });
      break;
    }
    case "maps_click": {
      const payload = {
        event: "maps_click",
        placement: event.placement,
      };
      pushDataLayer(payload);
      trackGaEvent("get_directions", {
        placement: event.placement,
      });
      trackMetaCustom("MapsClick", { placement: event.placement });
      break;
    }
    case "cta_click": {
      const payload = {
        event: "cta_click",
        placement: event.placement,
        label: event.label,
      };
      pushDataLayer(payload);
      trackGaEvent("cta_click", {
        placement: event.placement,
        link_text: event.label,
      });
      trackMetaCustom("CtaClick", {
        placement: event.placement,
        label: event.label,
      });
      break;
    }
    default:
      break;
  }
}

export function trackWhatsAppClick(
  placement: WhatsAppPlacement,
  context?: {
    motorId?: string;
    motorName?: string;
    promoId?: string;
    promoTitle?: string;
  },
): void {
  trackEvent({
    name: "whatsapp_click",
    placement,
    motor_id: context?.motorId,
    motor_name: context?.motorName,
    promo_id: context?.promoId,
    promo_title: context?.promoTitle,
  });
}

export function trackMotorDetailView(motor: {
  id: string;
  name: string;
  category: string;
}): void {
  trackEvent({
    name: "motor_detail_view",
    motor_id: motor.id,
    motor_name: motor.name,
    category: motor.category,
  });
}

export function trackPromoClick(promo: { id: string; title: string }): void {
  trackEvent({
    name: "promo_click",
    promo_id: promo.id,
    promo_title: promo.title,
    action: "whatsapp",
  });
}

export function trackMapsClick(placement: MapsPlacement): void {
  trackEvent({ name: "maps_click", placement });
}

export function trackCtaClick(placement: CtaPlacement, label: string): void {
  trackEvent({ name: "cta_click", placement, label });
}
