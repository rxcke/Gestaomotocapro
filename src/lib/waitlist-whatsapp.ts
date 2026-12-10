// WhatsApp que recebe quem entra na lista de espera (o mesmo número oficial da marca).
export const WAITLIST_WHATSAPP_NUMBER = "5531983662706";

export type WaitlistWhatsAppInfo = { name: string; city: string; apps: string[]; pain: string };

export function waitlistWhatsAppUrl({ name, city, apps, pain }: WaitlistWhatsAppInfo): string {
  const text =
    `Olá! Sou ${name.trim()}, de ${city.trim()}. Acabei de entrar na lista de espera do Gestão Motoca Pro.\n` +
    `Rodo em: ${apps.join(", ")}.\n` +
    `Minha maior dor hoje: ${pain}.`;
  return `https://wa.me/${WAITLIST_WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}
