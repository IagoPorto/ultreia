import Footer from "../Footer";
import { render, screen } from "@testing-library/react";

describe("Footer Component", () => {
  it("renders the footer with correct content", () => {
    render(<Footer />);

    // Check if the top bar is rendered
    expect(screen.getByText("ULTREIA ®")).toBeInTheDocument();
    expect(
      screen.getByText("Jewelry inspired by the Camino de Santiago"),
    ).toBeInTheDocument();

    // Check contact information
    expect(
      screen.getByText("Santiago de Compostela, Spain"),
    ).toBeInTheDocument();
    expect(screen.getByText("contacto@portoactual.es")).toBeInTheDocument();
    expect(screen.getByText("+34 981 56 39 59")).toBeInTheDocument();
    expect(screen.getByText("@ultreia.joyeria")).toBeInTheDocument();

    // Check bottom bar
    expect(
      screen.getByText("Ultreia - the ring of your way"),
    ).toBeInTheDocument();

    // Check designed by section
    expect(screen.getByText("Iago Porto")).toBeInTheDocument();
    expect(screen.getByText("Laura Blanco")).toBeInTheDocument();
  });
});
