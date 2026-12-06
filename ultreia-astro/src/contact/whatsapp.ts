/**
 * Click-to-chat links (https://wa.me/<number>?text=...). Pure, so pages can
 * build them at render time and tests can check them.
 */

/** Keep only the digits of an international phone number (`+34 600 00 00 00` → `34600000000`). */
export function normalizeWhatsAppNumber(number: string): string {
  return number.replace(/\D/g, '');
}

/** A wa.me link with a pre-filled message, or `undefined` when no number is configured. */
export function whatsappUrl(number: string, text: string): string | undefined {
  const digits = normalizeWhatsAppNumber(number);
  if (!digits) return undefined;
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

/** Fill the `{piece}` placeholder of a dictionary message. */
export function pieceMessage(template: string, piece: string): string {
  return template.replaceAll('{piece}', piece);
}
