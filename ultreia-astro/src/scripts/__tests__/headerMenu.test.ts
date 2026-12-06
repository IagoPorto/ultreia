// @vitest-environment happy-dom
import { beforeEach, describe, expect, it } from 'vitest';
import { initHeaderMenu } from '@/scripts/headerMenu';

const press = (key: string) => document.dispatchEvent(new KeyboardEvent('keydown', { key }));

describe('initHeaderMenu', () => {
  let toggle: HTMLButtonElement;
  let overlay: HTMLElement;
  let close: HTMLButtonElement;

  beforeEach(() => {
    document.body.innerHTML = `
      <button data-menu-toggle aria-expanded="false">menu</button>
      <div data-menu-overlay hidden>
        <button data-menu-close>close</button>
        <a href="/collections">Collections</a>
      </div>`;
    document.body.style.overflow = '';
    toggle = document.querySelector('[data-menu-toggle]')!;
    overlay = document.querySelector('[data-menu-overlay]')!;
    close = document.querySelector('[data-menu-close]')!;
    initHeaderMenu();
  });

  it('opens on toggle: shows overlay, locks scroll, focuses close', () => {
    toggle.click();
    expect(toggle.getAttribute('aria-expanded')).toBe('true');
    expect(overlay.hidden).toBe(false);
    expect(document.body.style.overflow).toBe('hidden');
    expect(document.activeElement).toBe(close);
  });

  it('closes via the close button and returns focus to the toggle', () => {
    toggle.click();
    close.click();
    expect(overlay.hidden).toBe(true);
    expect(document.body.style.overflow).toBe('');
    expect(document.activeElement).toBe(toggle);
  });

  it('closes when a menu link is followed', () => {
    toggle.click();
    overlay.querySelector('a')!.click();
    expect(overlay.hidden).toBe(true);
  });

  it('closes on Escape only while open, without stealing focus otherwise', () => {
    const other = document.createElement('input');
    document.body.append(other);
    other.focus();
    press('Escape');
    expect(document.activeElement).toBe(other);

    toggle.click();
    press('Escape');
    expect(overlay.hidden).toBe(true);
    expect(document.activeElement).toBe(toggle);
  });

  it('does nothing when the markup is missing', () => {
    document.body.innerHTML = '';
    expect(() => initHeaderMenu()).not.toThrow();
  });
});
