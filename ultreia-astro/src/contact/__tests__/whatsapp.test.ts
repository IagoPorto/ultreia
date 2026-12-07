import { describe, expect, it } from 'vitest';
import { normalizeWhatsAppNumber, pieceMessage, whatsappUrl } from '@/contact/whatsapp';

describe('normalizeWhatsAppNumber', () => {
  it('keeps only digits', () => {
    expect(normalizeWhatsAppNumber('+34 600 00-00 00')).toBe('34600000000');
  });
});

describe('whatsappUrl', () => {
  it('returns undefined when no number is configured', () => {
    expect(whatsappUrl('', 'Hello')).toBeUndefined();
    expect(whatsappUrl('  ', 'Hello')).toBeUndefined();
  });

  it('builds a wa.me link with the message URL-encoded', () => {
    expect(whatsappUrl('+34 600 000 000', 'Hola, ¿la pieza "Anel"?')).toBe(
      'https://wa.me/34600000000?text=Hola%2C%20%C2%BFla%20pieza%20%22Anel%22%3F',
    );
  });
});

describe('pieceMessage', () => {
  it('fills every {piece} placeholder', () => {
    expect(pieceMessage('About {piece}: is {piece} available?', 'Ultreia ring')).toBe(
      'About Ultreia ring: is Ultreia ring available?',
    );
  });
});
