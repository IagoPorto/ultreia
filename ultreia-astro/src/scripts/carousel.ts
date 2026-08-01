/**
 * Carousel (§6.9) — full-bleed hero strip, CSS scroll-snap, no autoplay.
 * Prev/next buttons at tablet+; mobile relies on swipe + dots.
 */
export function initCarousel(root: HTMLElement) {
  const track = root.querySelector<HTMLElement>('[data-carousel-track]');
  const slides = root.querySelectorAll<HTMLElement>('[data-carousel-slide]');
  const prev = root.querySelector<HTMLButtonElement>('[data-carousel-prev]');
  const next = root.querySelector<HTMLButtonElement>('[data-carousel-next]');
  const dots = root.querySelectorAll<HTMLButtonElement>('[data-carousel-dot]');
  if (!track || !slides.length) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const goTo = (index: number) => {
    const clamped = Math.max(0, Math.min(slides.length - 1, index));
    track.scrollTo({ left: clamped * track.clientWidth, behavior: reduceMotion ? 'auto' : 'smooth' });
  };

  const current = () => Math.round(track.scrollLeft / track.clientWidth);

  prev?.addEventListener('click', () => goTo(current() - 1));
  next?.addEventListener('click', () => goTo(current() + 1));
  dots.forEach((dot, index) => dot.addEventListener('click', () => goTo(index)));

  let scrollTimer: number;
  track.addEventListener(
    'scroll',
    () => {
      window.clearTimeout(scrollTimer);
      scrollTimer = window.setTimeout(() => {
        const index = current();
        dots.forEach((dot, i) => dot.setAttribute('aria-current', i === index ? 'true' : 'false'));
      }, 100);
    },
    { passive: true },
  );

  root.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') goTo(current() - 1);
    if (event.key === 'ArrowRight') goTo(current() + 1);
  });
}
