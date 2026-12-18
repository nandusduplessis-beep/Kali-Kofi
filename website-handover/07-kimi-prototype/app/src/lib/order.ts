export const WHATSAPP_NUMBER = '27760983038'

export function generalWhatsAppUrl() {
  const message = "Hi Kali Kofi, I'd like to ask about ordering coffee."
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}
