import { FOOTPRINT_THROTTLE_MS, placeFootprint, type Point } from './footprints';

/**
 * MouseFollower easter egg — type "ultreia" and footprints trail your pointer.
 * Alternates left/right footprints (legacy behavior), self-deactivates after a
 * few seconds. Skipped entirely under reduced motion.
 * ponytail: fixed element count cap skipped, trail is brief (6s) by design.
 */
export function initMouseFollower() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const word = 'ultreia';
  let buffer = '';
  let active = false;
  let idleTimer: ReturnType<typeof setTimeout> | undefined;
  let lastPosition: Point | null = null;
  let footprintId = 0;
  let isLeft = true;
  let lastPlacedTime = 0;

  const stage = document.createElement('div');
  stage.className = 'mouse-follower-stage';
  stage.hidden = true;
  stage.setAttribute('aria-hidden', 'true');
  document.body.appendChild(stage);

  const deactivate = () => {
    active = false;
    window.clearTimeout(idleTimer);
    stage.hidden = true;
    buffer = '';
  };

  const activate = () => {
    active = true;
    stage.hidden = false;
    window.clearTimeout(idleTimer);
    idleTimer = setTimeout(deactivate, 6000);
  };

  document.addEventListener('keydown', (event) => {
    if (event.key.length !== 1) return;
    const targetEl = event.target as HTMLElement | null;
    if (targetEl && (targetEl.tagName === 'INPUT' || targetEl.tagName === 'TEXTAREA' || targetEl.isContentEditable))
      return;
    buffer = (buffer + event.key.toLowerCase()).slice(-word.length);
    if (buffer === word && !active) activate();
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
