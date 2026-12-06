// @vitest-environment happy-dom
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { initCarousel } from '@/scripts/carousel';

describe('initCarousel', () => {
  let root: HTMLElement;
  let track: HTMLElement;
  let scrollTo: ReturnType<typeof vi.fn<(options: ScrollToOptions) => void>>;

  beforeEach(() => {
    document.body.innerHTML = `
      <section data-carousel>
        <div data-carousel-track>
          <figure data-carousel-slide></figure><figure data-carousel-slide></figure><figure data-carousel-slide></figure>
        </div>
        <button data-carousel-prev></button><button data-carousel-next></button>
        <button data-carousel-dot aria-current="true"></button><button data-carousel-dot></button><button data-carousel-dot></button>
      </section>`;
    root = document.querySelector('[data-carousel]')!;
    track = root.querySelector('[data-carousel-track]')!;
    Object.defineProperty(track, 'clientWidth', { value: 400, configurable: true });
    scrollTo = vi.fn<(options: ScrollToOptions) => void>();
    track.scrollTo = scrollTo as unknown as typeof track.scrollTo;
    window.matchMedia = vi
      .fn<() => { matches: boolean }>()
      .mockReturnValue({ matches: false }) as unknown as typeof window.matchMedia;
    initCarousel(root);
  });

  const lastLeft = () => (scrollTo.mock.calls.at(-1)![0] as ScrollToOptions).left;

  it('moves one slide with next/prev, clamped to the ends', () => {
    root.querySelector<HTMLButtonElement>('[data-carousel-next]')!.click();
    expect(lastLeft()).toBe(400);
    root.querySelector<HTMLButtonElement>('[data-carousel-prev]')!.click();
    expect(lastLeft()).toBe(0);

    track.scrollLeft = 800;
    root.querySelector<HTMLButtonElement>('[data-carousel-next]')!.click();
    expect(lastLeft()).toBe(800);
  });

  it('jumps to a slide from its dot and supports arrow keys', () => {
    root.querySelectorAll<HTMLButtonElement>('[data-carousel-dot]')[2].click();
    expect(lastLeft()).toBe(800);
    root.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight' }));
    expect(lastLeft()).toBe(400);
  });

  it('uses instant scrolling under prefers-reduced-motion', () => {
    window.matchMedia = vi
      .fn<() => { matches: boolean }>()
      .mockReturnValue({ matches: true }) as unknown as typeof window.matchMedia;
    initCarousel(root);
    root.querySelectorAll<HTMLButtonElement>('[data-carousel-dot]')[1].click();
    expect(scrollTo.mock.calls.at(-1)![0]).toMatchObject({ behavior: 'auto' });
  });

  it('marks the current dot after scrolling settles', () => {
    vi.useFakeTimers();
    track.scrollLeft = 400;
    track.dispatchEvent(new Event('scroll'));
    vi.advanceTimersByTime(150);
    const states = [...root.querySelectorAll('[data-carousel-dot]')].map((dot) => dot.getAttribute('aria-current'));
    expect(states).toEqual(['false', 'true', 'false']);
    vi.useRealTimers();
  });
});
