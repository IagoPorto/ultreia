import { FOOTPRINT_THROTTLE_MS, placeFootprint, type Point } from './footprints';

/**
 * MouseFollower easter egg — click the logo 3 times and footprints trail your
 * pointer. Alternates left/right footprints, self-deactivates after a few
 * seconds. Skipped entirely under reduced motion.
 * ponytail: fixed element count cap skipped, trail is brief (6s) by design.
 */
export function initMouseFollower() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  let active = false;
  let idleTimer: ReturnType<typeof setTimeout> | undefined;
  let lastPosition: Point | null = null;
  let footprintId = 0;
  let isLeft = true;
  let lastPlacedTime = 0;

  const LS_KEY = 'ultreia-clicks';
  let resetTimer: ReturnType<typeof setTimeout> | undefined;

  const stage = document.createElement('div');
  stage.className = 'mouse-follower-stage';
  stage.hidden = true;
  stage.setAttribute('aria-hidden', 'true');
  document.body.appendChild(stage);

  const deactivate = () => {
    active = false;
    window.clearTimeout(idleTimer);
    stage.hidden = true;
  };

  const activate = () => {
    active = true;
    localStorage.removeItem(LS_KEY);
    window.clearTimeout(resetTimer);
    stage.hidden = false;
    window.clearTimeout(idleTimer);
    idleTimer = setTimeout(deactivate, 6000);
  };

  document.addEventListener('click', (event) => {
    const target = event.target as HTMLElement | null;
    const wordmark = target?.closest('.wordmark') as HTMLAnchorElement | null;
    if (!wordmark) return;

    event.preventDefault();

    const count = (Number(localStorage.getItem(LS_KEY)) || 0) + 1;
    localStorage.setItem(LS_KEY, String(count));

    window.clearTimeout(resetTimer);
    resetTimer = setTimeout(() => {
      localStorage.removeItem(LS_KEY);
    }, 2000);

    if (count >= 3 && !active) {
      activate();
    } else {
      window.location.href = wordmark.href;
    }
  });

  document.addEventListener('pointermove', (event) => {
    if (!active) return;
    const now = Date.now();
    if (now - lastPlacedTime < FOOTPRINT_THROTTLE_MS) return;

    const current = { x: event.clientX, y: event.clientY };
    const footprint = placeFootprint(lastPosition, current, isLeft, footprintId);
    lastPosition = current;
    if (!footprint) return;

    footprintId += 1;
    isLeft = !isLeft;
    lastPlacedTime = now;

    const el = document.createElement('div');
    el.className = `footprint ${footprint.foot}`;
    el.style.left = `${footprint.x}px`;
    el.style.top = `${footprint.y}px`;
    el.style.transform = `rotate(${footprint.angle}deg)`;
    stage.appendChild(el);
  });
}
