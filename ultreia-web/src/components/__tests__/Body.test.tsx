import { render, screen } from "@testing-library/react";
import Body from "../Body";


  it("renders four photo cards", () => {
    render(<Body />);
    const photoCards = screen.getAllByRole("img").map(img => img.closest(".photo-card"));
    // Deben existir dos contenedores con clase photo-card
    expect(photoCards.length).toBe(4);
  });

  it("renders correct images with alt text", () => {
    render(<Body />);
    const firstImage = screen.getByAltText("Anillo Ultreia");
    expect(firstImage).toHaveAttribute("src", "/Ultrei-main-ring-without-bg.png");

    const secondImage = screen.getByAltText("pulsera ultreia");
    expect(secondImage).toHaveAttribute("src", "/bracelet.webp");
  });

  it("renders product names correctly", () => {
    render(<Body />);
    expect(screen.getByText("Alianza del Camino")).toBeInTheDocument();
    expect(screen.getByText("Pulsera Ultreia")).toBeInTheDocument();
  });

  it("renders product prices correctly", () => {
    render(<Body />);
    expect(screen.getByText("30€")).toBeInTheDocument();
    expect(screen.getByText("20€")).toBeInTheDocument();
  });

