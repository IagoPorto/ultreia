// @vitest-environment happy-dom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { initReveal } from '@/scripts/reveal';

describe('initReveal', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('reveals every target immediately without IntersectionObserver', () => {
    vi.stubGlobal('IntersectionObserver', undefined);
    // `'IntersectionObserver' in window` must be false, not just undefined.
    delete (window as { IntersectionObserver?: unknown }).IntersectionObserver;
    document.body.innerHTML = '<div data-reveal></div><div data-reveal></div>';
    initReveal();
    expect(document.querySelectorAll('.is-revealed')).toHaveLength(2);
  });

  it('reveals targets once as they intersect, then stops observing them', () => {
    let callback!: IntersectionObserverCallback;
    const unobserve = vi.fn<(target: Element) => void>();
    const observe = vi.fn<(target: Element) => void>();
    vi.stubGlobal(
      'IntersectionObserver',
      class {
        constructor(cb: IntersectionObserverCallback) {
          callback = cb;
        }
        observe = observe;
        unobserve = unobserve;
      },
    );
    document.body.innerHTML = '<div id="a" data-reveal></div><div id="b" data-reveal></div>';
    initReveal();
    expect(observe).toHaveBeenCalledTimes(2);

    const a = document.getElementById('a')!;
    const b = document.getElementById('b')!;
    callback(
      [
        { target: a, isIntersecting: true },
        { target: b, isIntersecting: false },
      ] as unknown as IntersectionObserverEntry[],
      {} as IntersectionObserver,
    );
    expect(a.classList.contains('is-revealed')).toBe(true);
    expect(b.classList.contains('is-revealed')).toBe(false);
    expect(unobserve).toHaveBeenCalledWith(a);
  });
});
