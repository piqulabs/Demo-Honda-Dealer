import { dealer } from "@/data/dealer";
import {
  buildWhatsAppUrl,
  generalInquiryMessage,
  motorInquiryMessage,
  promoInquiryMessage,
  serviceInquiryMessage,
} from "@/lib/whatsapp";

export function getGeneralWhatsAppUrl(): string {
  return buildWhatsAppUrl(dealer.whatsapp, generalInquiryMessage());
}

export function getServiceWhatsAppUrl(): string {
  return buildWhatsAppUrl(dealer.whatsapp, serviceInquiryMessage());
}

export function getMotorWhatsAppUrl(motorName: string): string {
  return buildWhatsAppUrl(dealer.whatsapp, motorInquiryMessage(motorName));
}

export function getPromoWhatsAppUrl(promoTitle: string): string {
  return buildWhatsAppUrl(dealer.whatsapp, promoInquiryMessage(promoTitle));
}

export function getDealerTelephoneE164(): string {
  return `+${dealer.whatsapp}`;
}
