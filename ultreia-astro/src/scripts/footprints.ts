/**
 * Footprint placement math — pure and testable, faithful to the legacy
 * MouseFollower (ultreia-web/src/components/MouseFollower.tsx).
 */
export type Foot = 'left' | 'right';

export interface Point {
  x: number;
  y: number;
}

export interface FootprintPlacement {
  id: number;
  x: number;
  y: number;
  angle: number;
  foot: Foot;
}

/** Minimum ms between placed footprints. */
export const FOOTPRINT_THROTTLE_MS = 200;

/** Distance each footprint shifts perpendicular to the travel direction. */
const FOOTPRINT_OFFSET = 15;

/**
 * Compute the next footprint placement. The first move only records the
 * previous position and returns null. Placement alternates left/right and is
 * mirrored depending on the travel direction (same math as the legacy app).
 */
export function placeFootprint(
  prev: Point | null,
  current: Point,
  isLeft: boolean,
  id: number,
): FootprintPlacement | null {
  if (prev === null) return null;
  const dx = current.x - prev.x;
  const dy = current.y - prev.y;
  const angle = (Math.atan2(dy, dx) * 180) / Math.PI + 90;

  let offsetX = isLeft ? FOOTPRINT_OFFSET : -FOOTPRINT_OFFSET;
  if (current.y > prev.y) offsetX *= -1;
  let offsetY = isLeft ? -FOOTPRINT_OFFSET : FOOTPRINT_OFFSET;
  if (current.x > prev.x) offsetY *= -1;

  return { id, x: current.x + offsetX, y: current.y + offsetY, angle, foot: isLeft ? 'left' : 'right' };
}
