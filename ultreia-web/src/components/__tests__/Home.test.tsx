import { render, fireEvent, act } from "@testing-library/react";
import Home from "../Home";
import { vi } from "vitest";

describe("Home Component", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it("renders all slides initially", () => {
    const { container } = render(<Home />);
    const slides = container.querySelectorAll(".slide");
    expect(slides.length).toBe(2);
  });

  it("only one slide tiene la clase 'active'", () => {
    const { container } = render(<Home />);
    const activeSlides = container.querySelectorAll(".slide.active");
    expect(activeSlides.length).toBe(1);
  });

  it("cycles to the next slide after interval", () => {
    const { container } = render(<Home />);
    const initialActive = container.querySelector(".slide.active");
    act(() => {
      vi.advanceTimersByTime(15000);
    });
    const newActive = container.querySelector(".slide.active");
    expect(newActive).not.toBe(initialActive);
  });

  it("clicking on a dot changes the active slide", () => {
    const { container } = render(<Home />);
    const dots = container.querySelectorAll(".dot");
    expect(dots.length).toBeGreaterThan(1);

    fireEvent.click(dots[1]);
    const slides = container.querySelectorAll(".slide");
    expect(slides[1].classList.contains("active")).toBe(true);
  });
});
