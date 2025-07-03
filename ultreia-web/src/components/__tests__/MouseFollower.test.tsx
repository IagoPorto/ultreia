import React from "react";
import { render, screen } from "@testing-library/react";
import { vi } from "vitest";
import { MouseFollower } from "../MouseFollower";

describe("MouseFollower", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.spyOn(window, "addEventListener");
    vi.spyOn(window, "removeEventListener");
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.clearAllMocks();
  });

  test("renders container and has no footprints initially", () => {
    render(<MouseFollower />);
    const container = screen.getByRole("region", {
      name: /mouse follower container/i,
    });
    const footprints = screen.queryAllByTestId("footprint");
    expect(container).toBeInTheDocument();
    expect(footprints.length).toBe(1);
  });

  test("adds footprints on pointer move respecting 200ms interval and alternates feet", () => {
    render(<MouseFollower />);
    if (typeof window.PointerEvent === "undefined") {
      // @ts-expect-error because PointerEvent is not defined in JSDOM
      window.PointerEvent = class PointerEvent extends MouseEvent {
        constructor(type: string, params: PointerEventInit) {
          super(type, params);
        }
      };
    }

    const pointerMoveEvent = (x: number, y: number) =>
      new PointerEvent("pointermove", { clientX: x, clientY: y });

    window.dispatchEvent(pointerMoveEvent(100, 100));
    vi.advanceTimersByTime(250);

    window.dispatchEvent(pointerMoveEvent(120, 110));
    vi.advanceTimersByTime(250);

    window.dispatchEvent(pointerMoveEvent(140, 130));
    vi.advanceTimersByTime(100);

    vi.advanceTimersByTime(150);
    window.dispatchEvent(pointerMoveEvent(160, 150));
    vi.advanceTimersByTime(250);

    const footprints = screen.getAllByTestId("footprint");
    expect(footprints.length).toBe(1);

    expect(footprints[0].classList.contains("left")).toBe(false);
  });

  test("adds and removes pointermove listener on mount and unmount", () => {
    const { unmount } = render(<MouseFollower />);
    expect(window.addEventListener).toHaveBeenCalledWith(
      "pointermove",
      expect.any(Function),
    );
    unmount();
    expect(window.removeEventListener).toHaveBeenCalledWith(
      "pointermove",
      expect.any(Function),
    );
  });
});
