// @vitest-environment happy-dom
import { beforeEach, describe, expect, it } from 'vitest';
import { initLanguageSelector } from '@/scripts/languageSelector';

describe('initLanguageSelector', () => {
  let trigger: HTMLButtonElement;
  let popover: HTMLElement;

  beforeEach(() => {
    document.body.innerHTML = `
      <div data-lang-root>
        <button data-lang-toggle aria-expanded="false">English</button>
        <div data-lang-popover hidden>
          <a href="/" data-locale="en">English</a>
          <a href="/gl/" data-locale="gl">Galego</a>
        </div>
      </div>
      <p id="outside">elsewhere</p>`;
    localStorage.clear();
    trigger = document.querySelector('[data-lang-toggle]')!;
    popover = document.querySelector('[data-lang-popover]')!;
    initLanguageSelector(document.querySelector('[data-lang-root]')!);
  });

  it('toggles the popover and focuses the first option', () => {
    trigger.click();
    expect(trigger.getAttribute('aria-expanded')).toBe('true');
    expect(popover.hidden).toBe(false);
    expect(document.activeElement).toBe(popover.querySelector('a'));
    trigger.click();
    expect(popover.hidden).toBe(true);
  });

  it('closes on an outside click but not on a click inside', () => {
    trigger.click();
    popover.click();
    expect(popover.hidden).toBe(false);
    document.getElementById('outside')!.click();
    expect(popover.hidden).toBe(true);
  });

  it('closes on Escape and returns focus to the trigger', () => {
    trigger.click();
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    expect(popover.hidden).toBe(true);
    expect(document.activeElement).toBe(trigger);
  });

  it('remembers the chosen locale', () => {
    trigger.click();
    popover
      .querySelector<HTMLAnchorElement>('[data-locale="gl"]')!
      .dispatchEvent(new MouseEvent('click', { cancelable: true }));
    expect(localStorage.getItem('ultreia:locale')).toBe('gl');
  });
});
