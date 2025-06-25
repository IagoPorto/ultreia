import { render, screen, fireEvent, act } from "@testing-library/react";
import Header from "../Header";
import { vi } from "vitest";

describe("Header Component", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("renders the header title", () => {
    render(<Header />);
    expect(document.getElementById("header")).toBeInTheDocument();
  });

  it("renders both slides initially", () => {
    render(<Header />);
    const images = screen.getAllByRole("img");
    expect(images).toHaveLength(2);
    expect(images[0]).toHaveAttribute(
      "src",
      "/Ultrei-main-ring-without-bg.png",
    );
    expect(images[1]).toHaveAttribute("src", "/pilgrim.jpg");
  });

  it("only shows the active slide", () => {
    render(<Header />);
    const images = screen.getAllByRole("img");
    expect(images[0].parentElement).toHaveClass("active");
    expect(images[1].parentElement).not.toHaveClass("active");
  });

  it("cycles to the next slide after interval", () => {
    render(<Header />);
    act(() => {
      vi.advanceTimersByTime(15000);
    });
    const images = screen.getAllByRole("img");
    expect(images[1].parentElement).toHaveClass("active");
    expect(images[0].parentElement).not.toHaveClass("active");
  });

  it("clicking on a dot changes the active slide", () => {
    const { container } = render(<Header />);
    const dots = container.querySelectorAll<HTMLDivElement>(".dot");
    fireEvent.click(dots[1]);
    const images = screen.getAllByRole("img");
    expect(images[1].parentElement).toHaveClass("active");
    expect(images[0].parentElement).not.toHaveClass("active");
  });

  it("dots reflect the active index", () => {
    const { container } = render(<Header />);
    const dots = container.querySelectorAll<HTMLDivElement>(".dot");
    expect(dots[0]).toHaveClass("active");
    expect(dots[1]).not.toHaveClass("active");
    fireEvent.click(dots[1]);
    expect(dots[1]).toHaveClass("active");
    expect(dots[0]).not.toHaveClass("active");
  });
});
