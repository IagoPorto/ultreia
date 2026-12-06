// @vitest-environment happy-dom
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { buildMailto, initContactForm, pieceFromQuery } from '@/scripts/contactForm';

const copy = { greeting: 'Hello Ultreia,', signoff: 'Thank you,', pieceLabel: 'Piece' };
const pieces = { 'ultreia-ring': 'Ultreia ring' };

describe('buildMailto', () => {
  it('encodes subject and body, including the piece line', () => {
    const url = buildMailto(
      'hello@example.test',
      { name: 'Ana', topic: 'Request a piece', piece: 'Ultreia ring', message: 'Size 54 & engraved?' },
      copy,
    );
    const parsed = new URL(url);
    expect(parsed.protocol).toBe('mailto:');
    expect(parsed.pathname).toBe('hello@example.test');
    expect(parsed.searchParams.get('subject')).toBe('Request a piece · Ultreia ring');
    expect(parsed.searchParams.get('body')).toBe(
      'Hello Ultreia,\n\nPiece: Ultreia ring\n\nSize 54 & engraved?\n\nThank you,\nAna',
    );
    expect(url).not.toContain(' ');
  });

  it('omits the piece line when there is no piece', () => {
    const body = new URL(
      buildMailto('a@b.test', { name: 'Ana', topic: 'Hello', message: 'Hi' }, copy),
    ).searchParams.get('body');
    expect(body).not.toContain('Piece:');
  });
});

describe('pieceFromQuery', () => {
  it('resolves known slugs only', () => {
    expect(pieceFromQuery('?piece=ultreia-ring', pieces)).toBe('Ultreia ring');
    expect(pieceFromQuery('?piece=nope', pieces)).toBeUndefined();
    expect(pieceFromQuery('?piece=constructor', pieces)).toBeUndefined();
    expect(pieceFromQuery('', pieces)).toBeUndefined();
  });
});

describe('initContactForm', () => {
  let form: HTMLFormElement;

  beforeEach(() => {
    document.body.innerHTML = `
      <form data-contact-form data-email="hello@example.test" data-pieces='${JSON.stringify(pieces)}'
            data-greeting="Hello Ultreia," data-signoff="Thank you," data-piece-label="Piece">
        <input name="name" required />
        <select name="topic"><option value="general">General</option><option value="commission">Request a piece</option></select>
        <div data-piece-field hidden><input name="piece" readonly /></div>
        <textarea name="message" required></textarea>
        <button type="submit">Send</button>
      </form>`;
    form = document.querySelector('form')!;
  });

  it('pre-fills the commission topic and piece from ?piece=', () => {
    initContactForm(form, { search: '?piece=ultreia-ring', assign: vi.fn<(url: string) => void>() });
    expect((form.elements.namedItem('topic') as HTMLSelectElement).value).toBe('commission');
    expect((form.elements.namedItem('piece') as HTMLInputElement).value).toBe('Ultreia ring');
    expect(form.querySelector<HTMLElement>('[data-piece-field]')!.hidden).toBe(false);
  });

  it('opens a mailto: URL on submit instead of posting', () => {
    const assign = vi.fn<(url: string) => void>();
    initContactForm(form, { search: '', assign });
    (form.elements.namedItem('name') as HTMLInputElement).value = 'Ana';
    (form.elements.namedItem('message') as HTMLTextAreaElement).value = 'Hello';
    form.dispatchEvent(new Event('submit', { cancelable: true }));
    expect(assign).toHaveBeenCalledOnce();
    expect(assign.mock.calls[0][0]).toMatch(/^mailto:hello@example\.test\?subject=General&body=/);
  });

  it('does not open mail when required fields are empty', () => {
    const assign = vi.fn<(url: string) => void>();
    initContactForm(form, { search: '', assign });
    form.dispatchEvent(new Event('submit', { cancelable: true }));
    expect(assign).not.toHaveBeenCalled();
  });
});
