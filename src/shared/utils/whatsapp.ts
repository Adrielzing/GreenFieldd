export function buildWhatsAppUrl(number: string, topic?: string): string {
  const text = topic
    ? `Hola, Vivero Campoverde. Me interesa: ${topic}.`
    : 'Hola, Vivero Campoverde. Quisiera más información.';
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}
