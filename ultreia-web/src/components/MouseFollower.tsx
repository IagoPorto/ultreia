import { useEffect, useRef, useState } from "react";
import "./CSS/MouseFollower.css";

interface Position {
  x: number;
  y: number;
}

export function MouseFollower() {
  const [footprints, setFootprints] = useState<
    {
      id: number;
      x: number;
      y: number;
      angle: number;
      foot: "left" | "right";
    }[]
  >([]);
  const lastPosition = useRef<Position | null>(null);
  const footprintId = useRef(0);
  const isLeft = useRef(true);
  const lastPlacedTime = useRef(0);

  useEffect(() => {
    const handleMove = (event: PointerEvent) => {
      const now = Date.now();
      if (now - lastPlacedTime.current < 200) return;

      const newPosition = { x: event.clientX, y: event.clientY };

      if (lastPosition.current) {
        const dx = newPosition.x - lastPosition.current.x;
        const dy = newPosition.y - lastPosition.current.y;
        const angle = (Math.atan2(dy, dx) * 180) / Math.PI + 90;

        const offset = 15;
        let offsetX = isLeft.current ? offset : -offset;
        if (newPosition.y > lastPosition.current.y) {
          offsetX *= -1;
        }
        let offsetY = isLeft.current ? -offset : offset;
        if (newPosition.x > lastPosition.current.x) {
          offsetY *= -1;
        }

        setFootprints((prev) => [
          ...prev,
          {
            id: footprintId.current++,
            x: newPosition.x + offsetX,
            y: newPosition.y + offsetY,
            angle,
            foot: isLeft.current ? "left" : "right",
          },
        ]);
        isLeft.current = !isLeft.current;
        lastPlacedTime.current = now;
      }

      lastPosition.current = newPosition;
    };

    window.addEventListener("pointermove", handleMove);
    return () => window.removeEventListener("pointermove", handleMove);
  }, []);

  return (
    <div
      className="mouse-follower-container"
      role="region"
      aria-label="mouse follower container"
      data-testid="footprint"
    >
      {footprints.map((fp) => (
        <div
          key={fp.id}
          className={`footprint ${fp.foot}`}
          style={{
            left: fp.x,
            top: fp.y,
            transform: `rotate(${fp.angle}deg)`,
          }}
        />
      ))}
    </div>
  );
}
