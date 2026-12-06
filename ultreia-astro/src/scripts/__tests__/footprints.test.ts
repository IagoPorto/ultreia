import { describe, expect, it } from 'vitest';
import { placeFootprint, type Point } from '@/scripts/footprints';

const point = (x: number, y: number): Point => ({ x, y });

describe('placeFootprint', () => {
  it('returns null on the first move (only records the previous position)', () => {
    expect(placeFootprint(null, point(100, 100), true, 0)).toBeNull();
  });

  it('rotates with the travel direction (right=90, down=180, left=270, up=0)', () => {
    expect(placeFootprint(point(100, 100), point(120, 100), true, 0)?.angle).toBeCloseTo(90);
    expect(placeFootprint(point(100, 100), point(100, 120), true, 1)?.angle).toBeCloseTo(180);
    expect(placeFootprint(point(120, 100), point(100, 100), true, 2)?.angle).toBeCloseTo(270);
    expect(placeFootprint(point(100, 120), point(100, 100), true, 3)?.angle).toBeCloseTo(0);
  });

  it('uses the legacy diagonal angle (atan2 * 180/PI + 90)', () => {
    const fp = placeFootprint(point(100, 100), point(110, 110), true, 0);
    expect(fp?.angle).toBeCloseTo(135);
  });

  it('alternates left and right feet', () => {
    const first = placeFootprint(point(100, 100), point(130, 100), true, 0);
    const second = placeFootprint(point(130, 100), point(160, 100), false, 1);
    expect(first?.foot).toBe('left');
    expect(second?.foot).toBe('right');
  });

  it('straddles the path perpendicularly, mirroring by travel direction', () => {
    // Moving right: left foot lands below-right, right foot above-left
    const left = placeFootprint(point(100, 100), point(130, 100), true, 0);
    const right = placeFootprint(point(100, 100), point(130, 100), false, 1);
    expect([left?.x, left?.y]).toEqual([145, 115]);
    expect([right?.x, right?.y]).toEqual([115, 85]);

    // Moving down: left foot lands above-left, right foot below-right
    const leftDown = placeFootprint(point(100, 100), point(100, 130), true, 2);
    const rightDown = placeFootprint(point(100, 100), point(100, 130), false, 3);
    expect([leftDown?.x, leftDown?.y]).toEqual([85, 115]);
    expect([rightDown?.x, rightDown?.y]).toEqual([115, 145]);
  });
});
