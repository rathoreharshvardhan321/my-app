/** `whatsapp` from site.json — digits only, e.g. "919891002704" */

export function getWhatsAppUrl(whatsappDigits) {
  return `https://wa.me/${whatsappDigits}`;
}

export function getWhatsAppEnrollUrl(whatsappDigits) {
  const text = encodeURIComponent(
    "Hi! I want to enroll at Sankalp Academy. Please share batch timings and fee details."
  );
  return `https://wa.me/${whatsappDigits}?text=${text}`;
}
