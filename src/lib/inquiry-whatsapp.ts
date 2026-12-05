import { whatsappUrl } from "./format";

const INQUIRY_WHATSAPP_NUMBER = "5493874875997";

type ContactInquiry = { name: string; email: string; phone: string; message: string };
type WholesaleInquiry = {
  business_name: string;
  contact_name: string;
  business_type: string;
  city: string;
  phone: string;
  email: string;
  message: string;
  wants_price_list: boolean;
};

export function contactWhatsAppUrl(data: ContactInquiry): string {
  return whatsappUrl(INQUIRY_WHATSAPP_NUMBER, [
    "¡Hola TA SALAO! Quiero hacer una consulta.",
    "",
    `Nombre: ${data.name.trim()}`,
    `Correo: ${data.email.trim()}`,
    ...(data.phone.trim() ? [`Teléfono / WhatsApp: ${data.phone.trim()}`] : []),
    `Mensaje: ${data.message.trim()}`,
  ].join("\n"));
}

export function wholesaleWhatsAppUrl(data: WholesaleInquiry): string {
  return whatsappUrl(INQUIRY_WHATSAPP_NUMBER, [
    "¡Hola TA SALAO! Tengo un comercio y quiero información de venta mayorista.",
    "",
    `Nombre del comercio: ${data.business_name.trim()}`,
    `Nombre de contacto: ${data.contact_name.trim()}`,
    `Rubro: ${data.business_type.trim()}`,
    `Ciudad: ${data.city.trim()}`,
    `Teléfono / WhatsApp: ${data.phone.trim()}`,
    `Correo: ${data.email.trim()}`,
    `Quiero recibir la lista de precios: ${data.wants_price_list ? "Sí" : "No"}`,
    `Mensaje: ${data.message.trim()}`,
  ].join("\n"));
}

/** Reserve during the submit gesture so mobile browsers allow the new tab. */
export function reserveWhatsAppWindow(): Window | null {
  const popup = window.open("", "_blank");
  if (popup) popup.opener = null;
  return popup;
}

/** Called only once saving succeeded; blocked popups fall back to the same tab. */
export function openSavedInquiry(popup: Window | null, url: string): void {
  if (popup && !popup.closed) popup.location.replace(url);
  else window.location.assign(url);
}
